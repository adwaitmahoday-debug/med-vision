'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import Button from '../common/Button';

export const CTASection: React.FC = () => {
  const router = useRouter();
  const { loginGuest, isLoading } = useAppStore();

  const handleStartVerifying = async () => {
    try {
      await loginGuest();
      router.push('/dashboard');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <section className="relative py-28 bg-white overflow-hidden flex items-center justify-center">
      {/* Decorative gradient layout background container */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-md overflow-hidden bg-gradient-to-br from-brand-primary via-[#003da8] to-[#2563eb] p-12 md:p-20 text-center shadow-premium"
        >
          {/* Subtle background circles */}
          <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-white/5 blur-2xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-white/5 blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

          {/* Foreground items */}
          <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center">
            
            {/* Tagline */}
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary-light bg-white/10 px-3 py-1 rounded-full mb-6 font-technical">
              Protect Your Health
            </span>

            {/* Headline */}
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
              Ready to Verify Your Medicines?
            </h2>

            {/* Supporting paragraph */}
            <p className="text-sm md:text-base text-brand-primary-light mt-6 max-w-xl font-sans leading-relaxed">
              Verify batch numbers instantly, check real-time CDSCO recall lists, and consult with our AI in Hindi, Telugu, or English.
            </p>

            {/* CTA panel buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto">
              <button
                onClick={handleStartVerifying}
                disabled={isLoading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-brand-primary font-bold px-8 py-4 text-base rounded-default shadow-lg hover:shadow-xl active:scale-[0.98] transition-all cursor-pointer select-none disabled:opacity-75 disabled:pointer-events-none"
                id="cta-section-primary-btn"
              >
                {isLoading ? "Starting Session..." : "Get Started Free"}
                {!isLoading && <ArrowRight className="h-5 w-5" />}
              </button>

              <a href="#features" className="w-full sm:w-auto">
                <button
                  className="w-full sm:w-auto inline-flex items-center justify-center border border-white/40 bg-transparent text-white font-semibold px-8 py-4 text-base rounded-default hover:bg-white/5 transition-all cursor-pointer select-none"
                >
                  Learn More
                </button>
              </a>
            </div>

            {/* CDSCO registry disclaimer stamp */}
            <span className="text-[9px] font-technical uppercase tracking-widest text-brand-primary-light/60 mt-12 block">
              ✦ Secure sandbox session alignment with CDSCO guidelines
            </span>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
