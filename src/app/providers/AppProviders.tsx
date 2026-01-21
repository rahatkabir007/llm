import { ReactNode } from 'react';
import { Provider } from 'react-redux';

import { store } from '../../redux/store';
import NavigationProvider from './NavigationProvider';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <Provider store={store}>
      <NavigationProvider>{children}</NavigationProvider>
    </Provider>
  );
}

export default AppProviders;
