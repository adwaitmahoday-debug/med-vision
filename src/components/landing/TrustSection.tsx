'use client';

import React from 'react';
import { ShieldCheck, EyeOff, ClipboardCheck, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

export const TrustSection: React.FC = () => {
  const trustCards = [
    {
      icon: ShieldCheck,
      color: "text-brand-success bg-brand-success-bg",
      title: "Regulatory Registry Check",
      desc: "MedLens batch inspections check records directly against public CDSCO databases and official laboratory counterfeit alerts."
    },
    {
      icon: EyeOff,
      color: "text-brand-primary bg-brand-primary-light",
      title: "Patient Confidentiality",
      desc: "Conversational logs and uploaded medicine package scans are completely sandboxed and stored securely on your local device."
    },
    {
      icon: ClipboardCheck,
      color: "text-brand-warning text-brand-warning-text bg-brand-warning-bg",
      title: "Certified Database Matches",
      desc: "Active ingredients checks, composition tables, and storage rules strictly reference authoritative pharmaceutical libraries."
    },
    {
      icon: Smartphone,
      color: "text-brand-primary bg-brand-surface-low border border-brand-border",
      title: "Elder Accessible UI",
      desc: "Clean typography, high-contrast layouts, and voice translation in English, Hindi, and Telugu accommodate elderly users."
    }
  ];

  return (
    <section id="trust" className="relative py-24 bg-brand-bg overflow-hidden border-t border-b border-brand-border/40">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-primary font-technical"
          >
            Compliance & Security
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-brand-text-main mt-3 font-sans"
          >
            Built for Absolute Trust
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base text-brand-text-muted mt-4 font-sans leading-relaxed"
          >
            MedLens is engineered to provide precise, secure, and accessible health checks to reduce counterfeit medicine incidents.
          </motion.p>
        </div>

        {/* Trust Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-20">
          {trustCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white border border-brand-border rounded-md shadow-premium p-6 flex flex-col justify-between"
              >
                <div>
                  <div className={`h-11 w-11 rounded-full flex items-center justify-center shrink-0 mb-5 ${card.color}`}>
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  <h4 className="text-base font-bold text-brand-text-main font-sans tracking-tight">
                    {card.title}
                  </h4>
                  <p className="text-xs text-brand-text-muted mt-3 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Partner Logos Strip */}
        <div className="flex flex-col items-center justify-center pt-8 border-t border-brand-border/60">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 font-technical mb-6">
            Database Alignments & Referencing
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-45">
            {["CDSCO", "WORLD HEALTH ORGANIZATION", "FDA COMPLIANT", "ICMR REGISTRIES"].map((logo, idx) => (
              <span 
                key={idx} 
                className="text-xs md:text-sm font-extrabold tracking-widest text-slate-500 font-technical whitespace-nowrap"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default TrustSection;
