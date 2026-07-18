import React from 'react';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  fullscreen?: boolean;
}

export const Loader: React.FC<LoaderProps> = ({
  size = 'md',
  label,
  fullscreen = false,
}) => {
  const sizeClasses = {
    sm: 'h-6 w-6 border-2',
    md: 'h-10 w-10 border-2',
    lg: 'h-16 w-16 border-2',
  };

  const loaderContent = (
    <div className="flex flex-col items-center justify-center gap-3">
      <div
        className={`
          animate-spin 
          rounded-full 
          border-slate-200 
          border-t-brand-primary 
          ${sizeClasses[size]}
        `}
      />
      {label && (
        <span className="text-xs font-semibold tracking-wider text-brand-text-muted uppercase font-technical">
          {label}
        </span>
      )}
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-bg/85 backdrop-blur-sm">
        {loaderContent}
      </div>
    );
  }

  return loaderContent;
};
export default Loader;
