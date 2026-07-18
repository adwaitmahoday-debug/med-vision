'use client';

import React from 'react';
import { 
  ScanLine, 
  Bot, 
  BellRing, 
  ShieldCheck, 
  ChevronRight,
  Globe,
  Heart,
  Sparkles,
  CheckCircle2,
  FileCheck2
} from 'lucide-react';
import { motion } from 'framer-motion';
import Badge from '../common/Badge';

export const FeaturesSection: React.FC = () => {
  const rightFeatures = [
    {
      icon: Globe,
      color: "text-brand-primary bg-brand-primary-light",
      title: "Multilingual AI Triage",
      desc: "Speak or type in English, Hindi, or Telugu to describe symptoms and receive evidence-based OTC drug safety guidelines."
    },
    {
      icon: BellRing,
      color: "text-brand-error bg-brand-error-bg/50",
      title: "CDSCO Recalls Registry",
      desc: "Instant warning triggers when scanned batch numbers correspond to official CDSCO counterfeit alerts or laboratory fails."
    },
    {
      icon: Heart,
      color: "text-brand-success bg-brand-success-bg",
      title: "Active API Ingredient Check",
      desc: "Cross-references medical contents, alerts of potential side effects, storage regulations, and active pharmaceutical composition."
    }
  ];

  return (
    <section id="features" className="relative py-24 bg-brand-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-primary font-technical"
          >
            Capabilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-brand-text-main mt-3 font-sans"
          >
            Verification Powerhouse
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base text-brand-text-muted mt-4 font-sans leading-relaxed"
          >
            We merge OCR packaging inspections with regulatory databases and medical AI algorithms to secure patient outcomes.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Medicine Verification Engine (Bento Main) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 bg-white border border-brand-border rounded-md shadow-premium p-8 flex flex-col justify-between"
          >
            <div className="mb-8">
              <div className="h-10 w-10 rounded-full bg-brand-primary-light flex items-center justify-center mb-6">
                <ScanLine className="h-5 w-5 text-brand-primary" />
              </div>
              <h3 className="text-2xl font-extrabold text-brand-text-main font-sans tracking-tight">
                Authenticity Verification Engine
              </h3>
              <p className="text-sm text-brand-text-muted mt-3 leading-relaxed max-w-xl">
                Our OCR scanners inspect alignment errors, font differences, packaging print errors, and compare batch registration stamps with authorized CDSCO registries.
              </p>
            </div>

            {/* Embedded Live Mock Interface */}
            <div className="bg-brand-bg rounded-default border border-brand-border/60 p-5 mt-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-brand-border/60">
                <div>
                  <h4 className="text-sm font-bold text-brand-text-main">Lipitor 10mg Tablets</h4>
                  <span className="text-[10px] text-brand-text-muted font-technical">BATCH: LP-9024A-2</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="verified">PASS</Badge>
                  <span className="text-xs font-technical font-bold text-brand-success-text bg-brand-success-bg px-2 py-0.5 rounded-sm">96.8%</span>
                </div>
              </div>

              {/* Grid checklists */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Packaging Typography Match", details: "Font weight & size are exact matching." },
                  { label: "Manufacturer Brand Alignment", details: "Micro logos placement checks out." },
                  { label: "Batch Number CDSCO Stamp", details: "Officially active batch registration." },
                  { label: "Expiration Log Continuity", details: "Logical scan match of packaging date." }
                ].map((check, index) => (
                  <div key={index} className="flex gap-2.5 items-start">
                    <CheckCircle2 className="h-4.5 w-4.5 text-brand-success shrink-0 mt-0.5" />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-brand-text-main">{check.label}</span>
                      <span className="text-[10px] text-brand-text-muted font-technical mt-0.5">{check.details}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Stacked minor feature cards */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            {rightFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="bg-white border border-brand-border rounded-md shadow-premium p-6 flex gap-4 cursor-pointer hover:border-slate-300 transition-all duration-200"
                >
                  <div className={`h-11 w-11 rounded-full flex items-center justify-center shrink-0 ${feat.color}`}>
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-base font-bold text-brand-text-main font-sans">
                      {feat.title}
                    </h4>
                    <p className="text-xs text-brand-text-muted mt-2 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
