import { test, expect } from '@playwright/test';
import { MercadoLibreClient } from '../../src/api/MercadoLibreClient';

test.describe('Mercado Libre API', () => {
  test('should return departments', async ({ page }) => {
    const client = new MercadoLibreClient(page);
    const response = await client.getDepartments();

    expect(response.status()).toBe(200);

    const body: unknown = await response.json();

    expect(body).toHaveProperty('departments', expect.any(Array));
  });
});
