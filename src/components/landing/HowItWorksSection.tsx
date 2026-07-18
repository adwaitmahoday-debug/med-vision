'use client';

import React from 'react';
import { ScanLine, Bot, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      icon: ScanLine,
      title: "Scan Packaging or Batch",
      desc: "Take a picture of the medicine box with your camera or enter the batch number manually."
    },
    {
      icon: Bot,
      title: "AI Analysis & Cross-checking",
      desc: "Our model matches printing, typography, alignment, and checks CDSCO database registries."
    },
    {
      icon: ShieldCheck,
      title: "Immediate Safety Report",
      desc: "Get an instant authenticity assessment, recall alerts, and translations of safety info."
    }
  ];

  return (
    <section id="how-it-works" className="relative py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 z-10 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-primary font-technical"
          >
            Verification Workflow
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-brand-text-main mt-3 font-sans"
          >
            How MedLens Works
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base text-brand-text-muted mt-4 font-sans leading-relaxed"
          >
            Three simple steps to verify your medicines, receive immediate safety feedback, and consult our clinical assistant.
          </motion.p>
        </div>

        {/* Steps Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Connector Line (Desktop Only) */}
          <div className="hidden md:block absolute top-14 left-[15%] right-[15%] h-0.5 border-t-2 border-dashed border-slate-200 -z-10" />

          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Step Circle with Icon */}
                <div className="relative flex items-center justify-center h-24 w-24 rounded-full bg-brand-surface-low border-2 border-brand-border group-hover:border-brand-primary group-hover:bg-brand-primary-light transition-all duration-300">
                  {/* Step Number Badge */}
                  <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-brand-primary text-white text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  
                  <IconComponent className="h-10 w-10 text-brand-primary group-hover:scale-110 transition-transform duration-300" />
                </div>

                {/* Step Content */}
                <h3 className="text-lg font-bold text-brand-text-main mt-6 font-sans">
                  {step.title}
                </h3>
                <p className="text-sm text-brand-text-muted mt-3 max-w-xs leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
