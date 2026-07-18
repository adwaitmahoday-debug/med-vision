'use client';

import React, { useState, useRef } from 'react';
import { Camera, RefreshCw, Sparkles, CheckCircle2, ShieldAlert, Upload } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Button from '../common/Button';
import Card from '../common/Card';
import { useAppStore } from '@/store/useAppStore';
import { MLVerifyResponse } from '@/services/medicine.service';

interface ScannerCameraProps {}

type ScanState = 'idle' | 'scanning' | 'processing' | 'success' | 'error';

interface MLResult {
  status: 'authentic' | 'suspicious' | 'counterfeit';
  confidenceScore: number;
  warnings: string[];
  fileName: string;
}

export const ScannerCamera: React.FC<ScannerCameraProps> = () => {
  const router = useRouter();
  const { scanMedicineFromML } = useAppStore();
  const [scanState, setScanState] = useState<ScanState>('idle');
  const [progress, setProgress] = useState(0);
  const [mlResult, setMlResult] = useState<MLResult | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const ML_API = 'http://localhost:8000/verify-packaging';

  const runProgressBar = () => {
    setProgress(0);
    setScanState('scanning');
    intervalRef.current = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) {
          clearInterval(intervalRef.current!);
          return 90; // hold at 90 until API responds
        }
        return prev + 8;
      });
    }, 120);
  };

  const finishProgress = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setProgress(100);
    setScanState('processing');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show local preview
    const reader = new FileReader();
    reader.onloadend = () => setPreviewUrl(reader.result as string);
    reader.readAsDataURL(file);

    runProgressBar();
    setMlResult(null);
    setErrorMsg('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(ML_API, { method: 'POST', body: formData });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || 'ML service error');
      }

      const data: MLResult = await response.json();
      finishProgress();

      // Short pause for "processing" animation then show success
      setTimeout(() => {
        setMlResult(data);
        setScanState('success');
      }, 1600);

    } catch (err: any) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setErrorMsg(err.message || 'Could not reach ML service. Is the FastAPI server running?');
      setScanState('error');
      setProgress(0);
    }

    // Reset file input so same file can be re-uploaded
    e.target.value = '';
  };

  const handleConfirm = async () => {
    if (!mlResult) return;
    try {
      const report = await scanMedicineFromML(mlResult as MLVerifyResponse);
      router.push(`/scan-result/${report.id}`);
    } catch {
      setErrorMsg('Failed to save scan report. Please try again.');
    }
  };

  const handleReset = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setScanState('idle');
    setProgress(0);
    setMlResult(null);
    setPreviewUrl(null);
    setErrorMsg('');
  };

  // Simulated AI keypoints shown during scanning
  const keypoints = [
    { x: '25%', y: '30%' },
    { x: '70%', y: '25%' },
    { x: '40%', y: '60%' },
    { x: '80%', y: '65%' },
    { x: '15%', y: '75%' },
  ];

  const resultColor = mlResult?.status === 'authentic'
    ? 'text-emerald-400 border-emerald-500'
    : mlResult?.status === 'suspicious'
    ? 'text-amber-400 border-amber-500'
    : 'text-red-400 border-red-500';

  return (
    <Card className="flex flex-col items-center border-slate-200/80 shadow-premium" padded={true}>
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="text-center mb-5 max-w-sm">
        <h3 className="text-base font-bold text-brand-text-main font-sans">
          Live Verification Scanner
        </h3>
        <p className="text-xs text-brand-text-muted mt-1">
          Upload a medicine pack photo — the AI model will verify authenticity.
        </p>
      </div>

      {/* Viewport */}
      <div className="relative w-full max-w-md aspect-video bg-[#0b1c30] rounded-default overflow-hidden flex flex-col items-center justify-center border border-slate-700 shadow-inner">

        {/* Preview image behind overlays */}
        {previewUrl && (
          <img
            src={previewUrl}
            alt="Uploaded preview"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
        )}

        {/* Scanning grid + laser */}
        {scanState === 'scanning' && (
          <>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(37,99,235,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
            <motion.div
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-primary to-transparent shadow-[0_0_12px_#004ac6] z-10"
            />
          </>
        )}

        {/* Scanner reticle */}
        <div className="absolute w-[85%] h-[75%] border border-dashed border-slate-500/30 rounded-sm flex items-center justify-center pointer-events-none">
          {scanState === 'scanning' && (
            <div className="absolute inset-0 border border-brand-primary/50 rounded-sm animate-pulse" />
          )}
        </div>

        {/* Keypoints during scanning */}
        {scanState === 'scanning' && (
          <div className="absolute inset-0 pointer-events-none z-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute border border-brand-success bg-brand-success-bg/10 rounded-sm px-2 py-1 text-[8px] font-technical font-bold text-brand-success-text"
              style={{ left: '20%', top: '40%', width: '130px', height: '32px' }}
            >
              DETECTING: OCR_TEXT
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.8, delay: 0.3 }}
              className="absolute border border-brand-primary bg-brand-primary-light/10 rounded-sm px-2 py-0.5 text-[8px] font-technical font-bold text-brand-primary"
              style={{ left: '55%', top: '55%', width: '110px', height: '24px' }}
            >
              DETECTING: BATCH_ID
            </motion.div>
            {keypoints.map((pt, index) => (
              <motion.div
                key={index}
                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 1 + index * 0.2, repeat: Infinity }}
                className="absolute h-2.5 w-2.5 rounded-full bg-brand-success border border-white"
                style={{ left: pt.x, top: pt.y }}
              />
            ))}
          </div>
        )}

        {/* IDLE */}
        {scanState === 'idle' && (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center gap-3 z-10 text-slate-400 hover:text-slate-200 transition-colors group"
          >
            <div className="p-4 rounded-full bg-slate-800/40 border border-slate-700/60 shadow-md group-hover:border-brand-primary/60 transition-colors">
              <Camera className="h-9 w-9 text-slate-300 animate-pulse" />
            </div>
            <span className="text-xs uppercase font-bold font-technical tracking-widest text-slate-300">
              Tap to Upload Pack Image
            </span>
          </button>
        )}

        {/* SCANNING */}
        {scanState === 'scanning' && (
          <div className="z-10 flex flex-col items-center gap-4 bg-slate-950/70 border border-slate-800 p-4 rounded-default backdrop-blur-xs select-none">
            <div className="relative h-14 w-14 rounded-full border-2 border-brand-primary flex items-center justify-center text-brand-primary font-technical text-xs font-bold bg-[#0b1c30]">
              {progress}%
            </div>
            <div className="text-center">
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-primary font-technical animate-pulse block">
                Sending to ML Model...
              </span>
              <span className="text-[8px] text-slate-400 font-technical block mt-0.5">COMPUTING HOUGH TRANSFORMS</span>
            </div>
          </div>
        )}

        {/* PROCESSING */}
        {scanState === 'processing' && (
          <div className="z-10 flex flex-col items-center gap-4 bg-slate-950/80 border border-slate-800 p-6 rounded-default backdrop-blur-md w-3/4 max-w-xs">
            <div className="relative h-12 w-12 flex items-center justify-center shrink-0">
              <RefreshCw className="h-10 w-10 text-brand-primary animate-spin" />
              <Sparkles className="h-4.5 w-4.5 text-brand-success absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping" />
            </div>
            <div className="text-center space-y-1">
              <span className="text-xs uppercase font-extrabold tracking-widest text-brand-primary font-technical block animate-pulse">
                Analyzing Registry
              </span>
              <span className="text-[9px] text-slate-400 font-technical block leading-relaxed uppercase">
                Cross-checking CDSCO counterfeiting logs
              </span>
            </div>
          </div>
        )}

        {/* SUCCESS — show ML result inline */}
        {scanState === 'success' && mlResult && (
          <div className={`z-10 flex flex-col items-center gap-3 bg-slate-950/90 border ${resultColor} p-5 rounded-default backdrop-blur-md w-[90%] max-w-xs`}>
            <CheckCircle2 className={`h-8 w-8 ${resultColor.split(' ')[0]}`} />
            <div className="text-center">
              <span className={`text-xs uppercase font-extrabold tracking-wider font-technical block ${resultColor.split(' ')[0]}`}>
                {mlResult.status === 'authentic' ? '✓ Authentic Pack' : mlResult.status === 'suspicious' ? '⚠ Suspicious Pack' : '✗ Counterfeit Detected'}
              </span>
              <span className="text-[9px] text-slate-400 font-technical block mt-1">
                Confidence: {mlResult.confidenceScore}%
              </span>
              {mlResult.warnings.length > 0 && (
                <p className="text-[9px] text-slate-300 mt-1 leading-relaxed">
                  {mlResult.warnings[0]}
                </p>
              )}
            </div>
            <button
              onClick={handleConfirm}
              className="text-[10px] uppercase font-bold tracking-wider bg-brand-primary text-white px-4 py-1.5 rounded-full hover:bg-brand-primary/80 transition-colors"
            >
              View Full Report →
            </button>
          </div>
        )}

        {/* ERROR */}
        {scanState === 'error' && (
          <div className="z-10 flex flex-col items-center gap-3 bg-red-950/80 border border-red-700 p-5 rounded-default backdrop-blur-md w-[90%] max-w-xs text-center">
            <ShieldAlert className="h-8 w-8 text-red-400" />
            <span className="text-xs uppercase font-bold text-red-400 font-technical">ML Service Error</span>
            <p className="text-[9px] text-slate-300 leading-relaxed">{errorMsg}</p>
            <button
              onClick={handleReset}
              className="text-[10px] uppercase font-bold tracking-wider bg-slate-700 text-white px-4 py-1.5 rounded-full hover:bg-slate-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}
      </div>

      {/* Upload button below viewport */}
      <div className="w-full max-w-md mt-5">
        <Button
          variant="primary"
          onClick={() => fileInputRef.current?.click()}
          disabled={scanState === 'scanning' || scanState === 'processing'}
          className="w-full flex items-center justify-center gap-2"
          id="upload-pack-image-btn"
        >
          <Upload className="h-4 w-4" />
          {scanState === 'idle' || scanState === 'error' ? 'Upload Medicine Pack Photo' : 'Processing…'}
        </Button>
        {(scanState === 'success' || scanState === 'error') && (
          <button
            onClick={handleReset}
            className="w-full mt-2 text-xs text-brand-text-muted hover:text-brand-text-main transition-colors text-center py-1"
          >
            ↩ Scan another pack
          </button>
        )}
      </div>
    </Card>
  );
};
export default ScannerCamera;
