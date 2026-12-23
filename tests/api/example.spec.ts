import { test, expect } from '@playwright/test';

test('API example', async ({ request }) => {
  const response = await request.get(`${process.env.API_BASE_URL}?name=Pen`);
  expect(response.status()).toEqual(200);
  const responseBody = await response.json();
  expect(responseBody).toEqual([{"id":2,"name":"Pen","price":12,"stock":{"qty":0}}])
  expect(responseBody[0].stock.qty).toEqual(0);
  expect(response.headers()['content-type']).toBe('application/json')
});
