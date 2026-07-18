import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = '', ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label className="text-xs font-semibold uppercase tracking-wider text-brand-text-muted font-technical">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full 
            px-3.5 
            py-2.5 
            text-sm 
            bg-transparent 
            border 
            ${error ? 'border-brand-error focus:ring-brand-error/20 focus:border-brand-error' : 'border-brand-border focus:ring-brand-primary/10 focus:border-brand-primary'} 
            rounded-sm 
            text-brand-text-main 
            placeholder-slate-400 
            transition-all 
            duration-200 
            focus:outline-none 
            focus:ring-4 
            disabled:opacity-50 
            disabled:cursor-not-allowed
            ${className}
          `}
          {...props}
        />
        {error && (
          <span className="text-xs font-medium text-brand-error">
            {error}
          </span>
        )}
        {!error && helperText && (
          <span className="text-xs text-brand-text-muted">
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
