'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldAlert, Home } from 'lucide-react';
import Button from '@/components/common/Button';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-12rem)] text-center px-4 gap-4 select-none">
      <ShieldAlert className="h-14 w-14 text-slate-300" />
      <div>
        <h1 className="text-6xl font-extrabold tracking-tight text-brand-text-main font-sans">
          404
        </h1>
        <p className="text-sm text-brand-text-muted mt-2 max-w-xs mx-auto leading-relaxed">
          The clinical record or page you are looking for does not exist or has been moved.
        </p>
      </div>
      <Link href="/dashboard">
        <Button variant="primary" icon={<Home className="h-4 w-4" />} className="mt-2 font-semibold">
          Return to Dashboard
        </Button>
      </Link>
    </div>
  );
}
