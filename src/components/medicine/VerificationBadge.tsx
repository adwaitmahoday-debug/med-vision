import React from 'react';
import { ShieldCheck, ShieldAlert, AlertTriangle } from 'lucide-react';
import { MedicineStatus } from '../../types';

interface VerificationBadgeProps {
  status: MedicineStatus;
  confidenceScore?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  status,
  confidenceScore,
  size = 'md',
}) => {
  const config = {
    verified: {
      icon: ShieldCheck,
      label: 'Verified Authentic',
      className: 'bg-brand-success-bg text-brand-success-text border-brand-success/20',
      iconClass: 'text-brand-success',
    },
    suspicious: {
      icon: AlertTriangle,
      label: 'Suspicious — Manual Check Required',
      className: 'bg-brand-warning-bg text-brand-warning-text border-brand-warning/20',
      iconClass: 'text-brand-warning',
    },
    counterfeit: {
      icon: ShieldAlert,
      label: 'Counterfeit Detected',
      className: 'bg-brand-error-bg text-brand-error-text border-brand-error/20',
      iconClass: 'text-brand-error',
    },
  };

  const sizeConfig = {
    sm: { icon: 'h-4 w-4', text: 'text-xs', padding: 'px-3 py-1.5' },
    md: { icon: 'h-5 w-5', text: 'text-sm', padding: 'px-4 py-2' },
    lg: { icon: 'h-6 w-6', text: 'text-base', padding: 'px-5 py-3' },
  };

  const { icon: Icon, label, className, iconClass } = config[status];
  const { icon: iconSize, text, padding } = sizeConfig[size];

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-default border font-semibold font-sans select-none ${padding} ${text} ${className}`}
    >
      <Icon className={`shrink-0 ${iconSize} ${iconClass}`} />
      <span>{label}</span>
      {confidenceScore !== undefined && (
        <span className="font-technical text-xs opacity-75 ml-1">
          {confidenceScore}%
        </span>
      )}
    </div>
  );
};
export default VerificationBadge;
