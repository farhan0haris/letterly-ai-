import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/ai.js';
import { extractResumeDetails } from '../src/services/groq.js';

test('API contract and browser-to-server boundary (mocked provider)', async () => {
  const originalFetch = globalThis.fetch;
  const oldKey = process.env.GROQ_API_KEY;
  const fakeKey = 'test-only-not-a-real-credential';
  const request = (body, method = 'POST', contentType = 'application/json', ip = '192.0.2.1') => ({
    method, body, headers: { 'content-type': contentType, 'x-forwarded-for': ip }
  });
  async function invoke(req) {
    const headers = {};
    const response = { headers, statusCode: 200, payload: null,
      setHeader(k,v) { headers[k] = v; },
      status(n) { this.statusCode = n; return this; },
      json(value) { this.payload = value; return this; }
    };
    await handler(req, response);
    return response;
  }
  try {
    delete process.env.GROQ_API_KEY;
    globalThis.fetch = async () => { throw new Error('Unexpected provider call'); };
    assert.equal((await invoke(request({}, 'GET'))).statusCode, 405);
    assert.equal((await invoke(request({}))).statusCode, 503);
    process.env.GROQ_API_KEY = fakeKey;
    assert.equal((await invoke(request({}, 'POST', 'text/plain'))).statusCode, 415);
    assert.equal((await invoke(request({action:'unknown',args:[]}))).statusCode, 400);
    assert.equal((await invoke(request({action:'extractResumeDetails',args:[]}))).statusCode, 400);
    assert.equal((await invoke(request({action:'extractResumeDetails',args:[null]}))).statusCode, 400);
    assert.equal((await invoke(request({action:'extractResumeDetails',args:['x'.repeat(65000)]}))).statusCode, 413);
    assert.equal((await invoke(request('{'))).statusCode, 400);

    const profile = {name:'Example Candidate',skills:['JavaScript'],education:[],experience:[],projects:[],certifications:[]};
    let modelRequests = 0;
    let completionRequests = 0;
    globalThis.fetch = async (url, options) => {
      assert.equal(options.headers.Authorization, 'Bearer ' + fakeKey);
      if (url.endsWith('/models')) {
        modelRequests++;
        return Response.json({data:[{id:'openai/gpt-oss-120b',active:true}]});
      }
      assert.ok(url.endsWith('/chat/completions'));
      completionRequests++;
      const payload = JSON.parse(options.body);
      assert.equal(payload.model, 'openai/gpt-oss-120b');
      assert.match(JSON.stringify(payload.messages), /Example Candidate/);
      assert.ok(!JSON.stringify(payload).includes(fakeKey));
      return Response.json({choices:[{message:{content:JSON.stringify(profile)}}]});
    };
    const result = await invoke(request({action:'extractResumeDetails',args:['Example Candidate — JavaScript']},'POST','application/json','192.0.2.2'));
    assert.equal(result.statusCode, 200);
    assert.deepEqual(result.payload, {result:profile});
    assert.equal(result.headers['Cache-Control'], 'no-store');
    assert.ok(!JSON.stringify(result.payload).includes(fakeKey));
    assert.equal(modelRequests, 1);
    assert.equal(completionRequests, 1);

    globalThis.fetch = async (url, options) => {
      assert.equal(url, '/api/ai');
      assert.equal(options.method,'POST');
      assert.deepEqual(options.headers, {'Content-Type':'application/json'});
      assert.deepEqual(JSON.parse(options.body),{action:'extractResumeDetails',args:['Example Candidate']});
      assert.ok(!JSON.stringify(options).includes(fakeKey));
      return Response.json({result:profile});
    };
    assert.deepEqual(await extractResumeDetails('Example Candidate'),profile);
    globalThis.fetch = async () => Response.json({error:'AI service unavailable'},{status:503});
    await assert.rejects(extractResumeDetails('Example Candidate'), /AI service unavailable/);

    globalThis.fetch = async () => { throw new Error('Unexpected provider call'); };
    for(let i=0;i<10;i++) assert.equal((await invoke(request({action:'unknown',args:[]},'POST','application/json','192.0.2.3'))).statusCode,400);
    const limited = await invoke(request({action:'unknown',args:[]},'POST','application/json','192.0.2.3'));
    assert.equal(limited.statusCode,429);
    assert.equal(limited.headers['Retry-After'],'60');
  } finally {
    globalThis.fetch = originalFetch;
    if (oldKey === undefined) delete process.env.GROQ_API_KEY;
    else process.env.GROQ_API_KEY = oldKey;
  }
});
