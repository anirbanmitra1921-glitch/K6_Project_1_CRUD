import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 1,
  iterations: 1,
};

export default function () {
  let res = http.get('https://reqres.in/api/users?page=2');

  check(res, {
    'Status is 200': (r) => r.status === 200,
    'Response has userId': (r) => JSON.parse(r.body).userId !== undefined,
  });
}
