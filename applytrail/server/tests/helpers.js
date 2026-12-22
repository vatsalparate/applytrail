import mongoose from 'mongoose';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/db.js';

process.env.NODE_ENV = 'test';

let mongod;

// Uses TEST_MONGO_URI when provided (e.g. CI or a local mongod), otherwise spins up an in-memory MongoDB.
export async function setupDb() {
  let uri = process.env.TEST_MONGO_URI;
  if (!uri) {
    mongod = await MongoMemoryServer.create();
    uri = mongod.getUri('applytrail_test');
  }
  await connectDB(uri);
  return createApp();
}

export async function clearDb() {
  await Promise.all(Object.values(mongoose.connection.collections).map((c) => c.deleteMany({})));
}

export async function teardownDb() {
  await disconnectDB();
  if (mongod) await mongod.stop();
}

export async function registerUser(app, overrides = {}) {
  const body = { name: 'Test User', email: `u${Math.random().toString(36).slice(2)}@example.com`, password: 'password123', ...overrides };
  const res = await request(app).post('/api/auth/register').send(body);
  return { token: res.body.token, user: res.body.user, body, res };
}

export const authed = (app, token) => ({
  get: (url) => request(app).get(url).set('Authorization', `Bearer ${token}`),
  post: (url) => request(app).post(url).set('Authorization', `Bearer ${token}`),
  put: (url) => request(app).put(url).set('Authorization', `Bearer ${token}`),
  patch: (url) => request(app).patch(url).set('Authorization', `Bearer ${token}`),
  delete: (url) => request(app).delete(url).set('Authorization', `Bearer ${token}`),
});
