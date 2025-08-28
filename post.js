import http from 'k6/http';
import { check } from 'k6';
import { randomString } from 'https://jslib.k6.io/k6-utils/1.4.0/index.js';

export let options = {
  vus: 5,  // Number of virtual users
  duration: '10s',  // Test duration
};

export default function () {
  let url = 'https://reqres.in/api/users';

  let payload = JSON.stringify({
    name: `User_${__VU}_${randomString(5)}`, // Unique username per VU
    job: `Tester_${randomString(3)}`,
  });

  let params = {
    headers: { 'Content-Type': 'application/json' },
  };

  let res = http.post(url, payload, params);

  // Check response status
  check(res, {
    'Status is 201': (r) => r.status === 201,
    'Response has ID': (r) => JSON.parse(r.body).id !== undefined,
  });

  // Print response to console
  console.log(`VU ${__VU} - Response: ${res.body}`);
}
