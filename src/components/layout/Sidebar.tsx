'use client';

import React from 'react';
import { Link, usePathname } from '@/i18n/routing';
import { 
  LayoutDashboard, 
  ScanLine, 
  Bot, 
  History, 
  AlertTriangle, 
  User, 
  ShieldAlert,
  LogOut
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { user, logout } = useAppStore();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Scan Medicine', path: '/scanner', icon: ScanLine },
    { name: 'AI Assistant', path: '/assistant', icon: Bot },
    { name: 'Scan History', path: '/history', icon: History },
    { name: 'Safety Alerts', path: '/alerts', icon: AlertTriangle },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  if (pathname === '/' || pathname === '/login' || pathname === '/register') {
    return null;
  }

  return (
    <aside className="hidden md:flex md:w-64 xl:w-72 flex-col fixed inset-y-0 left-0 bg-white border-r border-brand-border z-20 select-none">
      {/* Header / Brand Logo */}
      <div className="h-16 flex items-center px-6 border-b border-brand-border">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <ShieldAlert className="h-6 w-6 text-brand-primary" />
          <span className="text-xl font-bold tracking-tight text-brand-text-main font-sans">
            Med<span className="text-brand-primary">Lens</span>
          </span>
        </Link>
      </div>

      {/* Main Navigation Menu */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto relative">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.path);

          return (
            <Link
              key={item.path}
              href={item.path}
              className="relative flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-default transition-colors duration-200 group"
            >
              {/* Sliding Active Background Indicator */}
              {isActive && (
                <motion.div
                  layoutId="sidebarActiveBackground"
                  className="absolute inset-0 bg-brand-primary rounded-default shadow-sm -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              
              <motion.div 
                whileHover={{ rotate: 10 }}
                className="shrink-0"
              >
                <Icon className={`h-5 w-5 transition-colors duration-200 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-brand-text-main'}`} />
              </motion.div>
              
              <span className={`transition-colors duration-200 ${isActive ? 'text-white' : 'text-brand-text-muted group-hover:text-brand-text-main'}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Profile Box */}
      {user && (
        <div className="p-4 border-t border-brand-border bg-brand-surface-low/50">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="h-9 w-9 rounded-full bg-brand-primary-container text-white flex items-center justify-center font-bold text-sm shrink-0 uppercase">
                {user.name.slice(0, 2)}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-brand-text-main truncate">
                  {user.name}
                </span>
                <span className="text-[10px] text-brand-text-muted truncate">
                  {user.isGuest ? 'Guest User' : user.email}
                </span>
              </div>
            </div>
            
            <button
              onClick={() => logout()}
              className="p-2 text-slate-400 hover:text-brand-error rounded-sm hover:bg-red-50/50 transition-all shrink-0 cursor-pointer"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
};
export default Sidebar;
