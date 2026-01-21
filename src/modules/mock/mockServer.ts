import { conversationDetailSchema, conversationListSchema, sessionSchema } from '../../shared/types/messaging';
import { env } from '../../shared/lib/env';
import { mockConversationDetails, mockConversations, mockUser } from './mockData';

const SESSION_KEY = 'mock-demo-session';
let mockServerStarted = false;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const jsonResponse = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const normalizePath = (pathname: string) => pathname.replace(/\/+$/, '');

export function setupMockServer(enabled: boolean) {
  if (!enabled || mockServerStarted) return;
  mockServerStarted = true;

  const originalFetch = window.fetch.bind(window);
  const basePath = (() => {
    if (!env.apiBase) return '/api';
    if (env.apiBase.startsWith('http')) {
      try {
        return normalizePath(new URL(env.apiBase).pathname || '/api');
      } catch {
        return '/api';
      }
    }
    return normalizePath(env.apiBase);
  })();

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' || input instanceof URL ? new URL(input, window.location.origin) : new URL(input.url);
    const path = normalizePath(url.pathname);
    const method = (init?.method || 'GET').toUpperCase();

    const isSessionActive = () => localStorage.getItem(SESSION_KEY) === 'true';
    const requireAuth = () => {
      if (!isSessionActive()) {
        return jsonResponse({ error: 'Unauthorized' }, 401);
      }
      return null;
    };

    // Auth: login
    if (path === normalizePath(`${basePath}/auth/login`) && method === 'POST') {
      await wait(200);
      localStorage.setItem(SESSION_KEY, 'true');
      return jsonResponse(sessionSchema.parse({ user: mockUser }));
    }

    // Auth: session
    if (path === normalizePath(`${basePath}/auth/session`) && method === 'GET') {
      await wait(150);
      if (!isSessionActive()) {
        return jsonResponse({ error: 'Unauthorized' }, 401);
      }
      return jsonResponse(sessionSchema.parse({ user: mockUser }));
    }

    // Auth: logout
    if (path === normalizePath(`${basePath}/auth/logout`) && method === 'POST') {
      localStorage.removeItem(SESSION_KEY);
      return jsonResponse({ success: true });
    }

    // Conversations list
    if (path === normalizePath(`${basePath}/conversations`) && method === 'GET') {
      const unauthorized = requireAuth();
      if (unauthorized) return unauthorized;
      await wait(200);
      return jsonResponse(conversationListSchema.parse({ items: mockConversations }));
    }

    // Conversation detail
    if (path.startsWith(normalizePath(`${basePath}/conversations/`)) && method === 'GET') {
      const unauthorized = requireAuth();
      if (unauthorized) return unauthorized;
      const conversationId = path.split('/').pop() || '';
      const detail = mockConversationDetails[conversationId];

      if (!detail) {
        return jsonResponse({ error: 'Conversation not found' }, 404);
      }

      await wait(220);
      return jsonResponse({
        detail: conversationDetailSchema.parse(detail),
      });
    }

    return originalFetch(input, init);
  };
}
