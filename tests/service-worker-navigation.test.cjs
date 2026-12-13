const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const worker = readFileSync(join(__dirname, '..', 'sw.js'), 'utf8');
const location = new URL('https://study.example/app/sw.js');
const index = new URL('index.html', location).href;

function html(body, status = 200) {
  return new Response(body, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

async function navigate({ network, cached, path = './?preview=1' }) {
  const entries = new Map();
  if (cached) entries.set(index, cached);
  const key = request => new URL(request.url ?? request, location).href;
  const cache = {
    match: async request => entries.get(key(request))?.clone(),
    put: async (request, response) => entries.set(key(request), response.clone()),
  };
  const listeners = new Map();
  vm.runInNewContext(worker, {
    self: { location, addEventListener: (name, handler) => listeners.set(name, handler) },
    URL, Response, console,
    caches: { open: async () => cache },
    fetch: async () => {
      if (!network) throw new TypeError('Offline');
      return network;
    },
  }, { filename: 'sw.js' });

  let result;
  listeners.get('fetch')({
    request: { url: new URL(path, location).href, mode: 'navigate', method: 'GET' },
    respondWith: response => { result = response; },
  });
  return { response: await result, entries };
}

test('online navigation returns fresh HTML and updates the canonical index cache', async () => {
  const { response, entries } = await navigate({ network: html('fresh'), cached: html('old') });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'fresh');
  assert.equal(await entries.get(index).text(), 'fresh');
});

test('homepage 503 falls back to cached HTML', async () => {
  const { response } = await navigate({ network: html('busy', 503), cached: html('cached home') });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'cached home');
});

for (const [name, cached] of [
  ['missing cache', undefined],
  ['blank cached HTML', html('  \n ')],
  ['non-HTML cache', new Response('not HTML')],
]) {
  test('homepage preserves the original 503 with ' + name, async () => {
    const network = html('busy', 503);
    const { response } = await navigate({ network, cached });
    assert.equal(response, network);
  });
}

test('offline homepage navigation returns cached HTML', async () => {
  const { response } = await navigate({ cached: html('offline home') });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'offline home');
});

for (const [path, status] of [['./other.html', 503], ['./index.html', 404]]) {
  test(path + ' preserves HTTP ' + status, async () => {
    const network = html('original error', status);
    const { response } = await navigate({ path, network, cached: html('cached home') });
    assert.equal(response, network);
  });
}
