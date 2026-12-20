import test from 'node:test';
import assert from 'node:assert/strict';
import { getItem, setItem, removeItem } from '../src/utils/storage.js';
import { DEFAULT_API_KEY } from '../src/utils/constants.js';

test('no bundled fallback API key', () => assert.equal(DEFAULT_API_KEY, ''));

test('local storage round trip and deletion', () => {
  const data = new Map();
  globalThis.localStorage = {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: key => data.delete(key),
  };
  try {
    assert.equal(getItem('missing', 'default'), 'default');
    assert.equal(setItem('profile', { name: 'Example' }), true);
    assert.deepEqual(getItem('profile'), { name: 'Example' });
    data.set('bad', '{');
    assert.equal(getItem('bad', null), null);
    assert.equal(removeItem('profile'), true);
    assert.equal(getItem('profile'), null);
  } finally {
    delete globalThis.localStorage;
  }
});
