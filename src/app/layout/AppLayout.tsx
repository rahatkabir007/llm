import { ReactNode } from 'react';

// import Footer from './Footer';
// import Header from './Header';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* <Header /> */}
      <main className="bg-white flex-1">{children}</main>
      {/* <Footer /> */}
    </div>
  );
}

export default AppLayout;
