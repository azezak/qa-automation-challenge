import type { Page, Response } from '@playwright/test';

export class MercadoLibreClient {
  constructor(private readonly page: Page) {}

  async getDepartments(): Promise<Response> {
    const response = await this.page.goto('/menu/departments');

    if (!response) {
      throw new Error('No response received from Mercado Libre');
    }

    return response;
  }
}
