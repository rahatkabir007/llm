import { ReactNode } from 'react';
import { ConfigProvider } from 'antd';
import { Provider } from 'react-redux';

import { AuthProvider } from '../../modules/auth/AuthProvider';
import { store } from '../../redux/store';
import NavigationProvider from './NavigationProvider';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <Provider store={store}>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#1f64ff',
            borderRadius: 12,
            fontFamily: 'Quicksand, Sora, sans-serif',
          },
        }}
      >
        <NavigationProvider>
          <AuthProvider>{children}</AuthProvider>
        </NavigationProvider>
      </ConfigProvider>
    </Provider>
  );
}

export default AppProviders;
