'use client';

import { usePathname } from 'next/navigation';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Pages where we don't want to show Sidebar and Header
  const publicPages = ['/login', '/register'];
  const isPublicPage = publicPages.includes(pathname);

  // Don't render Sidebar/Header on public pages
  if (isPublicPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <Header />
      {/* Main Content - offset for sidebar and header */}
      <main className="ml-64 mt-16 p-6">
        {children}
      </main>
    </div>
  );
}

