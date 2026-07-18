import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import Button from './Button';

interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  title = 'System Error',
  message,
  onRetry,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-6 border border-brand-error/25 bg-brand-error-bg/30 rounded-default text-center gap-3">
      <AlertCircle className="h-8 w-8 text-brand-error" />
      <div>
        <h4 className="font-semibold text-brand-error-text text-sm">
          {title}
        </h4>
        <p className="text-xs text-brand-text-muted mt-1 max-w-sm">
          {message}
        </p>
      </div>
      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          icon={<RefreshCw className="h-3.5 w-3.5" />}
          className="text-xs border-brand-error/30 hover:bg-brand-error-bg/20 text-brand-error-text mt-1"
        >
          Retry Request
        </Button>
      )}
    </div>
  );
};
export default ErrorMessage;
