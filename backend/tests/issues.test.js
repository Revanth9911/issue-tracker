const mongoose = require('mongoose');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const Issue = require('../src/models/Issue');

let mongod;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

afterEach(async () => {
  await Issue.deleteMany({});
});

const valid = { title: 'Login button broken', description: 'Nothing happens', priority: 'High' };

describe('POST /api/issues', () => {
  it('creates an issue with defaults', async () => {
    const res = await request(app).post('/api/issues').send(valid);
    expect(res.status).toBe(201);
    expect(res.body.status).toBe('Open');
    expect(res.body.title).toBe(valid.title);
    expect(await Issue.countDocuments()).toBe(1);
  });

  it('ignores a client-supplied status and always starts Open', async () => {
    const res = await request(app).post('/api/issues').send({ ...valid, status: 'Closed' });
    expect(res.status).toBe(201);
    expect(res.body.status).toBe('Open');
  });

  it('rejects a missing title', async () => {
    const res = await request(app).post('/api/issues').send({ priority: 'Low' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation failed');
    expect(res.body.details[0].field).toBe('title');
  });

  it('rejects an invalid priority', async () => {
    const res = await request(app).post('/api/issues').send({ ...valid, priority: 'Urgent' });
    expect(res.status).toBe(400);
  });

  it('rejects malformed JSON', async () => {
    const res = await request(app)
      .post('/api/issues')
      .set('Content-Type', 'application/json')
      .send('{bad json');
    expect(res.status).toBe(400);
  });
});

describe('GET /api/issues', () => {
  beforeEach(async () => {
    await Issue.create([
      { title: 'Alpha crash', priority: 'Critical' },
      { title: 'Beta typo', priority: 'Low', status: 'Resolved' },
      { title: 'Gamma slow query', description: 'DB is slow', priority: 'High' },
    ]);
  });

  it('lists all issues with pagination info', async () => {
    const res = await request(app).get('/api/issues');
    expect(res.status).toBe(200);
    expect(res.body.total).toBe(3);
    expect(res.body.items).toHaveLength(3);
  });

  it('filters by status', async () => {
    const res = await request(app).get('/api/issues?status=Resolved');
    expect(res.body.items.map((i) => i.title)).toEqual(['Beta typo']);
  });

  it('filters by priority', async () => {
    const res = await request(app).get('/api/issues?priority=Critical');
    expect(res.body.total).toBe(1);
  });

  it('searches title and description case-insensitively', async () => {
    const res = await request(app).get('/api/issues?q=SLOW');
    expect(res.body.items.map((i) => i.title)).toEqual(['Gamma slow query']);
  });

  it('treats regex characters in search as plain text', async () => {
    const res = await request(app).get('/api/issues?q=.*');
    expect(res.status).toBe(200);
    expect(res.body.total).toBe(0);
  });

  it('rejects repeated search query parameters', async () => {
    const res = await request(app).get('/api/issues?q=alpha&q=beta');
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Invalid search query');
  });

  it('rejects an invalid status filter', async () => {
    const res = await request(app).get('/api/issues?status=Nope');
    expect(res.status).toBe(400);
  });
});

describe('GET/PATCH/DELETE /api/issues/:id', () => {
  let issue;
  beforeEach(async () => {
    issue = await Issue.create(valid);
  });

  it('gets one issue', async () => {
    const res = await request(app).get(`/api/issues/${issue._id}`);
    expect(res.status).toBe(200);
    expect(res.body.title).toBe(valid.title);
  });

  it('returns 400 for a malformed id', async () => {
    const res = await request(app).get('/api/issues/not-an-id');
    expect(res.status).toBe(400);
  });

  it('returns 404 for an unknown id', async () => {
    const res = await request(app).get(`/api/issues/${new mongoose.Types.ObjectId()}`);
    expect(res.status).toBe(404);
  });

  it('updates fields', async () => {
    const res = await request(app)
      .patch(`/api/issues/${issue._id}`)
      .send({ assignee: 'Revanth', priority: 'Low' });
    expect(res.status).toBe(200);
    expect(res.body.assignee).toBe('Revanth');
    expect(res.body.priority).toBe('Low');
  });

  it('rejects an update with invalid data', async () => {
    const res = await request(app).patch(`/api/issues/${issue._id}`).send({ title: 'x' });
    expect(res.status).toBe(400);
  });

  it('rejects an update with no valid fields', async () => {
    const res = await request(app).patch(`/api/issues/${issue._id}`).send({ foo: 'bar' });
    expect(res.status).toBe(400);
  });

  it('follows the status workflow', async () => {
    const step = (status) => request(app).patch(`/api/issues/${issue._id}`).send({ status });
    expect((await step('In Progress')).status).toBe(200);
    expect((await step('Resolved')).status).toBe(200);
    expect((await step('Closed')).status).toBe(200);
  });

  it('blocks skipping workflow steps', async () => {
    const res = await request(app).patch(`/api/issues/${issue._id}`).send({ status: 'Closed' });
    expect(res.status).toBe(409);
    expect((await Issue.findById(issue._id)).status).toBe('Open');
  });

  it('does not allow changes out of Closed', async () => {
    await Issue.findByIdAndUpdate(issue._id, { status: 'Closed' });
    const res = await request(app).patch(`/api/issues/${issue._id}`).send({ status: 'Open' });
    expect(res.status).toBe(409);
  });

  it('rejects field updates to Closed issues without changing them', async () => {
    await Issue.findByIdAndUpdate(issue._id, { status: 'Closed' });
    const res = await request(app).patch(`/api/issues/${issue._id}`).send({ assignee: 'Revanth' });
    expect(res.status).toBe(409);
    expect((await Issue.findById(issue._id)).assignee).toBe('');
  });

  it('deletes an issue', async () => {
    const res = await request(app).delete(`/api/issues/${issue._id}`);
    expect(res.status).toBe(204);
    expect(await Issue.countDocuments()).toBe(0);
  });
});

describe('GET /api/issues/stats', () => {
  it('returns counts per status, including zeros', async () => {
    await Issue.create([{ title: 'One' }, { title: 'Two', status: 'Resolved' }]);
    const res = await request(app).get('/api/issues/stats');
    expect(res.body).toEqual({ Open: 1, 'In Progress': 0, Resolved: 1, Closed: 0 });
  });
});

describe('unknown routes', () => {
  it('returns a JSON 404', async () => {
    const res = await request(app).get('/api/nope');
    expect(res.status).toBe(404);
    expect(res.body.error).toMatch(/Route not found/);
  });
});
