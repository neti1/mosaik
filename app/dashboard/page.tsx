'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';

export default function DashboardPage() {
  const [user, setUser] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Mark as mounted to prevent hydration mismatch
    setMounted(true);
    
    // Check authentication
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    // Load user data
    const email = localStorage.getItem('userEmail') || '';
    const name = localStorage.getItem('userName') || email.split('@')[0];
    setUser({ name, email });
    setLoading(false);
  }, [router]);

  // Show loading state until mounted to prevent hydration mismatch
  if (!mounted || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <Header />
      
      {/* Main Content - offset for sidebar and header */}
      <main className="ml-64 mt-16 p-6">
        {/* Overview cards inspired by your first tab screenshot (not pixel-perfect) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Projekte', left: '0 In Bearbeitung', right: '0 Überfällig', from: 'from-indigo-500', to: 'to-sky-400', icon: 'P' },
            { title: 'Aufgaben', left: '1 In Bearbeitung', right: '0 Überfällig', from: 'from-pink-500', to: 'to-rose-400', icon: '' },
            { title: 'Mängel', left: '0 In Bearbeitung', right: '0 Überfällig', from: 'from-emerald-600', to: 'to-lime-400', icon: '' },
            { title: 'Vorfälle', left: '0 In Bearbeitung', right: '0 Überfällig', from: 'from-orange-500', to: 'to-red-400', icon: '' },
            { title: 'Schätzungen', left: '0 Akzeptiert', right: '0 Abgelehnt', from: 'from-fuchsia-600', to: 'to-violet-500', icon: '' },
            { title: 'Rechnungen', left: '0 Bezahlt', right: '1 Unbezahlt', from: 'from-orange-600', to: 'to-amber-500', icon: '' },
            { title: 'Zahlungen', left: '0 Fällig', right: '0 Erhalten', from: 'from-rose-400', to: 'to-pink-400', icon: '' },
            { title: 'Blätter', left: '0 empfangen', right: '0 Genehmigt', from: 'from-sky-500', to: 'to-indigo-500', icon: '' },
          ].map((card, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-6 text-white shadow-xl bg-gradient-to-br ${card.from} ${card.to} relative overflow-hidden`}
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <span className="font-bold text-xl">{card.icon || '•'}</span>
                </div>
                <h3 className="text-2xl font-semibold">{card.title}</h3>
              </div>
              <div className="mt-6 flex items-center justify-between text-sm font-medium">
                <span className="opacity-90">{card.left}</span>
                <span className="opacity-90">{card.right}</span>
              </div>
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full" />
              <div className="absolute -right-2 -bottom-16 w-40 h-40 bg-white/10 rounded-full" />
            </div>
          ))}
        </div>

        {/* Summary tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {[
            { title: 'Benutzer', value: 2, color: 'from-fuchsia-500 to-indigo-500' },
            { title: 'Kunden', value: 1, color: 'from-green-500 to-emerald-500' },
            { title: 'Teams', value: 1, color: 'from-violet-500 to-purple-500' },
            { title: 'Artikel', value: 0, color: 'from-orange-400 to-pink-500' },
          ].map((tile, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 border border-gray-100 dark:border-gray-700 flex items-center">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tile.color} mr-4 flex items-center justify-center`}>
                <span className="text-white font-bold">•</span>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">{tile.value}</div>
                <div className="text-gray-600 dark:text-gray-400">{tile.title}</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

