import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'antd/dist/reset.css';

import App from './app/App.tsx';
import { AppProviders } from './app/providers/AppProviders';
import './index.css';
import { env } from './shared/lib/env';
import { setupMockServer } from './modules/mock/mockServer';

if (env.useMock) {
  setupMockServer(true);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </StrictMode>
);
