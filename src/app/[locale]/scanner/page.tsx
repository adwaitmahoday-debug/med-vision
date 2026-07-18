'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, QrCode, ShieldAlert } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import ScannerCamera from '@/components/medicine/ScannerCamera';
import BarcodeScanner from '@/components/medicine/BarcodeScanner';
import Loader from '@/components/common/Loader';
import Card from '@/components/common/Card';

export default function ScannerPage() {
  const router = useRouter();
  const { user } = useAppStore();
  const [scanMode, setScanMode] = useState<'camera' | 'barcode'>('camera');

  useEffect(() => {
    if (!user) router.push('/');
  }, [user, router]);

  if (!user) {
    return <Loader fullscreen label="Authenticating session..." />;
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 select-none">
      {/* Tab Select Mode */}
      <div className="flex border border-brand-border bg-white rounded-default p-1 shadow-sm">
        <button
          onClick={() => setScanMode('camera')}
          className={`
            flex-1 flex items-center justify-center gap-2 py-3.5 text-xs font-bold uppercase tracking-wider font-technical rounded-sm transition-all duration-155
            ${scanMode === 'camera' 
              ? 'bg-brand-primary text-white shadow-sm' 
              : 'text-brand-text-muted hover:text-brand-text-main hover:bg-brand-surface-low'
            }
          `}
        >
          <Camera className="h-4.5 w-4.5" />
          Live Pack OCR Scanner
        </button>
        <button
          onClick={() => setScanMode('barcode')}
          className={`
            flex-1 flex items-center justify-center gap-2 py-3.5 text-xs font-bold uppercase tracking-wider font-technical rounded-sm transition-all duration-155
            ${scanMode === 'barcode' 
              ? 'bg-brand-primary text-white shadow-sm' 
              : 'text-brand-text-muted hover:text-brand-text-main hover:bg-brand-surface-low'
            }
          `}
        >
          <QrCode className="h-4.5 w-4.5" />
          Barcode & File Upload
        </button>
      </div>

      {/* Mode Panel */}
      {scanMode === 'camera' ? (
        <ScannerCamera />
      ) : (
        <BarcodeScanner />
      )}

      {/* Safety notice banner */}
      <Card className="flex items-start gap-3 bg-brand-primary-light border-brand-primary/10 shadow-sm" padded={true}>
        <ShieldAlert className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />
        <div className="text-xs text-brand-text-muted leading-relaxed">
          <span className="font-bold text-brand-text-main block">CDSCO Verification Disclaimer:</span>
          MedLens analyzes physical container profiles and labels against central registries. However, always check red line warnings on scheduled drugs and consult licensed pharmacists for questionable batches.
        </div>
      </Card>
    </div>
  );
}
