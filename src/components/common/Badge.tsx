import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'verified' | 'suspicious' | 'counterfeit' | 'info' | 'neutral';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
}) => {
  const styles = {
    verified: 'bg-brand-success-bg text-brand-success-text',
    suspicious: 'bg-brand-warning-bg text-brand-warning-text',
    counterfeit: 'bg-brand-error-bg text-brand-error-text',
    info: 'bg-brand-surface-low text-brand-primary border border-brand-border',
    neutral: 'bg-slate-100 text-slate-700 border border-slate-200',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider font-technical select-none ${styles[variant]}`}>
      {children}
    </span>
  );
};
export default Badge;
