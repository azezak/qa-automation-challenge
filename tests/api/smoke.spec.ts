import { test, expect } from '@playwright/test';

test('should return a successful response', async ({ request }) => {
  const response = await request.get('/');

  expect(response.status()).toBe(200);
});
