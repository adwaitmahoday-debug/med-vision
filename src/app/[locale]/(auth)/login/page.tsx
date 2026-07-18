'use client';

import React, { useState } from 'react';
import { useRouter, Link } from '@/i18n/routing';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import Card from '@/components/common/Card';

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error, clearError } = useAppStore();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    clearError();

    if (!email || !password) {
      setValidationError('Please enter both email and password.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err) {
      // Error handled by store
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center py-10 px-4 select-none">
      <Card className="w-full max-w-md border-slate-200 shadow-premium" padded={true}>
        {/* Brand logo header */}
        <div className="flex flex-col items-center gap-3 text-center mb-8">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-8 w-8 text-brand-primary" />
            <span className="text-2xl font-bold tracking-tight text-brand-text-main font-sans">
              Med<span className="text-brand-primary">Lens</span>
            </span>
          </div>
          <h2 className="text-xl font-bold text-brand-text-main tracking-tight font-sans">
            Healthcare Sign In
          </h2>
          <p className="text-xs text-brand-text-muted">
            Access CDSCO recall databases and smart medicine verification tools.
          </p>
        </div>

        {/* Form elements */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Clinical Email"
            type="email"
            placeholder="name@hospital.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
          />

          {validationError && (
            <div className="text-xs font-semibold text-brand-error mt-2">
              {validationError}
            </div>
          )}

          {error && (
            <div className="text-xs font-semibold text-brand-error mt-2 bg-brand-error-bg/30 p-2.5 rounded-sm border border-brand-error/20">
              {error}
            </div>
          )}

          <Button
            type="submit"
            isLoading={isLoading}
            fullWidth
            variant="primary"
            icon={<ArrowRight className="h-4 w-4" />}
            className="mt-6 font-semibold"
          >
            Access Dashboard
          </Button>
        </form>

        {/* Footer links */}
        <div className="mt-8 text-center text-xs text-brand-text-muted space-y-2">
          <div>
            Don&apos;t have an account?{' '}
            <Link href="/register" className="text-brand-primary font-semibold hover:underline">
              Create healthcare credentials
            </Link>
          </div>
          <div>
            <Link href="/" className="hover:underline">
              Back to Landing Page
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
}
