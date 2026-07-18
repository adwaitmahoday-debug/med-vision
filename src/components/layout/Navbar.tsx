'use client';

import React from 'react';
import { usePathname, Link } from '@/i18n/routing';
import { Bell, Globe, ShieldAlert } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { user, setUserLanguage, settings } = useAppStore();

  const getPageTitle = () => {
    if (pathname.startsWith('/dashboard')) return 'Clinical Dashboard';
    if (pathname.startsWith('/scanner')) return 'Medicine Verification Scanner';
    if (pathname.startsWith('/scan-result')) return 'Authenticity Verification Report';
    if (pathname.startsWith('/assistant')) return 'AI Health Assistant';
    if (pathname.startsWith('/history')) return 'Verification Scan Logs';
    if (pathname.startsWith('/alerts')) return 'CDSCO Safety Warnings';
    if (pathname.startsWith('/profile')) return 'Settings & Preferences';
    return '';
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setUserLanguage(e.target.value);
  };

  if (pathname === '/' || pathname === '/login' || pathname === '/register') {
    return null;
  }

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी (Hindi)' },
    { code: 'te', name: 'తెలుగు (Telugu)' },
  ];

  return (
    <header className="sticky top-0 z-30 w-full h-16 border-b border-brand-border glass-header flex items-center justify-between px-4 md:px-8 select-none">
      {/* Mobile Title / Sidebar Indicator */}
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="md:hidden flex items-center gap-1.5 mr-2">
          <ShieldAlert className="h-5 w-5 text-brand-primary" />
          <span className="font-bold text-sm text-brand-text-main">MedLens</span>
        </Link>
        <h1 className="text-base md:text-lg font-semibold text-brand-text-main">
          {getPageTitle()}
        </h1>
      </div>

      {/* Quick Settings & Navigation items */}
      <div className="flex items-center gap-3.5">
        {/* Language quick switcher */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-1 bg-brand-surface-low border border-brand-border rounded-sm px-2 py-1 shrink-0"
        >
          <Globe className="h-3.5 w-3.5 text-slate-400" />
          <select
            value={settings.language}
            onChange={handleLanguageChange}
            className="text-xs font-semibold uppercase bg-transparent text-brand-text-main border-none focus:outline-none focus:ring-0 cursor-pointer font-technical"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.code}
              </option>
            ))}
          </select>
        </motion.div>

        {/* CDSCO Notifications Badge with animated pulsing dot */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 bg-brand-surface-low hover:bg-brand-surface-container border border-brand-border rounded-sm text-slate-500 hover:text-brand-text-main transition-all shrink-0 cursor-pointer"
          title="CDSCO Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand-error ring-2 ring-white" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand-error ring-2 ring-white animate-ping opacity-75" />
        </motion.button>
      </div>
    </header>
  );
};
export default Navbar;

