'use client';

import React, { useState } from 'react';
import { useRouter, Link } from '@/i18n/routing';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import Card from '@/components/common/Card';

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading, error, clearError } = useAppStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    clearError();

    if (!name || !email || !password || !confirmPassword) {
      setValidationError('Please fill in all fields.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setValidationError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match.');
      return;
    }

    try {
      await register(name, email);
      router.push('/dashboard');
    } catch (err) {
      // Handled by store
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center py-10 px-4 select-none">
      <Card className="w-full max-w-md border-slate-200 shadow-premium" padded={true}>
        {/* Header */}
        <div className="flex flex-col items-center gap-3 text-center mb-8">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-8 w-8 text-brand-primary" />
            <span className="text-2xl font-bold tracking-tight text-brand-text-main font-sans">
              Med<span className="text-brand-primary">Lens</span>
            </span>
          </div>
          <h2 className="text-xl font-bold text-brand-text-main tracking-tight font-sans">
            Register Healthcare Profile
          </h2>
          <p className="text-xs text-brand-text-muted">
            Create verified clinical access credentials for MedLens.
          </p>
        </div>

        {/* Form fields */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name / Clinical Title"
            type="text"
            placeholder="Dr. Rajesh Kumar"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isLoading}
          />

          <Input
            label="Clinical Email"
            type="email"
            placeholder="rajesh.kumar@hospital.com"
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

          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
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
            Create Profile
          </Button>
        </form>

        {/* Navigation links */}
        <div className="mt-8 text-center text-xs text-brand-text-muted space-y-2">
          <div>
            Already have an account?{' '}
            <Link href="/login" className="text-brand-primary font-semibold hover:underline">
              Access login panel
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
