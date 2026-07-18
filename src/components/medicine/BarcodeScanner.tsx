'use client';

import React, { useState, useRef } from 'react';
import { QrCode, UploadCloud, Info, ShieldCheck, ShieldAlert, AlertTriangle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Button from '../common/Button';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { useAppStore } from '@/store/useAppStore';
import { MLVerifyResponse } from '@/services/medicine.service';

interface BarcodeScannerProps {}

interface MLResult {
  status: 'authentic' | 'suspicious' | 'counterfeit';
  confidenceScore: number;
  warnings: string[];
  fileName: string;
}

const ML_API = 'http://localhost:8000/verify-packaging';

export const BarcodeScanner: React.FC<BarcodeScannerProps> = () => {
  const router = useRouter();
  const { scanMedicineFromML } = useAppStore();
  const [isScanning, setIsScanning] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [mlResult, setMlResult] = useState<MLResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const callMLService = async (file: File) => {
    setIsScanning(true);
    setMlResult(null);
    setErrorMsg('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(ML_API, { method: 'POST', body: formData });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || 'ML service returned an error.');
      }

      const data: MLResult = await response.json();
      setMlResult(data);
    } catch (err: any) {
      setErrorMsg(err.message || 'Could not reach the ML service. Is FastAPI running on port 8000?');
    } finally {
      setIsScanning(false);
    }
  };

  const handleConfirm = async () => {
    if (!mlResult) return;
    try {
      const report = await scanMedicineFromML(mlResult as MLVerifyResponse);
      router.push(`/scan-result/${report.id}`);
    } catch {
      setErrorMsg('Failed to save report. Please try again.');
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) callMLService(file);
    e.target.value = '';
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) callMLService(file);
  };

  const resultStyles = {
    authentic: { color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200', icon: ShieldCheck, label: '✓ Authentic Medicine Pack' },
    suspicious: { color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200', icon: AlertTriangle, label: '⚠ Suspicious Packaging' },
    counterfeit: { color: 'text-red-600', bg: 'bg-red-50 border-red-200', icon: ShieldAlert, label: '✗ Counterfeit Detected' },
  };

  return (
    <Card className="flex flex-col border-slate-200/80 shadow-premium" padded={true}>
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png"
        className="hidden"
        onChange={handleFileInputChange}
      />

      <div className="text-center mb-5 max-w-sm mx-auto">
        <h3 className="text-base font-bold text-brand-text-main font-sans">
          Barcode / Image Verification
        </h3>
        <p className="text-xs text-brand-text-muted mt-1">
          Drag & drop or upload a medicine pack photo. The ML model will verify it instantly.
        </p>
      </div>

      {/* Drop zone / scanning / result */}
      {isScanning ? (
        <div className="h-44 bg-slate-900 border border-slate-700 rounded-default flex flex-col items-center justify-center gap-3">
          <Loader size="sm" label="Running ML analysis on image..." />
          <div className="w-[60%] h-0.5 bg-brand-primary animate-bounce" />
        </div>
      ) : mlResult ? (
        /* ML result card */
        (() => {
          const style = resultStyles[mlResult.status];
          const Icon = style.icon;
          return (
            <div className={`rounded-default border p-5 flex flex-col items-center gap-3 text-center ${style.bg}`}>
              <Icon className={`h-10 w-10 ${style.color}`} />
              <div>
                <p className={`font-extrabold text-sm ${style.color}`}>{style.label}</p>
                <p className="text-xs text-slate-500 mt-1">
                  Confidence: <strong>{mlResult.confidenceScore}%</strong> &nbsp;|&nbsp; File: {mlResult.fileName}
                </p>
              </div>
              <ul className="text-xs text-slate-600 list-disc list-inside text-left w-full space-y-1">
                {mlResult.warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
              <div className="flex gap-3 w-full">
                <Button
                  variant="primary"
                  className="flex-1 text-xs"
                  onClick={handleConfirm}
                  id="barcode-confirm-result-btn"
                >
                  View Full Report →
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 text-xs"
                  onClick={() => setMlResult(null)}
                  id="barcode-scan-again-btn"
                >
                  Scan Another
                </Button>
              </div>
            </div>
          );
        })()
      ) : errorMsg ? (
        <div className="h-44 bg-red-50 border border-red-200 rounded-default flex flex-col items-center justify-center gap-2 p-4 text-center">
          <ShieldAlert className="h-8 w-8 text-red-500" />
          <p className="text-xs font-bold text-red-700">ML Service Error</p>
          <p className="text-[10px] text-slate-500">{errorMsg}</p>
          <button
            onClick={() => setErrorMsg('')}
            className="text-[10px] underline text-brand-primary hover:opacity-70"
          >
            Try again
          </button>
        </div>
      ) : (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`
            h-44 border-2 border-dashed rounded-default
            flex flex-col items-center justify-center gap-3
            cursor-pointer transition-all duration-200
            ${dragActive
              ? 'border-brand-primary bg-brand-primary-light/30'
              : 'border-slate-300 hover:border-brand-primary hover:bg-brand-surface-low'}
          `}
        >
          <UploadCloud className="h-8 w-8 text-slate-400" />
          <div className="text-center pointer-events-none">
            <span className="text-xs font-semibold text-brand-primary block">
              Drag & drop pack image here
            </span>
            <span className="text-[10px] text-brand-text-muted mt-1 block">
              or click to browse · JPEG / PNG
            </span>
          </div>
        </div>
      )}

      {/* Upload button */}
      {!mlResult && !isScanning && (
        <div className="mt-4 flex flex-col gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="w-full text-xs flex items-center justify-center gap-1.5"
            id="barcode-upload-file-btn"
          >
            <UploadCloud className="h-3.5 w-3.5" />
            Browse & Upload Image
          </Button>
          <p className="text-[10px] text-center text-brand-text-muted flex items-center justify-center gap-1">
            <Info className="h-3 w-3" />
            The real ML model runs locally via FastAPI on port 8000
          </p>
        </div>
      )}
    </Card>
  );
};
export default BarcodeScanner;
