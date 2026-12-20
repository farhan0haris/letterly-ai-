import * as groq from '../server/groq.js';

const actions = new Map([
  ['generateCoverLetter', [groq.generateCoverLetter, 5, 5]],
  ['extractResumeDetails', [groq.extractResumeDetails, 1, 1]],
  ['extractJobRequirements', [groq.extractJobRequirements, 1, 1]],
  ['analyzeAtsMatch', [groq.analyzeAtsMatch, 2, 2]],
  ['generateAppPackage', [groq.generateAppPackage, 5, 7]],
  ['refineAppDocument', [groq.refineAppDocument, 2, 2]]
]);

// Best-effort per-instance throttling; enforce a distributed limit at the edge for public deployments.
const buckets = new Map();
function allowed(ip, now = Date.now()) {
  for (const [key, value] of buckets) if (value.until <= now) buckets.delete(key);
  if (!buckets.has(ip) && buckets.size >= 5000) return false;
  const bucket = buckets.get(ip) || { count: 0, until: now + 60000 };
  if (bucket.count >= 10) return false;
  bucket.count++;
  buckets.set(ip, bucket);
  return true;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const key = process.env.GROQ_API_KEY?.trim();
  if (!key) return res.status(503).json({ error: 'AI service is not configured. Contact the site administrator.' });
  if (!String(req.headers['content-type'] || '').startsWith('application/json')) return res.status(415).json({ error: 'JSON required.' });
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  if (!allowed(ip)) {
    res.setHeader('Retry-After', '60');
    return res.status(429).json({ error: 'Too many requests. Try again in a minute.' });
  }
  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    if (!body || Buffer.byteLength(JSON.stringify(body)) > 64000) return res.status(413).json({ error: 'Input too large.' });
  } catch {
    return res.status(400).json({ error: 'Invalid request.' });
  }
  const operation = actions.get(body.action);
  if (!operation || !Array.isArray(body.args) || body.args.length < operation[1] || body.args.length > operation[2]) {
    return res.status(400).json({ error: 'Invalid AI operation.' });
  }
  if (body.args.some(arg => arg === null || !['string', 'object'].includes(typeof arg))) return res.status(400).json({ error: 'Invalid input.' });
  try {
    const result = await operation[0](key, ...body.args);
    return res.status(200).json({ result });
  } catch (error) {
    const message = String(error?.message || '');
    if (/rate limit|quota/i.test(message)) return res.status(429).json({ error: 'AI usage limit reached. Try again later.' });
    const safe = /^(Groq rejected the configured API key|Groq denied access|Configured Groq model is unavailable|Groq rejected the request|Groq request failed \(|AI provider request timed out|AI provider returned invalid JSON)/.test(message);
    console.warn('Letterly AI operation failed', { action: body.action, reason: safe ? message : 'Unexpected provider or parsing error' });
    return res.status(502).json({ error: safe ? message : 'AI request failed. Check the Vercel function logs or try again.' });
  }
}
