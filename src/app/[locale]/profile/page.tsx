'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  User as UserIcon, 
  Bell, 
  Settings, 
  Languages, 
  LogOut, 
  ShieldCheck, 
  Lock, 
  EyeOff, 
  Activity, 
  Trash2, 
  Edit3,
  Calendar,
  Check
} from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Loader from '@/components/common/Loader';

export default function ProfilePage() {
  const router = useRouter();
  const { user, settings, updateSettings, logout, setUserLanguage } = useAppStore();
  
  // Custom local state for notifications to feel rich & responsive
  const [safetyNotifications, setSafetyNotifications] = useState(true);
  const [aiReminders, setAiReminders] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  const handleLanguageSelect = (langCode: string) => {
    setUserLanguage(langCode);
  };

  const handleToggleCDSCO = () => {
    updateSettings({ notificationsEnabled: !settings.notificationsEnabled });
  };

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  if (!user) {
    return <Loader fullscreen label="Ending session logs..." />;
  }

  // Animation constants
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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  const languages = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  ];

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="max-w-4xl mx-auto space-y-6 md:space-y-8 select-none pb-12"
    >
      {/* 1. Profile Header Card */}
      <motion.div variants={itemVariants}>
        <Card className="relative overflow-hidden border-slate-200/80 shadow-premium p-6 md:p-8 hover:shadow-premium-hover hover:border-slate-300 transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-brand-primary/5 blur-xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
            
            {/* Identity Column */}
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              {/* Animated Avatar */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="relative shrink-0"
              >
                <div className="h-20 w-20 rounded-full bg-brand-primary-container text-white text-2xl font-black flex items-center justify-center uppercase shadow-md relative">
                  {user.name.slice(0, 2)}
                </div>
                <motion.span 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full bg-brand-success ring-2 ring-white" 
                />
              </motion.div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h3 className="text-xl font-bold text-brand-text-main font-sans">
                    {user.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-success-bg text-brand-success-text text-[10px] font-bold uppercase tracking-wider font-technical">
                    <ShieldCheck className="h-3 w-3" /> VERIFIED
                  </span>
                </div>
                
                <p className="text-xs text-brand-text-muted font-technical uppercase tracking-wider">
                  {user.isGuest ? 'Temporary Citizen Access' : user.email}
                </p>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-brand-text-muted mt-2 pt-2 border-t border-brand-border/60">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    Member since July 2026
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-300 hidden sm:inline" />
                  <span>Access Level: <strong className="text-brand-primary">Basic (Guest)</strong></span>
                </div>
              </div>
            </div>

            {/* Profile Completion Indicator */}
            <div className="w-full md:w-auto shrink-0 flex flex-col items-center md:items-end gap-2 bg-brand-surface-low border border-brand-border/80 rounded-default p-4 sm:p-5">
              <span className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider font-technical">
                Health Profile Setup
              </span>
              <div className="flex items-center gap-3">
                {/* Horizontal Progress Bar */}
                <div className="w-28 bg-slate-200 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '65%' }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="bg-brand-primary h-full"
                  />
                </div>
                <span className="text-sm font-extrabold text-brand-text-main font-technical">65%</span>
              </div>
              <span className="text-[9px] text-brand-text-muted italic">Complete setup to unlock alerts</span>
            </div>

          </div>
        </Card>
      </motion.div>

      {/* Grid: Preferences & Safety details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        
        {/* Left Side: System settings */}
        <div className="space-y-6">
          {/* Notifications config */}
          <motion.div variants={itemVariants}>
            <Card className="border-slate-200/80 shadow-premium p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-text-main border-b border-brand-border pb-3 mb-5 flex items-center gap-2 font-sans">
                <Bell className="h-4.5 w-4.5 text-slate-400" />
                Notification Channels
              </h3>

              <div className="space-y-5">
                {/* Toggle 1: CDSCO Recall push */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-brand-text-main font-sans">
                      CDSCO Real-Time Recalls
                    </span>
                    <span className="text-xs text-brand-text-muted leading-relaxed">
                      Alerts if scanned batches get flagged by CDSCO.
                    </span>
                  </div>
                  <button
                    onClick={handleToggleCDSCO}
                    className={`
                      w-11 h-6 rounded-full transition-all duration-200 relative shrink-0 cursor-pointer
                      ${settings.notificationsEnabled ? 'bg-brand-primary animate-pulse-subtle' : 'bg-slate-200'}
                    `}
                    id="toggle-cdsco-push"
                  >
                    <motion.span 
                      layout
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className={`
                        absolute top-1 left-1 bg-white h-4 w-4 rounded-full shadow-sm
                        ${settings.notificationsEnabled ? 'translate-x-5' : 'translate-x-0'}
                      `} 
                    />
                  </button>
                </div>

                {/* Toggle 2: Medicine safety notification */}
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-brand-border/40">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-brand-text-main font-sans">
                      Medicine Safety Warnings
                    </span>
                    <span className="text-xs text-brand-text-muted leading-relaxed">
                      Receive general warnings about drug compositions.
                    </span>
                  </div>
                  <button
                    onClick={() => setSafetyNotifications(!safetyNotifications)}
                    className={`
                      w-11 h-6 rounded-full transition-all duration-200 relative shrink-0 cursor-pointer
                      ${safetyNotifications ? 'bg-brand-primary' : 'bg-slate-200'}
                    `}
                    id="toggle-safety-push"
                  >
                    <motion.span 
                      layout
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className={`
                        absolute top-1 left-1 bg-white h-4 w-4 rounded-full shadow-sm
                        ${safetyNotifications ? 'translate-x-5' : 'translate-x-0'}
                      `} 
                    />
                  </button>
                </div>

                {/* Toggle 3: AI Clinical updates notifications */}
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-brand-border/40">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-brand-text-main font-sans">
                      AI Health Consultation Reminders
                    </span>
                    <span className="text-xs text-brand-text-muted leading-relaxed">
                      Periodic follow-up queries on symptom developments.
                    </span>
                  </div>
                  <button
                    onClick={() => setAiReminders(!aiReminders)}
                    className={`
                      w-11 h-6 rounded-full transition-all duration-200 relative shrink-0 cursor-pointer
                      ${aiReminders ? 'bg-brand-primary' : 'bg-slate-200'}
                    `}
                    id="toggle-ai-reminders"
                  >
                    <motion.span 
                      layout
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className={`
                        absolute top-1 left-1 bg-white h-4 w-4 rounded-full shadow-sm
                        ${aiReminders ? 'translate-x-5' : 'translate-x-0'}
                      `} 
                    />
                  </button>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Languages config */}
          <motion.div variants={itemVariants}>
            <Card className="border-slate-200/80 shadow-premium p-6">
              <div className="flex items-center justify-between mb-4 border-b border-brand-border pb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-text-main flex items-center gap-2 font-sans">
                  <Languages className="h-4.5 w-4.5 text-slate-400" />
                  Language Preference
                </h3>
                <span className="text-[10px] font-technical uppercase tracking-wider font-bold text-brand-primary bg-brand-primary-light px-2 py-0.5 rounded-sm">
                  3 ACTIVE
                </span>
              </div>
              <p className="text-xs text-brand-text-muted leading-relaxed mb-4">
                Select your default language. Scanning guides and our AI Assistant automatically translate responses.
              </p>

              {/* Languages Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {languages.map((lang) => {
                  const isSelected = settings.language === lang.code;
                  return (
                    <motion.button
                      key={lang.code}
                      onClick={() => handleLanguageSelect(lang.code)}
                      whileHover={{ y: -2 }}
                      className={`
                        p-3 rounded-default border text-left flex flex-col justify-between h-20 transition-all cursor-pointer
                        ${isSelected 
                          ? 'border-brand-primary bg-brand-primary-light/35' 
                          : 'border-brand-border bg-white hover:border-slate-300'
                        }
                      `}
                    >
                      <div className="flex justify-between items-center w-full">
                        <span className="text-xs font-bold text-brand-text-main">{lang.name}</span>
                        {isSelected && <Check className="h-3.5 w-3.5 text-brand-primary stroke-[2.5px]" />}
                      </div>
                      <span className="text-base font-extrabold text-brand-text-muted mt-1">{lang.native}</span>
                    </motion.button>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Right Side: Trust, Privacy, Account Actions */}
        <div className="space-y-6">
          {/* Privacy & Security */}
          <motion.div variants={itemVariants}>
            <Card className="border-slate-200/80 shadow-premium p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-text-main border-b border-brand-border pb-3 mb-4 flex items-center gap-2 font-sans">
                <Lock className="h-4.5 w-4.5 text-slate-400" />
                Data Privacy Sandbox
              </h3>

              <div className="space-y-4">
                {[
                  {
                    icon: EyeOff,
                    title: "Completely Sandboxed Scans",
                    desc: "Scan images, batch numbers, and health queries are kept secure. No data is stored publicly."
                  },
                  {
                    icon: Lock,
                    title: "Encrypted Communication",
                    desc: "CDSCO checks and symptom descriptions are encrypted end-to-end to prevent external access."
                  },
                  {
                    icon: Activity,
                    title: "Localized AI Engine",
                    desc: "Voice commands and responses are translated directly inside sandbox frameworks."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="p-2 rounded-default bg-brand-surface-low text-brand-primary shrink-0 h-fit">
                      <item.icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-brand-text-main">{item.title}</span>
                      <span className="text-[11px] text-brand-text-muted mt-1 leading-relaxed">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Account Actions */}
          <motion.div variants={itemVariants}>
            <Card className="border-slate-200/80 shadow-premium p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-text-main border-b border-brand-border pb-3 mb-5 flex items-center gap-2 font-sans">
                <Settings className="h-4.5 w-4.5 text-slate-400" />
                Account Management
              </h3>

              <div className="flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    variant="outline" 
                    size="md" 
                    icon={<Edit3 className="h-4 w-4" />}
                    className="w-full font-semibold border-brand-border"
                  >
                    Edit Profile
                  </Button>
                  
                  <Button 
                    variant="danger" 
                    size="md" 
                    onClick={handleLogout}
                    icon={<LogOut className="h-4 w-4" />}
                    className="w-full font-semibold"
                  >
                    Sign Out
                  </Button>
                </div>

                <div className="border-t border-brand-border/40 pt-4 mt-1">
                  {!showDeleteConfirm ? (
                    <button
                      onClick={() => setShowDeleteConfirm(true)}
                      className="text-xs font-semibold text-brand-error-text bg-brand-error-bg/30 px-4 py-3 rounded-sm flex items-center gap-2 justify-center w-full active:scale-[0.98] hover:bg-brand-error-bg/60 transition-all border border-brand-error/15"
                      id="btn-delete-profile-trigger"
                    >
                      <Trash2 className="h-4.5 w-4.5 shrink-0" />
                      Delete Account (Remove Session Logs)
                    </button>
                  ) : (
                    <div className="bg-brand-error-bg/40 border border-brand-error/20 rounded-default p-4 text-center">
                      <h4 className="text-xs font-bold text-brand-error-text uppercase tracking-wider font-technical">Confirm Account Deletion</h4>
                      <p className="text-[11px] text-brand-text-muted mt-2 leading-relaxed">
                        This action will immediately destroy all guest logs, scan history reports, and preferences saved locally. This cannot be undone.
                      </p>
                      <div className="flex gap-2.5 justify-center mt-4">
                        <button
                          onClick={() => setShowDeleteConfirm(false)}
                          className="px-3.5 py-2 text-xs font-semibold rounded-sm bg-white border border-brand-border text-brand-text-main cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleLogout}
                          className="px-3.5 py-2 text-xs font-semibold rounded-sm bg-brand-error text-white cursor-pointer active:scale-95 transition-all"
                        >
                          Confirm Delete
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}
