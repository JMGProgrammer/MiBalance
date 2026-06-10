import { ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-graphite-50">
      <Header />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6 pb-24 lg:pb-6">
          {children}
        </main>
      </div>

      <BottomNav />
    </div>
  );
}
