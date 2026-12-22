import { describe, it, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { setupDb, clearDb, teardownDb, registerUser, authed } from './helpers.js';

const sample = { company: 'Frigga Cloud', role: 'Software Developer Intern', location: 'Bengaluru' };

describe('applications API', () => {
  let app, api;
  before(async () => { app = await setupDb(); });
  after(teardownDb);
  beforeEach(async () => {
    await clearDb();
    const { token } = await registerUser(app);
    api = authed(app, token);
  });

  it('requires authentication', async () => {
    const res = await authed(app, '').get('/api/applications');
    assert.equal(res.status, 401);
  });

  it('creates an application with defaults and returns 201', async () => {
    const res = await api.post('/api/applications').send(sample);
    assert.equal(res.status, 201);
    assert.equal(res.body.application.status, 'wishlist');
    assert.equal(res.body.application.appliedDate, null);
  });

  it('validates required fields, status values, urls, dates and unknown keys', async () => {
    assert.equal((await api.post('/api/applications').send({ role: 'x' })).status, 400);
    assert.equal((await api.post('/api/applications').send({ ...sample, status: 'ghosted' })).status, 400);
    assert.equal((await api.post('/api/applications').send({ ...sample, jobUrl: 'not a url' })).status, 400);
    assert.equal((await api.post('/api/applications').send({ ...sample, followUpDate: 'tomorrow-ish' })).status, 400);
    assert.equal((await api.post('/api/applications').send({ ...sample, user: 'someone-else' })).status, 400);
  });

  it('stamps appliedDate when created directly as applied', async () => {
    const res = await api.post('/api/applications').send({ ...sample, status: 'applied' });
    assert.ok(res.body.application.appliedDate);
  });

  it('lists, filters by status, searches and sorts', async () => {
    await api.post('/api/applications').send(sample);
    await api.post('/api/applications').send({ company: 'Acme', role: 'Backend Intern', status: 'applied' });
    await api.post('/api/applications').send({ company: 'Zeta', role: 'Cloud Engineer', status: 'applied' });

    assert.equal((await api.get('/api/applications')).body.count, 3);
    assert.equal((await api.get('/api/applications?status=applied')).body.count, 2);
    assert.equal((await api.get('/api/applications?search=cloud')).body.count, 2); // company OR role match
    assert.equal((await api.get('/api/applications?search=a.*')).body.count, 0); // regex characters are escaped
    const sorted = await api.get('/api/applications?sort=company');
    assert.deepEqual(sorted.body.applications.map((a) => a.company), ['Acme', 'Frigga Cloud', 'Zeta']);
    assert.equal((await api.get('/api/applications?status=bogus')).status, 400);
  });

  it('gets, updates and deletes one application', async () => {
    const { body } = await api.post('/api/applications').send(sample);
    const id = body.application._id;

    assert.equal((await api.get(`/api/applications/${id}`)).body.application.company, 'Frigga Cloud');

    const updated = await api.put(`/api/applications/${id}`).send({ notes: 'Referred by a senior', followUpDate: '2030-01-15' });
    assert.equal(updated.status, 200);
    assert.equal(updated.body.application.notes, 'Referred by a senior');
    assert.equal(updated.body.application.company, 'Frigga Cloud'); // untouched fields survive

    assert.equal((await api.put(`/api/applications/${id}`).send({})).status, 400);
    assert.equal((await api.delete(`/api/applications/${id}`)).status, 204);
    assert.equal((await api.get(`/api/applications/${id}`)).status, 404);
  });

  it('changes status through the dedicated endpoint', async () => {
    const { body } = await api.post('/api/applications').send(sample);
    const res = await api.patch(`/api/applications/${body.application._id}/status`).send({ status: 'applied' });
    assert.equal(res.body.application.status, 'applied');
    assert.ok(res.body.application.appliedDate);
    assert.equal((await api.patch(`/api/applications/${body.application._id}/status`).send({ status: 'nope' })).status, 400);
  });

  it('returns 400 for a malformed id and 404 for a missing one', async () => {
    assert.equal((await api.get('/api/applications/not-an-id')).status, 400);
    assert.equal((await api.get('/api/applications/64b64b64b64b64b64b64b64b')).status, 404);
  });

  it("keeps each user's data private", async () => {
    const { body } = await api.post('/api/applications').send(sample);
    const other = authed(app, (await registerUser(app)).token);

    assert.equal((await other.get('/api/applications')).body.count, 0);
    assert.equal((await other.get(`/api/applications/${body.application._id}`)).status, 404);
    assert.equal((await other.delete(`/api/applications/${body.application._id}`)).status, 404);
    assert.equal((await api.get('/api/applications')).body.count, 1);
  });

  it('computes stats including interview rate and due follow-ups', async () => {
    await api.post('/api/applications').send({ ...sample, company: 'A' }); // wishlist
    await api.post('/api/applications').send({ ...sample, company: 'B', status: 'applied', followUpDate: '2020-01-01' });
    await api.post('/api/applications').send({ ...sample, company: 'C', status: 'interview' });
    await api.post('/api/applications').send({ ...sample, company: 'D', status: 'rejected' });

    const { body } = await api.get('/api/applications/stats');
    assert.deepEqual(body.byStatus, { wishlist: 1, applied: 1, interview: 1, offer: 0, rejected: 1 });
    assert.equal(body.total, 4);
    assert.equal(body.submitted, 3);
    assert.equal(body.interviewRate, 33);
    assert.equal(body.followUpsDue, 1);
  });

  it('returns JSON errors for unknown routes and invalid JSON', async () => {
    const res = await api.get('/api/nope');
    assert.equal(res.status, 404);
    const bad = await api.post('/api/applications').set('Content-Type', 'application/json').send('{"company":');
    assert.equal(bad.status, 400);
  });
});
