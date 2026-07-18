'use client';

import React from 'react';
import { usePathname } from '@/i18n/routing';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import MobileNavigation from "./MobileNavigation";

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export const LayoutWrapper: React.FC<LayoutWrapperProps> = ({ children }) => {
  const pathname = usePathname();
  
  // Routes that should use the full-width landing page layout with no application sidebars/padding
  const isLandingOrAuth = pathname === '/' || pathname === '/login' || pathname === '/register';

  if (isLandingOrAuth) {
    return (
      <div className="w-full min-h-screen flex flex-col">
        {children}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full">
      {/* Desktop/Tablet Sidebar */}
      <Sidebar />

      {/* Main Layout Area */}
      <div className="flex flex-col flex-1 min-w-0 md:pl-64 xl:pl-72 pb-16 md:pb-0">
        {/* Sticky Frosted Header */}
        <Navbar />

        {/* Page Router Viewport with animated page transition */}
        <main className="flex-1 p-4 md:p-8 max-w-(--spacing-container-max) mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <MobileNavigation />
    </div>
  );
};

export default LayoutWrapper;
