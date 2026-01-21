import { ZodSchema } from 'zod';

import { env } from './env';

const jsonHeaders = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
};

const normalizeUrl = (path: string) => {
  if (path.startsWith('http')) return path;
  const base = env.apiBase || '';
  if (path.startsWith('/')) return `${base}${path}`;
  return `${base}/${path}`;
};

export async function apiRequest<T>(
  path: string,
  schema: ZodSchema<T>,
  init?: RequestInit,
): Promise<T> {
  const url = normalizeUrl(path);
  const response = await fetch(url, {
    ...init,
    headers: {
      ...jsonHeaders,
      ...(init?.headers || {}),
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  const json = await response.json();
  return schema.parse(json);
}
