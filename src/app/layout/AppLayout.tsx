import { ReactNode } from 'react';

// import Footer from './Footer';
// import Header from './Header';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-25 text-ink">
      <main className="flex-1">{children}</main>
    </div>
  );
}

export default AppLayout;
