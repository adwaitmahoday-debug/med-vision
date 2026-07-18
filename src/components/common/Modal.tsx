import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import Card from './Card';
import Button from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footerActions?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footerActions,
  size = 'md',
}) => {
  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizeWidths = {
    sm: 'max-w-md',
    md: 'max-w-xl',
    lg: 'max-w-3xl',
    xl: 'max-w-5xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-sm transition-opacity duration-300">
      <div className="fixed inset-0" onClick={onClose} />
      
      <div className={`relative w-full ${sizeWidths[size]} z-10 transition-transform duration-300 transform scale-100`}>
        <Card className="shadow-premium flex flex-col max-h-[90vh] overflow-hidden" padded={false}>
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-brand-border">
            <h3 className="text-lg font-semibold text-brand-text-main">
              {title}
            </h3>
            <Button
              variant="ghost"
              size="sm"
              className="p-1 rounded-sm text-brand-text-muted hover:text-brand-text-main"
              onClick={onClose}
              icon={<X className="h-4 w-4" />}
            />
          </div>

          {/* Body */}
          <div className="flex-1 px-6 py-5 overflow-y-auto text-sm text-brand-text-muted leading-relaxed">
            {children}
          </div>

          {/* Footer */}
          {footerActions && (
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-brand-border bg-brand-surface-low">
              {footerActions}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
export default Modal;
