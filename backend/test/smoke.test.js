import assert from 'node:assert/strict';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import app from '../app.js';

let server;
let baseUrl;

before(async () => {
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server.listening) {
    await new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
    });
  }
});

test('GET /health identifies AXON and returns an ISO timestamp', async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  const health = await response.json();
  assert.equal(health.status, 'OK');
  assert.equal(health.system, 'AXON');
  assert.equal(new Date(health.timestamp).toISOString(), health.timestamp);
});

test('GET /api/patients returns the three mock patients with their census fields', async () => {
  const response = await fetch(`${baseUrl}/api/patients`);
  assert.equal(response.status, 200);
  const { data } = await response.json();
  assert.ok(Array.isArray(data));
  assert.equal(data.length, 3);
  for (const patient of data) {
    assert.ok(Number.isInteger(patient.id));
    for (const field of ['name', 'room', 'acuity', 'status']) {
      assert.equal(typeof patient[field], 'string', field);
      assert.ok(patient[field].trim().length > 0, field);
    }
  }
});

test('GET /invalid reports the unmatched path', async () => {
  const response = await fetch(`${baseUrl}/invalid`);
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: 'Route not found', path: '/invalid' });
});
