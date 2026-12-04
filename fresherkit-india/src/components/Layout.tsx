import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { HelmetProvider } from 'react-helmet-async';

export function Layout() {
  return (
    <HelmetProvider>
      <div className="min-h-screen flex flex-col bg-white dark:bg-navy-900">
        <Header />
        <main className="flex-1 pt-16 lg:pt-14">
          <Outlet />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}
