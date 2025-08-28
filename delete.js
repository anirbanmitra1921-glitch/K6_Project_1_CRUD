import http from 'k6/http';
import { check } from 'k6';

export let options = {
  vus: 5,
  duration: '5s',
};

export default function () {
  let url = 'https://reqres.in/api/users/2';

  let res = http.del(url);

  // Check if the response status is 204 (No Content)
  check(res, {
    'Status is 204': (r) => r.status === 204,
  });

  console.log(`DELETE Status: ${res.status}`);
}
