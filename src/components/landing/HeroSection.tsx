'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { 
  ScanLine, 
  Bot, 
  ShieldCheck, 
  AlertTriangle, 
  Play, 
  Globe, 
  ArrowRight,
  Shield,
  Activity,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import Button from '../common/Button';
import Badge from '../common/Badge';

export const HeroSection: React.FC = () => {
  const router = useRouter();
  const { loginGuest, isLoading } = useAppStore();

  const handleStartVerifying = async () => {
    try {
      await loginGuest();
      router.push('/dashboard');
    } catch (e) {
      console.error("Guest login failed", e);
    }
  };

  return (
    <section className="relative pt-32 pb-24 overflow-hidden bg-brand-bg flex items-center min-h-[90vh]">
      {/* Background Decorative Mesh Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-brand-primary-light/40 blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full z-10">
        
        {/* Left Side Content Column */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary-light border border-brand-primary/10 text-brand-primary text-xs font-semibold uppercase tracking-wider mb-6 font-technical"
          >
            <span className="flex h-2 w-2 rounded-full bg-brand-primary animate-pulse" />
            ✦ Next-Gen Healthcare AI
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-text-main leading-tight font-sans"
          >
            Verify Medicines.<br />
            Understand Health.<br />
            <span className="bg-gradient-to-r from-brand-primary to-brand-primary-container bg-clip-text text-transparent">
              Powered by AI.
            </span>
          </motion.h1>

          {/* Supporting Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-brand-text-muted mt-6 max-w-xl font-sans leading-relaxed"
          >
            MedLens helps patients verify medicine authenticity and receive AI-powered health guidance in English, Hindi, and Telugu.
          </motion.p>

          {/* Call to Actions Panel */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-8 w-full sm:w-auto"
          >
            <Button
              onClick={handleStartVerifying}
              isLoading={isLoading}
              variant="primary"
              size="lg"
              icon={<ArrowRight className="h-5 w-5" />}
              className="w-full sm:w-auto font-semibold px-8 py-4 text-base rounded-md"
              id="hero-primary-cta"
            >
              Start Verifying
            </Button>

            <a href="#how-it-works" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                icon={<Play className="h-4.5 w-4.5 fill-current" />}
                className="w-full sm:w-auto font-semibold border-brand-border bg-white"
              >
                Watch Demo
              </Button>
            </a>
          </motion.div>

          {/* Trust Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-brand-border/60 w-full"
          >
            {[
              { icon: ShieldCheck, title: "CDSCO Database", desc: "Aligned Registry" },
              { icon: Globe, title: "22+ Indian Langs", desc: "Voice & Text Triage" },
              { icon: Activity, title: "OCR & Packaging", desc: "Batch Alignment Check" },
              { icon: Shield, title: "Privacy First", desc: "Encrypted & Secured" }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-brand-primary">
                  <item.icon className="h-4.5 w-4.5 stroke-[2.5px]" />
                  <span className="text-xs font-bold text-brand-text-main font-sans">{item.title}</span>
                </div>
                <span className="text-[10px] text-brand-text-muted font-technical font-semibold leading-none">{item.desc}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Side Visual Column (Mock Interactive Interface) */}
        <div className="lg:col-span-6 relative flex justify-center items-center h-[520px] md:h-[580px]">
          
          {/* Subtle glow layer behind mockup */}
          <div className="absolute inset-0 bg-radial from-brand-primary/10 to-transparent blur-3xl rounded-full scale-75 -z-10" />

          {/* Floating UI Elements Container */}
          <div className="relative w-full max-w-[420px] h-full flex items-center justify-center">

            {/* 1. Medicine Scanner Card (Center Anchor) */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-[330px] md:w-[360px] bg-white border border-brand-border rounded-md shadow-premium p-5 z-20 left-4 top-8"
            >
              <div className="flex items-center justify-between border-b border-brand-border pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <ScanLine className="h-5 w-5 text-brand-primary" />
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-text-main font-sans">
                    Package Scanner
                  </span>
                </div>
                <div className="h-2 w-2 rounded-full bg-brand-success animate-pulse" />
              </div>

              {/* Mock Scan Image / Preview Viewport */}
              <div className="relative h-32 rounded-sm bg-slate-900 overflow-hidden flex items-center justify-center mb-3">
                {/* Horizontal scanner beam animation */}
                <motion.div 
                  animate={{ top: ["0%", "98%", "0%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-0.5 bg-brand-primary shadow-[0_0_8px_#2563eb]"
                />
                
                {/* Medicine pack simulation image */}
                <div className="text-center select-none text-slate-500 font-technical text-[10px] uppercase tracking-widest flex flex-col items-center gap-1.5">
                  <span className="font-semibold text-slate-300">DOLO 650 MG</span>
                  <span className="text-[8px] text-slate-400">BATCH: ML-2024-0892</span>
                </div>
              </div>

              {/* Scan Results details */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-brand-text-muted">Active Ingredient</span>
                  <span className="font-semibold text-brand-text-main">Paracetamol 650mg</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-brand-text-muted">CDSCO Registry Match</span>
                  <span className="font-technical text-[10px] text-brand-success-text font-bold">100% SUCCESS</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-brand-border/60">
                  <span className="text-[10px] font-technical text-brand-text-muted">BATCH VERIFICATION</span>
                  <Badge variant="verified">Verified ✓</Badge>
                </div>
              </div>
            </motion.div>

            {/* 2. AI Assistant Floating Dialogue Card (Overlay right-bottom) */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute w-[280px] bg-white border border-brand-border rounded-md shadow-premium p-4 z-30 right-[-10px] bottom-16 md:right-[-20px]"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="h-6 w-6 rounded-full bg-brand-primary-light flex items-center justify-center">
                  <Bot className="h-3.5 w-3.5 text-brand-primary" />
                </div>
                <span className="text-xs font-bold text-brand-text-main">AI Clinical Triage</span>
              </div>
              
              <div className="space-y-2.5">
                <div className="bg-brand-surface-low rounded-sm p-2.5">
                  <p className="text-[11px] text-brand-text-main leading-relaxed">
                    "This batch is authentic. Confirm paracetamol 650mg dosage with your physician. Support in <strong>Hindi/Telugu</strong> is active."
                  </p>
                </div>
                
                <div className="flex items-center gap-1.5 justify-end">
                  <span className="text-[8px] font-technical uppercase tracking-wider text-brand-text-muted">Translate:</span>
                  <button className="text-[9px] font-bold px-1.5 py-0.5 rounded-sm bg-brand-primary-light text-brand-primary border border-brand-primary/10">हिन्दी</button>
                  <button className="text-[9px] font-bold px-1.5 py-0.5 rounded-sm bg-brand-primary-light text-brand-primary border border-brand-primary/10">తెలుగు</button>
                </div>
              </div>
            </motion.div>

            {/* 3. Safety Warning Alert Card (Top Right float) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute w-[220px] bg-white border border-brand-border rounded-md shadow-premium p-3.5 z-30 right-[-30px] top-6"
            >
              <div className="flex items-center gap-2 text-brand-warning">
                <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
                <span className="text-xs font-bold text-brand-text-main">CDSCO Recall Warning</span>
              </div>
              <p className="text-[10px] text-brand-text-muted mt-1 leading-snug">
                Batch ML-2024-0391 flagged by CDSCO for packaging mismatch.
              </p>
              <div className="mt-2.5 flex justify-between items-center">
                <span className="text-[8px] font-technical font-semibold text-brand-warning-text uppercase bg-brand-warning-bg px-1.5 py-0.5 rounded-sm">
                  HIGH ALERT
                </span>
                <span className="text-[9px] text-brand-primary font-semibold flex items-center">
                  Review <ChevronRight className="h-3 w-3" />
                </span>
              </div>
            </motion.div>

            {/* 4. Accuracy Floating Stats Badge (Left-bottom float) */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute bg-white border border-brand-border rounded-full shadow-premium py-2 px-4 z-30 left-[-40px] bottom-12 flex items-center gap-2.5"
            >
              <div className="h-7 w-7 rounded-full bg-brand-success-bg flex items-center justify-center shrink-0">
                <ShieldCheck className="h-4 w-4 text-brand-success" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-extrabold text-brand-text-main font-sans">98.5%</span>
                <span className="text-[8px] font-technical uppercase tracking-wider text-brand-text-muted mt-0.5">
                  Recall accuracy
                </span>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
