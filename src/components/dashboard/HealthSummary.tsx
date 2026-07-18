'use client';

import React, { useState, useEffect } from 'react';
import { ShieldCheck, ShieldAlert, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import { MedicineReport } from '../../types';

interface HealthSummaryProps {
  history: MedicineReport[];
}

// Simple CountUp Component using RequestAnimationFrame
const AnimatedCounter: React.FC<{ target: number }> = ({ target }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target === 0) {
      setCount(0);
      return;
    }
    
    let start = 0;
    const duration = 1000; // 1s duration
    const end = target;
    const startTime = performance.now();

    const animateCount = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad formula
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(easeProgress * end);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animateCount);
  }, [target]);

  return <>{count}</>;
};

export const HealthSummary: React.FC<HealthSummaryProps> = ({ history }) => {
  const totalScans = history.length;
  const verifiedCount = history.filter(r => r.status === 'verified').length;
  const suspiciousCount = history.filter(r => r.status === 'suspicious').length;
  const counterfeitCount = history.filter(r => r.status === 'counterfeit').length;

  const stats = [
    {
      label: "Total Verifications",
      value: totalScans,
      icon: ShieldCheck,
      color: "text-brand-primary",
      bgColor: "bg-brand-primary-light",
      hoverColor: "hover:border-brand-primary/45"
    },
    {
      label: "Authentic Meds",
      value: verifiedCount,
      icon: ShieldCheck,
      color: "text-brand-success",
      bgColor: "bg-brand-success-bg",
      hoverColor: "hover:border-brand-success/45"
    },
    {
      label: "Suspicious Packs",
      value: suspiciousCount,
      icon: HelpCircle,
      color: "text-brand-warning",
      bgColor: "bg-brand-warning-bg",
      hoverColor: "hover:border-brand-warning/45"
    },
    {
      label: "Counterfeits Detected",
      value: counterfeitCount,
      icon: ShieldAlert,
      color: "text-brand-error",
      bgColor: "bg-brand-error-bg",
      hoverColor: "hover:border-brand-error/45"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 select-none">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={i}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <Card 
              className={`flex items-center gap-4 border-slate-200/80 shadow-premium transition-all duration-300 cursor-pointer ${stat.hoverColor}`}
              padded={true}
            >
              {/* Icon Container with subtle hover animation */}
              <motion.div 
                whileHover={{ rotate: [0, -10, 10, 0] }}
                className={`p-3 rounded-default ${stat.bgColor} ${stat.color} shrink-0`}
              >
                <Icon className="h-6 w-6" />
              </motion.div>
              
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-text-muted font-technical">
                  {stat.label}
                </span>
                <span className="text-xl md:text-2xl font-extrabold text-brand-text-main font-sans mt-0.5">
                  <AnimatedCounter target={stat.value} />
                </span>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
};

export default HealthSummary;
