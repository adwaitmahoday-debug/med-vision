'use client';

import React, { useEffect } from 'react';
import { useRouter, Link } from '@/i18n/routing';
import { 
  ScanLine, 
  Bot, 
  AlertTriangle, 
  ShieldCheck, 
  Heart, 
  Sparkles, 
  Clock, 
  Check, 
  Info,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Loader from '@/components/common/Loader';
import HealthSummary from '@/components/dashboard/HealthSummary';
import RecentScans from '@/components/dashboard/RecentScans';
import AlertCard from '@/components/dashboard/AlertCard';

export default function Dashboard() {
  const router = useRouter();
  const { user, history, alerts, isLoading, fetchHistory, fetchAlerts } = useAppStore();

  useEffect(() => {
    // If no session, redirect to landing
    if (!user) {
      router.push('/');
      return;
    }
    
    // Fetch data
    fetchHistory();
    fetchAlerts();
  }, [user, router, fetchHistory, fetchAlerts]);

  if (!user) {
    return <Loader fullscreen label="Redirecting session..." />;
  }

  // Stagger configurations
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  // Simulated activity feed based on scan logs
  const activities = [
    {
      type: "verified",
      message: "Dolo 650 (Paracetamol) Verified",
      time: "2 mins ago",
      icon: ShieldCheck,
      color: "text-brand-success bg-brand-success-bg"
    },
    {
      type: "alert",
      message: "CDSCO Substandard Recall Detected",
      time: "1 hour ago",
      icon: AlertTriangle,
      color: "text-brand-error bg-brand-error-bg"
    },
    {
      type: "assistant",
      message: "AI Safety consultation completed (हिन्दी)",
      time: "3 hours ago",
      icon: Bot,
      color: "text-brand-primary bg-brand-primary-light"
    }
  ];

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6 md:space-y-8 select-none pb-12"
    >
      {/* 1. Welcome Banner */}
      <motion.div 
        variants={itemVariants}
        className="relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 md:p-8 bg-gradient-to-br from-brand-primary-light to-brand-surface-low border border-brand-primary/10 rounded-default shadow-sm"
      >
        {/* Decorative floating sphere */}
        <div className="absolute right-[-20px] top-[-20px] w-36 h-36 rounded-full bg-brand-primary/5 blur-xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
          {/* Animated AI Assistant Profile Visual */}
          <div className="relative shrink-0">
            <div className="h-14 w-14 rounded-full bg-white border border-brand-primary/20 flex items-center justify-center shadow-sm">
              <Bot className="h-7 w-7 text-brand-primary animate-pulse" />
            </div>
            <span className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full bg-brand-success ring-2 ring-white" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-extrabold text-brand-text-main font-sans">
              Welcome back, {user.name}
            </h2>
            <p className="text-xs text-brand-text-muted leading-relaxed max-w-xl">
              {user.isGuest 
                ? "Your secure guest session is active. Verify medicine batches instantly and translate safety warnings." 
                : "Credentialed practitioner profile active. CDSCO recall alerts tracking live."
              }
            </p>
            
            {/* Dynamic Status Beacon */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-brand-border text-[10px] font-bold text-brand-success-text uppercase tracking-wider font-technical">
              <span className="h-2 w-2 rounded-full bg-brand-success animate-ping" />
              AI Safety System Online
            </div>
          </div>
        </div>

        <Link href="/scanner" className="shrink-0 w-full md:w-auto">
          <Button 
            variant="primary" 
            icon={<ScanLine className="h-4.5 w-4.5" />} 
            className="w-full md:w-auto font-semibold px-6 shadow-md hover:shadow-lg active:scale-95"
            id="dash-header-scanner-btn"
          >
            Verify New Medicine
          </Button>
        </Link>
      </motion.div>

      {/* 2. Numerical Health Statistics summary */}
      <motion.div variants={itemVariants}>
        <HealthSummary history={history} />
      </motion.div>

      {/* 3. Main Grid layout split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Columns (Span 2): Gateways + History */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Quick Gateways */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Gate 1: AI Assistant */}
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex"
            >
              <Card className="flex flex-col flex-1 border-slate-200/80 shadow-premium p-6 justify-between hover:border-brand-primary/30 transition-all duration-200" hoverable>
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 bg-brand-primary-light rounded-default text-brand-primary">
                      <Bot className="h-6 w-6" />
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-wider font-technical bg-brand-primary-light text-brand-primary px-2 py-0.5 rounded-sm">
                      AI Active
                    </span>
                  </div>
                  
                  <h3 className="text-sm font-bold text-brand-text-main font-sans mt-2">
                    AI Clinical Triage Assistant
                  </h3>
                  <p className="text-xs text-brand-text-muted leading-relaxed">
                    Consult with our clinical chatbot regarding symptoms and safety of local medicines. Supports voice triage in English, Hindi, and Telugu.
                  </p>
                </div>

                <div className="mt-5 flex justify-between items-center pt-3 border-t border-brand-border/60">
                  <span className="text-[10px] font-technical uppercase font-bold text-brand-success-text flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-success animate-pulse" /> Available Now
                  </span>
                  
                  <Link href="/assistant">
                    <Button variant="outline" size="sm" className="font-semibold text-xs py-1.5 hover:bg-brand-primary hover:text-white" id="dash-gate-assistant-btn">
                      Chat Room <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>

            {/* Gate 2: Drug Composition scanner */}
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex"
            >
              <Card className="flex flex-col flex-1 border-slate-200/80 shadow-premium p-6 justify-between hover:border-brand-success/30 transition-all duration-200" hoverable>
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 bg-brand-success-bg rounded-default text-brand-success">
                      <Heart className="h-6 w-6" />
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-wider font-technical bg-brand-success-bg text-brand-success-text px-2 py-0.5 rounded-sm">
                      Scanner Ready
                    </span>
                  </div>
                  
                  <h3 className="text-sm font-bold text-brand-text-main font-sans mt-2">
                    Verify Drug Composition
                  </h3>
                  <p className="text-xs text-brand-text-muted leading-relaxed">
                    Scan packaging lists to check active drug ingredients and cross-reference safety rules against CDSCO pharmaceutical standards.
                  </p>
                </div>

                <div className="mt-5 flex justify-between items-center pt-3 border-t border-brand-border/60">
                  <span className="text-[10px] font-technical uppercase font-bold text-brand-primary flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-primary animate-pulse" /> CDSCO Databases Linked
                  </span>
                  
                  <Link href="/scanner">
                    <Button variant="outline" size="sm" className="font-semibold text-xs py-1.5 hover:bg-brand-primary hover:text-white" id="dash-gate-scanner-btn">
                      Open Scanner <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>

          </div>

          {/* Scans Widget */}
          <motion.div variants={itemVariants}>
            <RecentScans history={history} />
          </motion.div>

        </div>

        {/* Right Column: Recalls Alert Panel + Activity Timeline */}
        <div className="space-y-6">
          
          {/* CDSCO alerts feed */}
          <motion.div variants={itemVariants}>
            <AlertCard alerts={alerts} />
          </motion.div>

          {/* Timeline Feed: Recent Activity */}
          <motion.div variants={itemVariants}>
            <Card className="flex flex-col border-slate-200/80 shadow-premium" padded={true}>
              <div className="flex items-center justify-between mb-4 border-b border-brand-border pb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-text-main font-sans flex items-center gap-2">
                  <Clock className="h-4 w-4 text-slate-400" />
                  Recent Activity
                </h3>
              </div>

              {/* Timeline layout */}
              <div className="relative pl-4 border-l border-brand-border/80 space-y-5 py-2">
                {activities.map((act, index) => {
                  const ActIcon = act.icon;
                  return (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.15 }}
                      className="relative"
                    >
                      {/* Timeline dot */}
                      <span className={`absolute -left-[25px] top-1 h-4 w-4 rounded-full border-2 border-white flex items-center justify-center shrink-0 ${act.color} text-white shadow-sm`}>
                        <ActIcon className="h-2 w-2 stroke-[3px]" />
                      </span>
                      
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-brand-text-main leading-tight">
                          {act.message}
                        </span>
                        <span className="text-[10px] text-brand-text-muted mt-1 font-technical">
                          {act.time}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </Card>
          </motion.div>

        </div>

      </div>
    </motion.div>
  );
}
