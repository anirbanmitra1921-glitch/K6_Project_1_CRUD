// Creator: Grafana k6 Browser Recorder 1.0.7

import { sleep, group } from 'k6'
import http from 'k6/http'

export const options = { vus: 10, duration: '5m' }

export default function main() {
  let response

  group('page_1 - https://automationexercise.com/', function () {
    response = http.get('https://automationexercise.com/add_to_cart/1', {
      headers: {
        accept: '*/*',
        'x-requested-with': 'XMLHttpRequest',
        'sec-ch-ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
    sleep(8.7)
    response = http.get('https://automationexercise.com/add_to_cart/2', {
      headers: {
        accept: '*/*',
        'x-requested-with': 'XMLHttpRequest',
        'sec-ch-ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
    sleep(9.7)
  })

  group('page_2 - https://automationexercise.com/view_cart', function () {
    response = http.get('https://automationexercise.com/view_cart', {
      headers: {
        'upgrade-insecure-requests': '1',
        'sec-ch-ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
    sleep(14.5)
  })

  group('page_3 - https://automationexercise.com/login', function () {
    response = http.get('https://automationexercise.com/login', {
      headers: {
        'upgrade-insecure-requests': '1',
        'sec-ch-ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
    sleep(25.2)
  })

  group('page_4 - https://automationexercise.com/signup', function () {
    response = http.post(
      'https://automationexercise.com/signup',
      {
        csrfmiddlewaretoken: 'EeDWr8xGRBzSRrCLK7eXq8fCaRXAXOyrTbH25VN8A94g9t8UbrV01F2wIB9wRBWP',
        name: 'test',
        email: 'test@example.com',
        form_type: 'signup',
      },
      {
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          origin: 'https://automationexercise.com',
          'upgrade-insecure-requests': '1',
          'sec-ch-ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
        },
      }
    )
    sleep(8.7)

    response = http.post(
      'https://automationexercise.com/signup',
      {
        csrfmiddlewaretoken: 'YHG0drSQyyEPJ7qwA1G2UaZ58CPNm34DdEK6Re8ih69d19WF1ln5vHMZGm1JgQs1',
        name: 'test',
        email: 'test1921@example.com',
        form_type: 'signup',
      },
      {
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          origin: 'https://automationexercise.com',
          'upgrade-insecure-requests': '1',
          'sec-ch-ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
        },
      }
    )
    sleep(52)

    response = http.post(
      'https://automationexercise.com/signup',
      {
        csrfmiddlewaretoken: 'aCyHiTtt921O0wLtl3g6k3M0BXdFWbiipzCNWGJVSAwciyhCMnX9VAzU9HpBQYGG',
        title: 'Mr',
        name: 'test',
        email_address: 'test1921@example.com',
        password: 'test1234567890!@#',
        days: '1',
        months: '1',
        years: '2000',
        first_name: 'Test',
        last_name: 'Test',
        company: '',
        address1: 'Test',
        address2: '',
        country: 'India',
        state: 'Test',
        city: 'Test',
        zipcode: '1000',
        mobile_number: '4837248237498237',
        form_type: 'create_account',
      },
      {
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          origin: 'https://automationexercise.com',
          'upgrade-insecure-requests': '1',
          'sec-ch-ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
        },
      }
    )
    sleep(5)
  })

  group('page_5 - https://automationexercise.com/', function () {
    response = http.get('https://automationexercise.com/', {
      headers: {
        'upgrade-insecure-requests': '1',
        'sec-ch-ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
    sleep(10.7)
  })

  group('page_6 - https://automationexercise.com/view_cart', function () {
    response = http.get('https://automationexercise.com/view_cart', {
      headers: {
        'upgrade-insecure-requests': '1',
        'sec-ch-ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
    sleep(3)
  })

  group('page_7 - https://automationexercise.com/checkout', function () {
    response = http.get('https://automationexercise.com/checkout', {
      headers: {
        'upgrade-insecure-requests': '1',
        'sec-ch-ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
    sleep(13.2)
  })

  group('page_8 - https://automationexercise.com/payment', function () {
    response = http.get('https://automationexercise.com/payment', {
      headers: {
        'upgrade-insecure-requests': '1',
        'sec-ch-ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
    sleep(13.7)
  })

  group('page_9 - https://automationexercise.com/logout', function () {
    response = http.get('https://automationexercise.com/logout', {
      headers: {
        'upgrade-insecure-requests': '1',
        'sec-ch-ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
  })
}