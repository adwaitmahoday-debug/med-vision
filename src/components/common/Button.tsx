'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  icon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer';
  
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs rounded-sm gap-1.5',
    md: 'px-4 py-2.5 text-sm rounded-default gap-2 shadow-sm',
    lg: 'px-6 py-3.5 text-base rounded-md gap-2.5 shadow-md',
  };

  const variantStyles = {
    primary: 'bg-brand-primary text-white hover:bg-brand-primary-container border border-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]',
    secondary: 'bg-brand-surface-low text-brand-text-main border border-brand-border hover:bg-brand-surface-container',
    success: 'bg-brand-success text-white hover:opacity-90',
    warning: 'bg-brand-warning text-white hover:opacity-90',
    danger: 'bg-brand-error text-white hover:opacity-90',
    outline: 'bg-transparent border border-brand-border text-brand-text-main hover:bg-brand-surface-low',
    ghost: 'bg-transparent text-brand-text-main hover:bg-brand-surface-low',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <motion.button
      whileHover={{ 
        y: -2,
        scale: 1.01,
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.05)"
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 500, damping: 25 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`}
      disabled={disabled || isLoading}
      {...(props as any)}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin text-current" />
      ) : (
        icon && <span className="flex-shrink-0">{icon}</span>
      )}
      <span>{children}</span>
    </motion.button>
  );
};

export default Button;
