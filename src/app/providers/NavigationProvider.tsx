import { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';

interface NavigationProviderProps {
  children: ReactNode;
}

export function NavigationProvider({ children }: NavigationProviderProps) {
  return <BrowserRouter>{children}</BrowserRouter>;
}

export default NavigationProvider;
