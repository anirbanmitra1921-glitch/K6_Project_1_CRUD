import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  vus: 1, // Number of virtual users
  duration: '5s', // Test duration
};

export default function () {
  let url = 'https://reqres.in/api/login';
  let payload = JSON.stringify({
    email: 'eve.holt@reqres.in',
    password: 'cityslicka',
  });

  let params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  let res = http.post(url, payload, params);

  check(res, {
    'Login successful': (r) => r.status === 200,
    'Token received': (r) => JSON.parse(r.body).token !== undefined,
  });

  sleep(1);
}
