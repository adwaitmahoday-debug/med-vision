'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, Calendar, ShieldAlert } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import Card from '@/components/common/Card';
import Badge from '@/components/common/Badge';
import Loader from '@/components/common/Loader';
import { motion, Variants } from 'framer-motion';

export default function AlertsPage() {
  const router = useRouter();
  const { user, alerts, fetchAlerts, isLoading } = useAppStore();

  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }
    fetchAlerts();
  }, [user, router, fetchAlerts]);

  const formatDate = (isoString: string) => {
    const d = new Date(isoString);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  if (!user) {
    return <Loader fullscreen label="Loading system portals..." />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 select-none">
      {/* Intro warning alert */}
      <Card className="flex items-start gap-4 border-red-100 bg-red-50/20" padded={true}>
        <ShieldAlert className="h-6 w-6 text-brand-error shrink-0 mt-0.5" />
        <div>
          <h3 className="text-sm font-bold text-brand-text-main font-sans">
            CDSCO Safety Recalls & Alerts
          </h3>
          <p className="text-xs text-brand-text-muted mt-1 leading-relaxed">
            MedLens integrates the Central Drugs Standard Control Organisation (CDSCO) safety reports. Substandard quality pharmaceutical batches or falsified carton packages flagged during regulatory audits appear below.
          </p>
        </div>
      </Card>

      {/* Recalls Feed */}
      {isLoading && alerts.length === 0 ? (
        <div className="space-y-4 animate-pulse">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="border border-slate-200/60" padded={true}>
              <div className="flex items-center justify-between pb-3 border-b border-brand-border/60 mb-3 gap-4">
                <div className="h-4 bg-slate-200 rounded-sm w-1/3" />
                <div className="h-5 bg-slate-200 rounded-full w-20" />
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-slate-150 rounded-sm w-full" />
                <div className="h-3 bg-slate-150 rounded-sm w-5/6" />
                <div className="h-10 bg-slate-100 rounded-sm w-full mt-3" />
              </div>
            </Card>
          ))}
        </div>
      ) : alerts.length === 0 ? (
        <div className="text-center py-16 text-brand-text-muted font-sans">
          No current active drug recalls reported.
        </div>
      ) : (
        <motion.div 
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          } as Variants}
          className="grid grid-cols-1 gap-4"
        >
          {alerts.map((alert) => (
            <motion.div
              key={alert.id}
              variants={{
                hidden: { opacity: 0, y: 15 },
                show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
              } as Variants}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <Card 
                className={`
                  border hover:shadow-premium cursor-pointer transition-all duration-300
                  ${alert.severity === 'high' ? 'border-red-200/60 shadow-[0_2px_10px_rgba(239,68,68,0.02)] hover:border-red-300' : 'border-amber-200/60 hover:border-amber-300'}
                `}
                padded={true}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-brand-border pb-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <AlertCircle className={`h-5 w-5 shrink-0 ${alert.severity === 'high' ? 'text-brand-error' : 'text-brand-warning'}`} />
                    <h4 className="text-sm font-bold text-brand-text-main font-sans">
                      {alert.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant={alert.severity === 'high' ? 'counterfeit' : 'suspicious'}>
                      {alert.severity} priority
                    </Badge>
                    <span className="text-[10px] font-semibold text-brand-text-muted font-technical flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(alert.publishDate)}
                    </span>
                  </div>
                </div>

                <div className="space-y-3.5 text-xs text-brand-text-main font-sans leading-relaxed">
                  <p>{alert.details}</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 bg-brand-surface-low border border-brand-border p-3 rounded-sm font-technical text-brand-text-muted">
                    <div>
                      <span className="font-bold text-brand-text-main">Target Drug:</span> {alert.medicineName}
                    </div>
                    <div>
                      <span className="font-bold text-brand-text-main">Batch:</span> {alert.batchNumber}
                    </div>
                    <div>
                      <span className="font-bold text-brand-text-main">Manufacturer:</span> {alert.manufacturer}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
