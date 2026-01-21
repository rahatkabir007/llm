import { z } from 'zod';

import { apiRequest } from '../../shared/lib/apiClient';
import { sessionSchema } from '../../shared/types/messaging';

const loginPayloadSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2).default('Guest User'),
});

const logoutResponseSchema = z.object({
  success: z.boolean(),
});

export type LoginPayload = z.infer<typeof loginPayloadSchema>;

export const authApi = {
  login: (payload: LoginPayload) =>
    apiRequest('/auth/login', sessionSchema, {
      method: 'POST',
      body: JSON.stringify(loginPayloadSchema.parse(payload)),
    }),
  logout: () =>
    apiRequest('/auth/logout', logoutResponseSchema, {
      method: 'POST',
    }),
  session: () =>
    apiRequest('/auth/session', sessionSchema, {
      method: 'GET',
    }),
};
