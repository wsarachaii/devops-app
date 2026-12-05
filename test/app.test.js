const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

let server;
let base;

test.before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => server.close());

test('GET /health returns status ok', async () => {
  const res = await fetch(`${base}/health`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.strictEqual(body.status, 'ok');
});

test('GET /api/items returns 3 items', async () => {
  const res = await fetch(`${base}/api/items`);
  const body = await res.json();
  assert.strictEqual(body.length, 3);
});

test('GET /api/items/99 returns 404', async () => {
  const res = await fetch(`${base}/api/items/99`);
  assert.strictEqual(res.status, 404);
});
