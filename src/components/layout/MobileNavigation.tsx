'use client';

import React from 'react';
import { Link, usePathname } from '@/i18n/routing';
import { 
  LayoutDashboard, 
  ScanLine, 
  Bot, 
  History, 
  AlertTriangle 
} from 'lucide-react';

export const MobileNavigation: React.FC = () => {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Scan', path: '/scanner', icon: ScanLine },
    { name: 'AI Assistant', path: '/assistant', icon: Bot },
    { name: 'History', path: '/history', icon: History },
    { name: 'Alerts', path: '/alerts', icon: AlertTriangle },
  ];

  // Hidden on Auth, Landings, etc.
  if (pathname === '/' || pathname === '/login' || pathname === '/register') {
    return null;
  }

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-brand-border flex items-center justify-around z-30 px-2 pb-safe shadow-[0_-2px_10px_rgba(0,0,0,0.03)]">
      {menuItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname.startsWith(item.path);

        return (
          <Link
            key={item.path}
            href={item.path}
            className={`
              flex flex-col items-center justify-center flex-1 h-full py-2 gap-1 transition-all duration-150 select-none
              ${isActive ? 'text-brand-primary font-semibold' : 'text-slate-400 hover:text-slate-600'}
            `}
          >
            <div className={`p-1 rounded-sm ${isActive ? 'bg-brand-primary-light/50' : ''}`}>
              <Icon className="h-5 w-5" />
            </div>
            <span className="text-[10px] tracking-tight">{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
};
export default MobileNavigation;
