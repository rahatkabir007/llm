
import { z } from 'zod';

const EnvSchema = z.object({
  VITE_API_BASE: z.string().default('/api'),
  VITE_USE_MOCK: z
    .union([z.string(), z.boolean()])
    .optional()
    .transform((value) => {
      if (value === undefined) return true;
      if (typeof value === 'boolean') return value;
      return value !== 'false';
    }),
});

const parsed = EnvSchema.safeParse({
  VITE_API_BASE: import.meta.env.VITE_API_BASE,
  VITE_USE_MOCK: import.meta.env.VITE_USE_MOCK,
});

if (!parsed.success) {
  console.warn('Environment validation failed', parsed.error.flatten().fieldErrors);
}

const safeEnv = parsed.success
  ? parsed.data
  : EnvSchema.parse({ VITE_API_BASE: '/api', VITE_USE_MOCK: true });

export const env = {
  apiBase: safeEnv.VITE_API_BASE || '/api',
  useMock: safeEnv.VITE_USE_MOCK,
};
