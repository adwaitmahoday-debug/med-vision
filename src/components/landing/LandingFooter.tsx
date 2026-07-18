'use client';

import React from 'react';
import { Link } from '@/i18n/routing';
import { ShieldAlert } from 'lucide-react';

export const LandingFooter: React.FC = () => {
  const footerLinks = [
    {
      title: "Platform",
      links: [
        { name: "Clinical Dashboard", href: "/dashboard" },
        { name: "Medicine Scanner", href: "/scanner" },
        { name: "AI Health Assistant", href: "/assistant" },
        { name: "CDSCO Alerts", href: "/alerts" }
      ]
    },
    {
      title: "Regulatory Resources",
      links: [
        { name: "CDSCO Registry Database", href: "https://cdsco.gov.in/" },
        { name: "WHO Counterfeit Guidelines", href: "https://www.who.int/" },
        { name: "Public Health Safety Docs", href: "#" },
        { name: "Terms of Compliance", href: "#" }
      ]
    },
    {
      title: "Legal & Privacy",
      links: [
        { name: "Sandbox Security Rules", href: "#" },
        { name: "Patient Privacy Policy", href: "#" },
        { name: "CDSCO Alignment Terms", href: "#" },
        { name: "Contact & FAQ", href: "#" }
      ]
    }
  ];

  return (
    <footer className="relative bg-[#0b1c30] text-slate-300 pt-20 pb-10 border-t border-slate-800 select-none">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        
        {/* Brand Details Left */}
        <div className="md:col-span-4 flex flex-col items-start gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <ShieldAlert className="h-7 w-7 text-brand-primary-container" />
            <span className="text-2xl font-extrabold tracking-tight text-white font-sans">
              Med<span className="text-brand-primary-container">Lens</span>
            </span>
          </Link>
          <p className="text-xs text-slate-400 max-w-sm mt-2 leading-relaxed">
            AI-powered medicine packaging inspection, CDSCO registry tracking, and multilingual clinical consultation sandboxed for patient security.
          </p>
        </div>

        {/* Link Columns */}
        <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
          {footerLinks.map((section, idx) => (
            <div key={idx} className="flex flex-col gap-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white font-sans">
                {section.title}
              </h4>
              <ul className="space-y-3.5">
                {section.links.map((link, lidx) => {
                  const isInternal = link.href.startsWith('/');
                  return (
                    <li key={lidx}>
                      {isInternal ? (
                        <Link
                          href={link.href}
                          className="text-xs text-slate-400 hover:text-white hover:underline transition-colors font-sans"
                        >
                          {link.name}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="text-xs text-slate-400 hover:text-white hover:underline transition-colors font-sans"
                        >
                          {link.name}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="text-[10px] text-slate-500 font-technical">
          © {new Date().getFullYear()} MEDLENS PLATFORM. ALIGNED WITH CDSCO SAFETY REGULATIONS.
        </span>

        {/* Disclaimer */}
        <span className="text-[9px] text-slate-500 max-w-lg text-center md:text-right font-technical uppercase leading-snug">
          Disclaimer: MedLens AI provides automated packaging checks and registry analysis. It does not replace professional clinical diagnosis.
        </span>
      </div>
    </footer>
  );
};

export default LandingFooter;
