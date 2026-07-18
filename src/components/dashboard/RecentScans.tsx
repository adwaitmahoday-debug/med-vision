'use client';

import React from 'react';
import { Link } from '@/i18n/routing';
import { ChevronRight, FileSpreadsheet, Plus } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { MedicineReport } from '../../types';

interface RecentScansProps {
  history: MedicineReport[];
}

export const RecentScans: React.FC<RecentScansProps> = ({ history }) => {
  const latestScans = history.slice(0, 3);

  const formatDate = (isoString: string) => {
    const d = new Date(isoString);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <Card className="flex flex-col border-slate-200/80 shadow-premium" padded={true}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 border-b border-brand-border pb-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-brand-text-main font-sans">
          Recent Scans
        </h3>
        <Link href="/history">
          <Button variant="ghost" size="sm" className="text-xs text-brand-primary p-0 h-auto font-semibold">
            View All Scans
          </Button>
        </Link>
      </div>

      {/* Scans List */}
      {latestScans.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center text-brand-text-muted gap-2.5">
          <FileSpreadsheet className="h-10 w-10 text-slate-300" />
          <span className="text-xs">No verification scans recorded yet.</span>
          <Link href="/scanner">
            <Button variant="primary" size="sm" className="mt-1" icon={<Plus className="h-4 w-4" />}>
              Scan Medicine
            </Button>
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-brand-border">
          {latestScans.map((scan) => (
            <div key={scan.id} className="py-3.5 flex items-center justify-between gap-3 group">
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold text-brand-text-main truncate">
                  {scan.medicineName}
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-brand-text-muted font-technical">
                    {formatDate(scan.scanDate)}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <span className="text-[10px] text-brand-text-muted font-technical">
                    Confidence: {scan.confidenceScore}%
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Badge variant={scan.status}>
                  {scan.status}
                </Badge>
                <Link href={`/scan-result/${scan.id}`}>
                  <button className="p-1 text-slate-400 group-hover:text-brand-primary hover:bg-brand-surface-low rounded-sm transition-all">
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};
export default RecentScans;
