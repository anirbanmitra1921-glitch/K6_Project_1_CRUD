import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend, Counter } from 'k6/metrics';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';
import { SharedArray } from 'k6/data';
import papaparse from 'https://jslib.k6.io/papaparse/5.1.1/index.js';


const csvData = new SharedArray('User data', function () {
  const raw = open('./users.csv');
  const parsed = papaparse.parse(raw, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim(),
  }).data;

  console.log('🔍 Parsed CSV data:', JSON.stringify(parsed, null, 2));
  return parsed;
});


const API_KEY = 'reqres-free-v1';


const createDuration = new Trend('create_duration');
const readDuration = new Trend('read_duration');
const updateDuration = new Trend('update_duration');
const deleteDuration = new Trend('delete_duration');


const createCount = new Counter('create_count');
const readCount = new Counter('read_count');
const updateCount = new Counter('update_count');
const deleteCount = new Counter('delete_count');

export const options = {
  vus: 5,
  iterations: 5,
  thresholds: {
    http_req_duration: ['p(90)<1000', 'p(95)<1000'],
    create_duration: ['p(90)<1000','p(95)<800'],
    read_duration: ['p(90)<1000','p(95)<800'],
    update_duration: ['p(90)<1000','p(95)<800'],
    delete_duration: ['p(90)<1000','p(95)<800'],
  },
};

export default function () {
  const user = csvData[(__VU - 1) % csvData.length];

  const baseUrl = 'https://reqres.in/api';
  const createUrl = `${baseUrl}/users`;
  const readUrl = `${baseUrl}/users?page=2`;
  const loginUrl = `${baseUrl}/login`;

  const params = {
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
    },
  };

  const createPayload = JSON.stringify({ name: user.name, job: user.job });
  const resCreate = http.post(createUrl, createPayload, params);
  createDuration.add(resCreate.timings.duration);
  createCount.add(1);
  const createBody = JSON.parse(resCreate.body || '{}');
  const createdUserId = createBody.id;

  
  check(resCreate, {
    'Create response status is 201': (r) => r.status === 201,
    'Create response contains id': (r) => r.status === 201 && createBody.id !== undefined,
    'Created user name matches': () => createBody.name === user.name,
  });

  const userUrl = `${baseUrl}/users/${createdUserId}`;
  const updatePayload = JSON.stringify({
    name: `${user.name} Updated`,
    job: `${user.job} Updated`,
  });

  const resRead = http.get(readUrl, params);
  readDuration.add(resRead.timings.duration);
  readCount.add(1);

  const loginPayload = JSON.stringify({
    email: 'eve.holt@reqres.in',
    password: 'cityslicka',
  });
  const resLogin = http.post(loginUrl, loginPayload, params);

  const resUpdate = http.put(userUrl, updatePayload, params);
  updateDuration.add(resUpdate.timings.duration);
  updateCount.add(1);

  const resDelete = http.del(userUrl, null, params);
  deleteDuration.add(resDelete.timings.duration);
  deleteCount.add(1);

  
  check(resRead, { 'Read is 200': (r) => r.status === 200 });
  check(resLogin, { 'Login is 200': (r) => r.status === 200 });
  check(resUpdate, { 'Update is 200': (r) => r.status === 200 });
  check(resDelete, { 'Delete is 204': (r) => r.status === 204 });

  
  console.log(`🧾 CREATE Response for ${user.name}: ${resCreate.body}`);
  console.log(`🧾 READ Response: ${resRead.body}`);
  console.log(`🧾 LOGIN Response: ${resLogin.body}`);
  console.log(`🧾 UPDATE Response: ${resUpdate.body}`);
  console.log(`🧾 DELETE Response: ${resDelete.body}`);
  console.log(`✅ Created user: ${createBody.name}, ID: ${createdUserId}, At: ${createBody.createdAt}`);

  sleep(1);
}

// 📄 HTML Report
export function handleSummary(data) {
  return {
    'summary.html': htmlReport(data),
  };
}