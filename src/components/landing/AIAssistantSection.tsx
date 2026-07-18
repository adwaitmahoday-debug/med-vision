'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bot, Check, ArrowRight, Mic, Send, Languages } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import Button from '../common/Button';

export const AIAssistantSection: React.FC = () => {
  const router = useRouter();
  const { loginGuest, user, isLoading } = useAppStore();
  const [selectedLang, setSelectedLang] = useState<'en' | 'hi' | 'te'>('en');

  const handleCTAClick = async () => {
    if (!user) {
      try {
        await loginGuest();
      } catch (err) {
        console.error(err);
      }
    }
    router.push('/assistant');
  };

  const dialogue = {
    en: {
      userQ: "Is Dolo 650 safe for fever and headache?",
      botA: "Yes, Dolo 650 (Paracetamol 650mg) is commonly used for fever and mild-to-moderate pain. It is safe when used as directed. The maximum dose is 4,000mg (6 tablets) per day. Avoid combining it with other paracetamol products to prevent liver strain."
    },
    hi: {
      userQ: "क्या डोलो 650 बुखार और सिरदर्द के लिए सुरक्षित है?",
      botA: "हाँ, डोलो 650 (पैरासिटामोल 650mg) का उपयोग आमतौर पर बुखार और हल्के से मध्यम दर्द के लिए किया जाता है। निर्देशानुसार उपयोग किए जाने पर यह सुरक्षित है। प्रतिदिन अधिकतम खुराक 4,000mg (6 गोलियां) है। लीवर के तनाव को रोकने के लिए इसे अन्य पैरासिटामोल उत्पादों के साथ न मिलाएं।"
    },
    te: {
      userQ: "జ్వరం మరియు తలనొప్పికి డోలో 650 సురక్షితమేనా?",
      botA: "అవును, డోలో 650 (పారాసిటమాల్ 650mg) సాధారణంగా జ్వరం మరియు తేలికపాటి నుండి మితమైన నొప్పికి ఉపయోగిస్తారు. సూచించిన విధంగా ఉపయోగించినప్పుడు ఇది సురక్షితం. రోజుకు గరిష్ట మోతాదు 4,000mg (6 మాత్రలు). లివర్ ఇబ్బందులను నివారించడానికి ఇతర పారాసిటమాల్ ఉత్పత్తులతో కలిపి వాడకండి."
    }
  };

  return (
    <section id="ai-assistant" className="relative py-24 bg-white overflow-hidden">
      {/* Mesh decorative circle */}
      <div className="absolute right-[-10%] top-[20%] w-[40%] h-[40%] rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center z-10 relative">
        
        {/* Left Column: Chat Preview Mockup */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6 flex justify-center w-full"
        >
          <div className="w-full max-w-[480px] bg-white border border-brand-border rounded-md shadow-premium overflow-hidden flex flex-col h-[420px]">
            {/* Chat Window Header */}
            <div className="bg-brand-surface-low border-b border-brand-border px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative h-9 w-9 rounded-full bg-brand-primary-light flex items-center justify-center shrink-0">
                  <Bot className="h-5 w-5 text-brand-primary" />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-brand-success ring-2 ring-white" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-text-main font-sans">AI Health Assistant</h4>
                  <span className="text-[9px] text-brand-text-muted font-technical uppercase font-semibold">Translation Live</span>
                </div>
              </div>

              {/* Language Selector chips inside chat header */}
              <div className="flex items-center gap-1.5 bg-white border border-brand-border rounded-sm p-1">
                <Languages className="h-3 w-3 text-slate-400" />
                {(['en', 'hi', 'te'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setSelectedLang(lang)}
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded-sm transition-all uppercase ${
                      selectedLang === lang 
                        ? 'bg-brand-primary text-white' 
                        : 'text-brand-text-muted hover:bg-brand-surface-low'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Messages Log */}
            <div className="flex-1 p-5 space-y-4 overflow-y-auto bg-slate-50/50">
              {/* Message 1 (User) */}
              <div className="flex flex-col items-end">
                <div className="bg-brand-primary text-white text-xs px-3.5 py-2.5 rounded-default rounded-tr-sm max-w-[85%] shadow-sm">
                  <p>{dialogue[selectedLang].userQ}</p>
                </div>
                <span className="text-[8px] text-brand-text-muted mt-1 font-technical uppercase">User</span>
              </div>

              {/* Message 2 (Bot response) */}
              <div className="flex flex-col items-start">
                <div className="bg-white border border-brand-border text-xs px-3.5 py-2.5 rounded-default rounded-tl-sm max-w-[85%] shadow-sm">
                  <p className="leading-relaxed">{dialogue[selectedLang].botA}</p>
                </div>
                <span className="text-[8px] text-brand-text-muted mt-1 font-technical uppercase">AI Assistant</span>
              </div>
            </div>

            {/* Chat Input Simulated Bar */}
            <div className="p-4 border-t border-brand-border bg-white flex items-center gap-2">
              <div className="flex-1 bg-brand-surface-low border border-brand-border rounded-sm px-3 py-2 flex items-center justify-between">
                <span className="text-xs text-brand-text-muted select-none">Speak or type medicine query...</span>
                <Mic className="h-4 w-4 text-slate-400 cursor-pointer" />
              </div>
              <button className="p-2.5 bg-brand-primary text-white rounded-sm active:scale-95 transition-all">
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Text Information & CTA */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-primary font-technical"
          >
            AI-Powered Support
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-brand-text-main mt-3 font-sans"
          >
            Your Multilingual Clinical Assistant
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base text-brand-text-muted mt-4 font-sans leading-relaxed"
          >
            Get clear explanations of medical alerts, dosage instructions, contraindications, and storage regulations in Hindi, Telugu, and English.
          </motion.p>

          {/* Bullet Feature List */}
          <div className="mt-8 space-y-3.5 w-full">
            {[
              "Instant translation of complex clinical terminology.",
              "Speech-to-text voice recognition for elder accessibility.",
              "Evidence-backed guidance cross-matched against clinical registries.",
              "Privacy ensured - conversational data is completely sandbox-secure."
            ].map((bullet, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                className="flex items-center gap-3 text-sm text-brand-text-main"
              >
                <div className="h-5 w-5 rounded-full bg-brand-success-bg flex items-center justify-center shrink-0">
                  <Check className="h-3.5 w-3.5 text-brand-success stroke-[3px]" />
                </div>
                <span>{bullet}</span>
              </motion.div>
            ))}
          </div>

          {/* CTA Link */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-10 w-full sm:w-auto"
          >
            <Button
              onClick={handleCTAClick}
              isLoading={isLoading}
              variant="primary"
              size="lg"
              icon={<ArrowRight className="h-5 w-5" />}
              className="w-full sm:w-auto font-semibold"
              id="assistant-section-cta"
            >
              Try AI Assistant
            </Button>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default AIAssistantSection;
