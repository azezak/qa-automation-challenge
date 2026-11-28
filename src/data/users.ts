import { randomUUID } from 'node:crypto';
import type { RegistrationData } from '../types/auth.types';

export function createTestUser(): RegistrationData {
  return {
    firstName: 'Test',
    lastName: 'User',
    email: `qa-${randomUUID()}@example.com`,
    password: 'TestPassword123!',
  };
}
