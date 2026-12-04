// Name: De Vera, John Angelo | Section: IV-BSIT C | Activity: N6 | Date: 2026-12-04
const assert = require('node:assert/strict');

const baseUrl = 'http://localhost:8000';

async function request(method, path, body) {
  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const contentType = response.headers.get('content-type');
  const data = await response.json();

  assert.match(contentType, /^application\/json\b/i, `${method} ${path} should return JSON`);
  return { status: response.status, data };
}

async function runTests() {
  const list = await request('GET', '/api/students');
  assert.equal(list.status, 200);
  assert.ok(Array.isArray(list.data));
  assert.ok(list.data.length >= 3);
  console.log(`PASS GET /api/students (HTTP ${list.status})`, JSON.stringify(list.data));

  const first = await request('GET', '/api/students/1');
  assert.equal(first.status, 200);
  assert.equal(first.data.id, 1);
  console.log(`PASS GET /api/students/1 (HTTP ${first.status})`, JSON.stringify(first.data));

  const created = await request('POST', '/api/students', {
    name: 'Test Student',
    course: 'BSIT',
    year: 1,
  });
  assert.equal(created.status, 201);
  assert.equal(created.data.name, 'Test Student');
  console.log(`PASS POST /api/students (HTTP ${created.status})`, JSON.stringify(created.data));

  const updated = await request('PUT', `/api/students/${created.data.id}`, { year: 2 });
  assert.equal(updated.status, 200);
  assert.equal(updated.data.year, 2);
  console.log(`PASS PUT /api/students/${created.data.id} (HTTP ${updated.status})`, JSON.stringify(updated.data));

  const removed = await request('DELETE', `/api/students/${created.data.id}`);
  assert.equal(removed.status, 200);
  assert.equal(removed.data.id, created.data.id);
  console.log(`PASS DELETE /api/students/${created.data.id} (HTTP ${removed.status})`, JSON.stringify(removed.data));

  const missing = await request('GET', `/api/students/${created.data.id}`);
  assert.equal(missing.status, 404);
  assert.equal(typeof missing.data.message, 'string');
  console.log(`PASS GET /api/students/${created.data.id} after deletion (HTTP ${missing.status})`, JSON.stringify(missing.data));
}

runTests().catch((error) => {
  console.error('API tests failed:', error);
  process.exitCode = 1;
});
