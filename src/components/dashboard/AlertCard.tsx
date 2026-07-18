'use client';

import React, { useState } from 'react';
import { Link } from '@/i18n/routing';
import { AlertCircle, ChevronDown, ChevronUp, Info, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { HealthAlert } from '../../types';

interface AlertCardProps {
  alerts: HealthAlert[];
}

export const AlertCard: React.FC<AlertCardProps> = ({ alerts }) => {
  const activeAlerts = alerts.slice(0, 3);
  
  // Track which alert indices are expanded
  const [expandedIndex, setExpandedIndex] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedIndex(expandedIndex === id ? null : id);
  };

  return (
    <Card className="flex flex-col border-slate-200/80 shadow-premium" padded={true}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 border-b border-brand-border pb-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-brand-text-main font-sans">
          Critical CDSCO Recalls
        </h3>
        <Link href="/alerts">
          <Button variant="ghost" size="sm" className="text-xs text-brand-primary p-0 h-auto font-semibold">
            View All Alerts
          </Button>
        </Link>
      </div>

      {/* Alerts Feed */}
      {activeAlerts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center text-brand-text-muted gap-2.5">
          <Info className="h-10 w-10 text-slate-300" />
          <span className="text-xs">No active medicine alerts reported.</span>
        </div>
      ) : (
        <div className="space-y-3">
          {activeAlerts.map((alert) => {
            const isExpanded = expandedIndex === alert.id;
            const isHighSeverity = alert.severity === 'high';

            return (
              <motion.div
                key={alert.id}
                layout="position"
                className={`
                  border rounded-default transition-all duration-200 overflow-hidden cursor-pointer
                  ${isHighSeverity 
                    ? 'bg-red-50/20 border-red-200/70 hover:border-red-300' 
                    : 'bg-amber-50/20 border-amber-200/70 hover:border-amber-300'
                  }
                `}
                onClick={() => toggleExpand(alert.id)}
              >
                {/* Header view */}
                <div className="p-3.5 flex items-start gap-3 justify-between">
                  
                  {/* Warning Symbol and Pulsing dot */}
                  <div className="relative shrink-0 mt-0.5">
                    <AlertCircle className={`h-5 w-5 ${isHighSeverity ? 'text-brand-error' : 'text-brand-warning'}`} />
                    <span className={`absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full ${isHighSeverity ? 'bg-brand-error' : 'bg-brand-warning'} animate-ping`} />
                  </div>

                  {/* Medicine Name and summary */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-xs font-bold text-brand-text-main truncate pr-2">
                        {alert.medicineName}
                      </span>
                      <span className="shrink-0">
                        <Badge variant={isHighSeverity ? 'counterfeit' : 'suspicious'}>
                          {alert.severity} Recall
                        </Badge>
                      </span>
                    </div>
                    
                    <p className="text-[11px] text-brand-text-muted mt-1 leading-relaxed line-clamp-1">
                      Batch: {alert.batchNumber} • {alert.manufacturer}
                    </p>
                  </div>

                  {/* Expand indicators */}
                  <div className="text-slate-400 p-0.5 shrink-0 self-center">
                    {isExpanded ? <ChevronUp className="h-4.5 w-4.5" /> : <ChevronDown className="h-4.5 w-4.5" />}
                  </div>
                </div>

                {/* Collapsible Details */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-t border-dashed border-slate-200/80 bg-white/70 p-3.5 space-y-2 text-xs"
                    >
                      <div className="space-y-1">
                        <span className="text-[9px] font-technical uppercase font-bold text-brand-text-muted">Detailed Alert logs</span>
                        <p className="text-brand-text-main leading-relaxed">{alert.details}</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-brand-border/60 text-[10px] font-technical text-brand-text-muted uppercase">
                        <div>
                          <span>Manufacturer:</span>
                          <span className="block font-bold text-brand-text-main mt-0.5 truncate">{alert.manufacturer}</span>
                        </div>
                        <div>
                          <span>Report Date:</span>
                          <span className="block font-bold text-brand-text-main mt-0.5">
                            {new Date(alert.publishDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                          </span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <span className="text-[9px] font-technical uppercase font-bold text-brand-error-text bg-brand-error-bg/30 px-2 py-0.5 rounded-sm">
                          Warning: Do not consume
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>
      )}
    </Card>
  );
};
export default AlertCard;
