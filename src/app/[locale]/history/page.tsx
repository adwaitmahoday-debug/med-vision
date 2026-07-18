'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ShieldCheck, ShieldAlert, AlertTriangle, Eye } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import Card from '@/components/common/Card';
import Badge from '@/components/common/Badge';
import Loader from '@/components/common/Loader';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

export default function HistoryPage() {
  const router = useRouter();
  const { user, history, fetchHistory, isLoading } = useAppStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'verified' | 'suspicious' | 'counterfeit'>('all');

  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }
    fetchHistory();
  }, [user, router, fetchHistory]);

  const filteredHistory = history.filter((scan) => {
    const matchesSearch = scan.medicineName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          scan.manufacturer.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' ? true : scan.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const formatDate = (isoString: string) => {
    const d = new Date(isoString);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  if (!user) {
    return <Loader fullscreen label="Validating credentials..." />;
  }

  return (
    <div className="space-y-6 select-none">
      {/* Search & Filter tools */}
      <Card className="flex flex-col md:flex-row gap-4 border-slate-200/80 shadow-premium" padded={true}>
        <div className="flex-1">
          <Input
            placeholder="Search medicine name or manufacturer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filter select tags */}
        <div className="flex gap-2 self-end">
          {(['all', 'verified', 'suspicious', 'counterfeit'] as const).map((filter) => (
            <Button
              key={filter}
              variant={statusFilter === filter ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(filter)}
              className="text-xs font-semibold capitalize font-technical"
            >
              {filter}
            </Button>
          ))}
        </div>
      </Card>

      {/* Scans database table */}
      <Card className="border-slate-200/80 shadow-premium overflow-hidden" padded={false}>
        {isLoading && history.length === 0 ? (
          <div className="w-full divide-y divide-brand-border/60 animate-pulse">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="px-6 py-5 flex items-center justify-between gap-4">
                <div className="flex flex-col gap-2 w-1/3">
                  <div className="h-4 bg-slate-200/80 rounded-sm w-3/4" />
                  <div className="h-3 bg-slate-100/80 rounded-sm w-1/2" />
                </div>
                <div className="h-5 bg-slate-200/80 rounded-full w-20" />
                <div className="h-3 bg-slate-200/80 rounded-sm w-24" />
                <div className="h-4 bg-slate-200/80 rounded-sm w-12" />
                <div className="h-8 bg-slate-200/80 rounded-sm w-16" />
              </div>
            ))}
          </div>
        ) : filteredHistory.length === 0 ? (
          <div className="text-center py-16 text-brand-text-muted gap-2.5">
            <span className="text-xs font-semibold block text-brand-text-main">
              No matching records found
            </span>
            <span className="text-[11px] max-w-sm mx-auto block mt-1 leading-relaxed">
              Verify your search terms or verify another package from the scanner page.
            </span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-surface-low border-b border-brand-border">
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-brand-text-muted font-technical">
                    Medicine
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-brand-text-muted font-technical">
                    Status
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-brand-text-muted font-technical">
                    Date & Time
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-brand-text-muted font-technical">
                    Confidence
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-brand-text-muted font-technical print:hidden">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border text-sm text-brand-text-main font-sans">
                {filteredHistory.map((scan) => (
                  <tr key={scan.id} className="hover:bg-slate-50/50 transition-all">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-brand-text-main">{scan.medicineName}</span>
                        <span className="text-xs text-brand-text-muted mt-0.5">{scan.manufacturer}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={scan.status}>
                        {scan.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 font-technical text-xs text-brand-text-muted">
                      {formatDate(scan.scanDate)}
                    </td>
                    <td className="px-6 py-4 font-technical text-xs font-semibold">
                      {scan.confidenceScore}%
                    </td>
                    <td className="px-6 py-4 print:hidden">
                      <Button
                        variant="outline"
                        size="sm"
                        icon={<Eye className="h-4 w-4" />}
                        onClick={() => router.push(`/scan-result/${scan.id}`)}
                        className="text-xs py-1.5"
                      >
                        Report
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
