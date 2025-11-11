'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  path?: string;
  hasArrow?: boolean;
  children?: NavItem[];
}

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const navItems: NavItem[] = [
    {
      label: 'Instrumententafel',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      path: '/dashboard',
    },
    {
      label: 'Verwaltung',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      hasArrow: true,
      children: [
        { label: 'Rollen', icon: <span className="w-2.5 h-2.5 rounded-full bg-white/80 inline-block" />, path: '/verwaltung/rollen' },
        { label: 'Abteilungen', icon: <span className="w-2.5 h-2.5 rounded-full bg-white/80 inline-block" />, path: '/verwaltung/abteilungen' },
        { label: 'Teams', icon: <span className="w-2.5 h-2.5 rounded-full bg-white/80 inline-block" />, path: '/verwaltung/teams' },
      ],
    },
    {
      label: 'Personal',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      hasArrow: true,
      children: [
        { label: 'Benutzer', icon: <span className="w-2.5 h-2.5 rounded-full bg-white/80 inline-block" />, path: '/personal/benutzer' },
        { label: 'Blätter', icon: <span className="w-2.5 h-2.5 rounded-full bg-white/80 inline-block" />, path: '/personal/blaetter' },
        { label: 'Ferien', icon: <span className="w-2.5 h-2.5 rounded-full bg-white/80 inline-block" />, path: '/personal/ferien' },
        { label: 'Arbeitszeittabelle', icon: <span className="w-2.5 h-2.5 rounded-full bg-white/80 inline-block" />, path: '/personal/arbeitszeittabelle' },
      ],
    },
    {
      label: 'Projektplaner',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      path: '/projektplaner',
    },
    {
      label: 'Der Umsatz',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l6-2m-6 2l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
        </svg>
      ),
      hasArrow: true,
      children: [
        { label: 'Schätzungen', icon: <span className="w-2.5 h-2.5 rounded-full bg-white/80 inline-block" />, path: '/umsatz/schaetzungen' },
        { label: 'Rechnungen', icon: <span className="w-2.5 h-2.5 rounded-full bg-white/80 inline-block" />, path: '/umsatz/rechnungen' },
        { label: 'Zahlungen', icon: <span className="w-2.5 h-2.5 rounded-full bg-white/80 inline-block" />, path: '/umsatz/zahlungen' },
        { label: 'Artikel', icon: <span className="w-2.5 h-2.5 rounded-full bg-white/80 inline-block" />, path: '/umsatz/artikel' },
        { label: 'Steuern', icon: <span className="w-2.5 h-2.5 rounded-full bg-white/80 inline-block" />, path: '/umsatz/steuern' },
      ],
    },
    {
      label: 'Projekte',
      icon: (
        <div className="w-5 h-5 rounded-full border-2 border-white flex items-center justify-center">
          <span className="text-xs font-bold">P</span>
        </div>
      ),
      path: '/dashboard',
    },
    {
      label: 'Aufgaben',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      ),
      path: '/aufgaben',
    },
    {
      label: 'Mängel',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      path: '/maengel',
    },
    {
      label: 'Treffen',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      path: '/treffen',
    },
    {
      label: 'Kunden',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      path: '/kunden',
    },
    {
      label: 'Dateimanager',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
        </svg>
      ),
      path: '/dateimanager',
    },
    {
      label: 'Vorfälle',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
      ),
      path: '/vorfaelle',
    },
    {
      label: 'Wissensbasis',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v7" />
        </svg>
      ),
      path: '/wissensbasis',
    },
    {
      label: 'Berichte',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      path: '/berichte',
    },
    {
      label: 'Termine',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      path: '/termine',
    },
    {
      label: 'Die Einstellungen',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      path: '/einstellungen',
    },
  ];

  const isActive = (path?: string) => {
    if (!path) return false;
    return pathname === path;
  };

  const handleClick = (item: NavItem) => {
    if (item.path) {
      router.push(item.path);
    } else if (item.hasArrow) {
      const label = item.label;
      setExpandedItems(prev =>
        prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label]
      );
    }
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-teal-600 via-blue-600 to-purple-700 text-white flex flex-col z-50">
      {/* Logo Section */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center space-x-3">
          {/* Mosaik Logo - Geometric M */}
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full relative">
                {/* Geometric M shape */}
                <svg viewBox="0 0 40 40" className="w-full h-full">
                  <polygon points="5,35 10,10 15,20 20,10 25,20 30,10 35,35" fill="none" stroke="white" strokeWidth="2" />
                  <polygon points="10,30 12,15 15,22 20,12 25,22 28,15 30,30" fill="rgba(255,255,255,0.3)" />
                </svg>
              </div>
            </div>
          </div>
          <span className="text-xl font-semibold">MOSAIK</span>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <ul className="space-y-1">
          {navItems.map((item, index) => {
            const active = isActive(item.path);
            return (
              <li key={index}>
                <button
                  onClick={() => handleClick(item)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${
                    active
                      ? 'bg-white/20 backdrop-blur-sm shadow-lg'
                      : 'hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="flex-shrink-0">{item.icon}</span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  {item.hasArrow && (
                    <svg
                      className={`w-4 h-4 transition-transform ${
                        expandedItems.includes(item.label) ? 'rotate-90' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  )}
                </button>
                {item.hasArrow && expandedItems.includes(item.label) && item.children?.length ? (
                  <ul className="mt-1 space-y-1 px-2">
                    {item.children.map((child, cIdx) => {
                      const childActive = isActive(child.path);
                      return (
                        <li key={cIdx}>
                          <button
                            onClick={() => child.path && router.push(child.path)}
                            className={`w-full flex items-center px-4 py-2 rounded-lg text-left transition ${
                              childActive ? 'bg-white/20' : 'hover:bg-white/10'
                            }`}
                          >
                            <span className="mr-3">{child.icon}</span>
                            <span className="text-sm">{child.label}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

