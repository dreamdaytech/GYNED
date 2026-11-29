import React from 'react';
import { ShieldCheck, FileText, ArrowRight } from 'lucide-react';

interface PolicyPagesProps {
  policyType: 'privacy' | 'terms' | 'safeguarding' | 'accessibility';
  onNavigate: (page: string) => void;
}

export const PolicyPages: React.FC<PolicyPagesProps> = ({ policyType, onNavigate }) => {
  const titles = {
    privacy: 'Privacy Policy & Data Protection',
    terms: 'Terms of Use & Legal Notice',
    safeguarding: 'Safeguarding & Child Protection Policy',
    accessibility: 'Accessibility Statement & WCAG 2.2 Compliance'
  };

  return (
    <div className="bg-cloud-white min-h-screen">
      <div className="bg-deep-charcoal text-white py-14 sm:py-18 lg:py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-[11px] font-bold text-blue-200 uppercase tracking-[0.15em]">Transparency & Accountability</span>
          <h1 className="text-[clamp(2.5rem,5.2vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.045em] mt-2 font-heading">{titles[policyType]}</h1>
          <p className="text-slate-200 text-base sm:text-lg leading-[1.75] mt-4 max-w-2xl">
            GYNED is fully committed to upholding international standards of data security, child protection, safeguarding, and accessible digital communications.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 sm:py-14 lg:py-16">
        <div className="bg-white p-5 sm:p-8 lg:p-10 rounded-xl shadow-sm border border-soft-grey flex flex-col gap-6">
          <div className="flex items-center gap-3 pb-6 border-b border-soft-grey/70">
            <ShieldCheck className="w-8 h-8 text-gyned-blue" />
            <div>
              <h2 className="text-xl font-bold tracking-[-0.025em] leading-snug text-gyned-navy font-heading">Draft layout — not an approved policy</h2>
              <p className="text-xs text-slate-500">Organizational approval required before publication</p>
            </div>
          </div>

          <div className="prose text-slate-700 leading-[1.8] text-base flex flex-col gap-4">
            <p>
              The Global Youth Network for Empowerment and Development (GYNED) operates with uncompromising dedication to ethical governance, beneficiary dignity, data privacy, and rigorous safeguarding.
            </p>
            <h3 className="text-lg font-bold text-gyned-navy font-heading mt-4">1. Scope and Applicability</h3>
            <p>
              This policy applies to all international staff members, country directors, project managers, volunteers, institutional partners, and digital platforms operated by GYNED Global, including this centralized management website.
            </p>
            <h3 className="text-lg font-bold text-gyned-navy font-heading mt-4">2. Commitment to Safeguarding</h3>
            <p>
              GYNED maintains a zero-tolerance approach toward any form of abuse, exploitation, or discrimination against children and vulnerable program participants. All field projects are subjected to strict safeguarding audits and mandatory reporting protocols.
            </p>
            <h3 className="text-lg font-bold text-gyned-navy font-heading mt-4">3. Data Privacy and Confidentiality</h3>
            <p>
              Personal data collected through partner enquiries, volunteer applications, or donations is processed securely in compliance with international data protection principles. We never sell or share private constituent information with third parties.
            </p>
          </div>

          <div className="pt-8 mt-6 border-t border-soft-grey flex flex-wrap gap-3 justify-between items-center">
            <button onClick={() => onNavigate('home')} className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-6 py-2.5 rounded-xl text-sm transition-colors">
              ← Return to Homepage
            </button>
            <button onClick={() => onNavigate('contact')} className="text-xs font-bold text-gyned-blue hover:underline">
              Contact Compliance Officer →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
