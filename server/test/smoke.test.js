/* Smoke test: starts a real MongoDB (mongodb-memory-server) and the Express app,
   then exercises every REST endpoint. Run: node test/smoke.test.js */
process.env.PORT = '5050';

const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod;
let app;
let taskId;
let completedId;

const results = [];
const check = (name, condition) => {
  results.push({ name, pass: Boolean(condition) });
  console.log(`${condition ? 'PASS' : 'FAIL'} - ${name}`);
};

async function call(method, path, body) {
  const res = await fetch(`http://localhost:5050/api${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  let json = null;
  try { json = await res.json(); } catch { /* no body */ }
  return { status: res.status, body: json };
}

(async () => {
  mongod = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongod.getUri('taskflow');

  app = require('../server');

  // wait for server + DB
  await new Promise((r) => setTimeout(r, 2500));

  // 1. GET empty list
  let r = await call('GET', '/tasks');
  check('GET /tasks returns 200 with empty list', r.status === 200 && Array.isArray(r.body.data) && r.body.data.length === 0);

  // 2. POST create task
  r = await call('POST', '/tasks', {
    title: 'Finish calculus assignment',
    description: 'Problems 1-20, chapter 4',
    priority: 'High',
    deadline: new Date(Date.now() + 86400000).toISOString(),
  });
  taskId = r.body?.data?._id;
  check('POST /tasks creates a task (201)', r.status === 201 && r.body.data.title === 'Finish calculus assignment');
  check('Created task defaults to Pending', r.body?.data?.status === 'Pending');
  check('Created task has timestamps', Boolean(r.body?.data?.createdAt && r.body?.data?.updatedAt));

  // 3. POST validation: missing title
  r = await call('POST', '/tasks', { priority: 'Low', deadline: new Date().toISOString() });
  check('POST without title returns 400', r.status === 400);

  // 4. POST validation: missing deadline
  r = await call('POST', '/tasks', { title: 'No deadline' });
  check('POST without deadline returns 400', r.status === 400);

  // 5. POST validation: invalid priority
  r = await call('POST', '/tasks', { title: 'Bad priority', priority: 'Urgent', deadline: new Date().toISOString() });
  check('POST with invalid priority returns 400', r.status === 400);

  // 6. GET all -> 1 task
  r = await call('GET', '/tasks');
  check('GET /tasks returns the created task', r.status === 200 && r.body.data.length === 1);

  // 7. GET single
  r = await call('GET', `/tasks/${taskId}`);
  check('GET /tasks/:id returns the task', r.status === 200 && r.body.data._id === taskId);

  // 8. GET invalid ObjectId
  r = await call('GET', '/tasks/not-an-id');
  check('GET invalid ObjectId returns 400', r.status === 400);

  // 9. GET missing task
  r = await call('GET', '/tasks/507f1f77bcf86cd799439011');
  check('GET missing task returns 404', r.status === 404);

  // 10. PUT update
  r = await call('PUT', `/tasks/${taskId}`, { title: 'Finish calculus assignment (edited)', priority: 'Medium' });
  check('PUT /tasks/:id updates title and priority', r.status === 200 && r.body.data.title.includes('edited') && r.body.data.priority === 'Medium');

  // 11. PATCH toggle complete
  r = await call('PATCH', `/tasks/${taskId}/complete`);
  check('PATCH /tasks/:id/complete marks Completed', r.status === 200 && r.body.data.status === 'Completed');

  // 12. PATCH toggle back to pending
  r = await call('PATCH', `/tasks/${taskId}/complete`);
  check('PATCH complete again returns Pending', r.status === 200 && r.body.data.status === 'Pending');

  // 13. PATCH complete on missing id
  r = await call('PATCH', '/tasks/507f1f77bcf86cd799439011/complete');
  check('PATCH complete missing task returns 404', r.status === 404);

  // 14. Create a second task and complete it (for stats simulation)
  r = await call('POST', '/tasks', {
    title: 'Read chapter 5',
    priority: 'Low',
    deadline: new Date(Date.now() - 3600000).toISOString(),
  });
  completedId = r.body?.data?._id;
  await call('PATCH', `/tasks/${completedId}/complete`);
  r = await call('GET', '/tasks');
  const counts = {
    total: r.body.data.length,
    pending: r.body.data.filter((t) => t.status === 'Pending').length,
    completed: r.body.data.filter((t) => t.status === 'Completed').length,
  };
  check('Stats from DB: total=2 pending=1 completed=1', counts.total === 2 && counts.pending === 1 && counts.completed === 1);

  // 15. DELETE
  r = await call('DELETE', `/tasks/${completedId}`);
  check('DELETE /tasks/:id deletes the task', r.status === 200);
  r = await call('GET', '/tasks');
  check('Deleted task no longer in list', r.body.data.length === 1);

  // 16. DELETE missing id
  r = await call('DELETE', '/tasks/507f1f77bcf86cd799439011');
  check('DELETE missing task returns 404', r.status === 404);

  // 17. Unknown route -> 404 JSON
  r = await call('GET', '/unknown');
  check('Unknown route returns 404 JSON error', r.status === 404 && r.body?.success === false);

  // summary
  const failed = results.filter((x) => !x.pass);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  await mongooseClose();
  await mongod.stop();
  process.exit(failed.length > 0 ? 1 : 0);
})().catch(async (error) => {
  console.error('Test run failed:', error);
  try { if (mongod) await mongod.stop(); } catch { /* ignore */ }
  process.exit(1);
});

function mongooseClose() {
  const mongoose = require('mongoose');
  return mongoose.connection.close();
}
