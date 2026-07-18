'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  ShieldCheck, 
  ShieldAlert, 
  FileWarning, 
  Download, 
  Flag, 
  ArrowLeft
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { medicineService } from '@/services/medicine.service';
import { MedicineReport } from '@/types';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Badge from '@/components/common/Badge';
import Loader from '@/components/common/Loader';
import Modal from '@/components/common/Modal';
import Input from '@/components/common/Input';

export default function ScanResultPage() {
  const params = useParams();
  const router = useRouter();
  const { user, reportCounterfeit } = useAppStore();
  const id = params.id as string;

  const [report, setReport] = useState<MedicineReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);

  // Form states for reporting
  const [pharmacyName, setPharmacyName] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }

    const fetchReport = async () => {
      setLoading(true);
      const res = await medicineService.getReportById(id);
      setReport(res);
      setLoading(false);
    };

    if (id) fetchReport();
  }, [id, user, router]);

  const handlePrint = () => {
    window.print();
  };

  const handleFileReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!report) return;

    setIsSubmittingReport(true);
    await reportCounterfeit(report.id, { description, pharmacyName, location });
    setIsSubmittingReport(false);
    setIsReportModalOpen(false);
    
    // Refresh report state
    const updated = await medicineService.getReportById(id);
    setReport(updated);
  };

  if (!user || loading) {
    return <Loader fullscreen label="Fetching verification logs..." />;
  }

  if (!report) {
    return (
      <div className="text-center py-12 select-none">
        <ShieldAlert className="h-12 w-12 text-brand-error mx-auto mb-4" />
        <h2 className="text-xl font-bold text-brand-text-main">Report Not Found</h2>
        <Button variant="outline" className="mt-4" onClick={() => router.push('/dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  const statusStyles = {
    verified: {
      bg: 'bg-brand-success-bg/35 border-brand-success/20',
      text: 'text-brand-success-text',
      icon: ShieldCheck,
      banner: 'bg-brand-success text-white',
      msg: 'This medicine batch is fully verified. Active ingredients and packaging matches official CDSCO registry standards.'
    },
    suspicious: {
      bg: 'bg-brand-warning-bg/35 border-brand-warning/20',
      text: 'text-brand-warning-text',
      icon: FileWarning,
      banner: 'bg-brand-warning text-white',
      msg: 'Caution: Packaging typography irregularities detected. Manual verification is recommended before consumption.'
    },
    counterfeit: {
      bg: 'bg-brand-error-bg/35 border-brand-error/20',
      text: 'text-brand-error-text',
      icon: ShieldAlert,
      banner: 'bg-brand-error text-white',
      msg: 'DANGER: Falsified medicine detected. Active ingredients mismatch and unregistered manufacturer details. Hand over to authorities.'
    }
  };

  const currentTheme = statusStyles[report.status];
  const IconHeader = currentTheme.icon;

  return (
    <div className="max-w-4xl mx-auto space-y-6 print:p-0 print:max-w-full print:bg-white select-none">
      {/* Back button (hidden on print) */}
      <button 
        onClick={() => router.push('/dashboard')}
        className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-text-muted hover:text-brand-text-main transition-all mb-4 print:hidden"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </button>

      {/* Header Status Block */}
      <Card className={`border ${currentTheme.bg}`} padded={false}>
        <div className={`p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-brand-border/10 rounded-t-md ${currentTheme.banner}`}>
          <div className="flex items-center gap-4">
            <IconHeader className="h-10 w-10 shrink-0" />
            <div>
              <h2 className="text-xl md:text-2xl font-extrabold uppercase tracking-wide font-sans leading-none">
                {report.status} MEDICINE
              </h2>
              <span className="text-xs opacity-90 font-semibold font-technical block mt-1">
                Authenticity Confidence: {report.confidenceScore}%
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 print:hidden">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white hover:bg-white/10"
              icon={<Download className="h-4.5 w-4.5" />}
              onClick={handlePrint}
            >
              Print Report
            </Button>
            {report.status !== 'verified' && (
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/10 border border-white/20"
                icon={<Flag className="h-4.5 w-4.5" />}
                onClick={() => setIsReportModalOpen(true)}
                disabled={report.reported}
              >
                {report.reported ? 'Counterfeit Filed' : 'Report Fake'}
              </Button>
            )}
          </div>
        </div>

        {/* Message body */}
        <div className="p-6 text-sm leading-relaxed text-brand-text-main font-sans">
          {currentTheme.msg}
        </div>
      </Card>

      {/* Detailed Grid: Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Verification Summary Card */}
        <Card className="md:col-span-2 border-slate-200/80 shadow-premium" padded={true}>
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-text-main border-b border-brand-border pb-3 mb-4">
            Product Profile
          </h3>
          <div className="grid grid-cols-2 gap-y-4 gap-x-6">
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-text-muted font-technical block">
                Medicine Name
              </span>
              <span className="text-sm font-bold text-brand-text-main font-sans mt-0.5 block">
                {report.medicineName}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-text-muted font-technical block">
                Manufacturer
              </span>
              <span className="text-sm font-semibold text-brand-text-main font-sans mt-0.5 block">
                {report.manufacturer}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-text-muted font-technical block">
                Batch Number
              </span>
              <span className="text-sm font-semibold text-brand-text-main font-sans mt-0.5 block">
                {report.batchNumber}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-text-muted font-technical block">
                Expiry Date
              </span>
              <span className="text-sm font-semibold text-brand-text-main font-sans mt-0.5 block">
                {report.expiryDate}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-text-muted font-technical block">
                Barcode Number
              </span>
              <span className="text-sm font-semibold text-brand-text-main font-sans mt-0.5 block">
                {report.barcode}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-text-muted font-technical block">
                Packaging Match
              </span>
              <span className="mt-1 block">
                <Badge variant={report.packagingMatch ? 'verified' : 'counterfeit'}>
                  {report.packagingMatch ? 'MATCH' : 'MISMATCH'}
                </Badge>
              </span>
            </div>
          </div>
        </Card>

        {/* Chemical/Ingredients profile */}
        <Card className="border-slate-200/80 shadow-premium" padded={true}>
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-text-main border-b border-brand-border pb-3 mb-4">
            Clinical Components
          </h3>
          <div className="space-y-4">
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-text-muted font-technical block">
                Active Compounds
              </span>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {report.activeIngredients.map((ing, i) => (
                  <Badge key={i} variant="info">
                    {ing}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-brand-text-muted font-technical block">
                Storage Instructions
              </span>
              <p className="text-xs text-brand-text-muted mt-1 leading-relaxed">
                {report.storageInstructions}
              </p>
            </div>

            {report.dosageInstructions && (
              <div>
                <span className="text-[10px] uppercase font-bold text-brand-text-muted font-technical block">
                  AI Dosage Guidelines
                </span>
                <p className="text-xs text-brand-text-muted mt-1.5 leading-relaxed whitespace-pre-line bg-brand-primary-light/30 border border-brand-primary/10 rounded-sm p-3 font-sans">
                  {report.dosageInstructions}
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Warnings & Safety Details */}
      <Card className="border-slate-200/80 shadow-premium" padded={true}>
        <h3 className="text-sm font-bold uppercase tracking-wider text-brand-text-main border-b border-brand-border pb-3 mb-4">
          Safety Warnings & Warnings Log
        </h3>
        <ul className="space-y-2.5">
          {report.warnings.map((warn, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-brand-text-muted leading-relaxed">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-error shrink-0 mt-1.5" />
              <span>{warn}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Counterfeit Submission Modal Form */}
      <Modal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        title="Filing Counterfeit Medicine Complaint"
        footerActions={
          <>
            <Button variant="outline" size="sm" onClick={() => setIsReportModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              variant="danger" 
              size="sm" 
              onClick={handleFileReport}
              isLoading={isSubmittingReport}
            >
              Submit Complaint
            </Button>
          </>
        }
      >
        <form onSubmit={handleFileReport} className="space-y-4">
          <p className="text-xs text-brand-text-muted leading-relaxed mb-4">
            Provide details of where you obtained this falsified batch. Complaints will contribute to the local regulatory databases.
          </p>

          <Input
            label="Pharmacy Name"
            type="text"
            placeholder="Apollo Pharmacy, Sector 12"
            value={pharmacyName}
            onChange={(e) => setPharmacyName(e.target.value)}
            required
          />

          <Input
            label="Purchase Location / City"
            type="text"
            placeholder="New Delhi, India"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-brand-text-muted font-technical">
              Purchase Invoice / Box Photo Notes
            </label>
            <textarea
              placeholder="Faint lettering on the back and batch serial number did not appear on receipts."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-brand-border focus:ring-brand-primary/10 focus:border-brand-primary rounded-sm text-brand-text-main focus:outline-none focus:ring-4 placeholder-slate-400 min-h-[80px]"
              required
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
