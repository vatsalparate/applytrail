import { describe, it, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { setupDb, clearDb, teardownDb, registerUser } from './helpers.js';

describe('auth API', () => {
  let app;
  before(async () => { app = await setupDb(); });
  after(teardownDb);
  beforeEach(clearDb);

  it('registers a user and never returns the password', async () => {
    const { res } = await registerUser(app, { email: 'Ada@Example.com' });
    assert.equal(res.status, 201);
    assert.ok(res.body.token);
    assert.equal(res.body.user.email, 'ada@example.com'); // normalised to lowercase
    assert.equal(res.body.user.password, undefined);
  });

  it('rejects invalid registration input with field errors', async () => {
    const res = await request(app).post('/api/auth/register').send({ name: 'A', email: 'nope', password: 'short' });
    assert.equal(res.status, 400);
    assert.equal(res.body.errors.length, 3);
  });

  it('rejects a duplicate email with 409', async () => {
    const { body } = await registerUser(app);
    const res = await request(app).post('/api/auth/register').send(body);
    assert.equal(res.status, 409);
  });

  it('logs in with correct credentials', async () => {
    const { body } = await registerUser(app);
    const res = await request(app).post('/api/auth/login').send({ email: body.email, password: body.password });
    assert.equal(res.status, 200);
    assert.ok(res.body.token);
  });

  it('gives the same 401 for a wrong password and an unknown email', async () => {
    const { body } = await registerUser(app);
    const wrongPw = await request(app).post('/api/auth/login').send({ email: body.email, password: 'wrong-password' });
    const unknown = await request(app).post('/api/auth/login').send({ email: 'ghost@example.com', password: 'password123' });
    assert.equal(wrongPw.status, 401);
    assert.equal(unknown.status, 401);
    assert.equal(wrongPw.body.message, unknown.body.message);
  });

  it('protects /me and returns the profile for a valid token', async () => {
    assert.equal((await request(app).get('/api/auth/me')).status, 401);
    assert.equal((await request(app).get('/api/auth/me').set('Authorization', 'Bearer garbage')).status, 401);
    const { token, body } = await registerUser(app);
    const res = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${token}`);
    assert.equal(res.status, 200);
    assert.equal(res.body.user.email, body.email);
  });
});
