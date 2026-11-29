import React, { useState } from 'react';
import { Heart, Send, CheckCircle2, Building2, Users, Mail, Phone, MapPin } from 'lucide-react';

interface EngagementPageProps {
  pageType: 'donate' | 'contact' | 'volunteer' | 'become-partner';
  onNavigate: (page: string) => void;
}

export const EngagementPages: React.FC<EngagementPageProps> = ({ pageType, onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', organization: '', message: '', amount: '50' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-cloud-white min-h-screen py-24 px-4 flex items-center justify-center">
        <div className="bg-white p-6 sm:p-10 rounded-xl shadow-lg max-w-lg text-center border border-soft-grey">
          <div className="w-16 h-16 bg-light-blue text-gyned-blue rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-[clamp(1.5rem,2.8vw,2.125rem)] font-extrabold tracking-[-0.03em] leading-[1.15] text-gyned-navy font-heading mb-2">Preview only — not submitted</h2>
          <p className="text-slate-grey text-sm mb-8 leading-relaxed">
            This interface is a design preview. Nothing was sent, saved or charged.
          </p>
          <button
            onClick={() => { setSubmitted(false); onNavigate('home'); }}
            className="bg-gyned-blue text-white font-bold px-8 py-3 rounded-xl text-sm shadow-md hover:bg-deep-blue transition-colors"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cloud-white min-h-screen">
      <div className="bg-deep-charcoal text-white py-14 sm:py-18 lg:py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-[11px] font-bold text-blue-200 uppercase tracking-[0.15em]">Global Engagement</span>
          <h1 className="text-[clamp(2.5rem,5.2vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.045em] mt-2 font-heading">
            {pageType === 'donate' && 'Support GYNED Mission & Programmes'}
            {pageType === 'contact' && 'Contact GYNED Global Secretariat'}
            {pageType === 'volunteer' && 'Volunteer With GYNED'}
            {pageType === 'become-partner' && 'Institutional Partnership Enquiry'}
          </h1>
          <p className="text-slate-200 text-base sm:text-lg leading-[1.75] mt-4 max-w-2xl">
            {pageType === 'donate' && 'Your contribution fuels youth empowerment, agricultural entrepreneurship, and digital transformation across Africa.'}
            {pageType === 'contact' && 'Get in touch with our international headquarters in Freetown or regional country offices.'}
            {pageType === 'volunteer' && 'Join our community corps and contribute your skills to grassroots development.'}
            {pageType === 'become-partner' && 'Collaborate with GYNED to advance sustainable development goals across Africa.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-12">
          
          <div className="lg:col-span-2 bg-white p-5 sm:p-8 lg:p-10 rounded-xl shadow-sm border border-soft-grey">
            <h2 className="text-[clamp(1.5rem,2.8vw,2.125rem)] font-extrabold tracking-[-0.03em] leading-[1.15] text-gyned-navy font-heading mb-6">
              {pageType === 'donate' && 'Donation Form Preview'}
              {pageType === 'contact' && 'Send Us a Message'}
              {pageType === 'volunteer' && 'Volunteer Application Form'}
              {pageType === 'become-partner' && 'Partnership Proposal Form'}
            </h2>

            <p role="note" className="mb-5 text-sm text-slate-grey">Design preview only. Do not enter real personal or payment information.</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {pageType === 'donate' && (
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-deep-charcoal">Select Donation Amount (USD)</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['25', '50', '100', '250'].map((amt) => (
                      <button
                        type="button"
                        key={amt}
                        onClick={() => setFormData({ ...formData, amount: amt })}
                        className={`py-3 rounded-xl font-extrabold text-sm border transition-all ${
                          formData.amount === amt ? 'bg-gyned-blue text-white border-gyned-blue shadow-md' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="engagement-name" className="text-xs font-semibold text-deep-charcoal">Full Name *</label>
                  <input id="engagement-name"
                    type="text"
                    required
                    placeholder="e.g. Dr. Aminata Kamara"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-white border border-soft-grey rounded-lg px-4 py-3 text-slate-800 text-sm focus:border-gyned-blue focus:ring-2 focus:ring-gyned-blue/20 font-medium"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="engagement-email" className="text-xs font-semibold text-deep-charcoal">Email Address *</label>
                  <input id="engagement-email"
                    type="email"
                    required
                    placeholder="e.g. aminata@example.org"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-white border border-soft-grey rounded-lg px-4 py-3 text-slate-800 text-sm focus:border-gyned-blue focus:ring-2 focus:ring-gyned-blue/20 font-medium"
                  />
                </div>
              </div>

              {(pageType === 'become-partner' || pageType === 'volunteer') && (
                <div className="flex flex-col gap-2">
                  <label htmlFor="engagement-organization" className="text-xs font-semibold text-deep-charcoal">Organization / Affiliation</label>
                  <input id="engagement-organization"
                    type="text"
                    placeholder="e.g. Ministry of Youth / University / Foundation"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="bg-white border border-soft-grey rounded-lg px-4 py-3 text-slate-800 text-sm focus:border-gyned-blue focus:ring-2 focus:ring-gyned-blue/20 font-medium"
                  />
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label htmlFor="engagement-message" className="text-xs font-semibold text-deep-charcoal">
                  {pageType === 'donate' ? 'Donor Message / Dedication (Optional)' : 'Message / Proposal Details *'}
                </label>
                <textarea id="engagement-message"
                  rows={5}
                  required={pageType !== 'donate'}
                  placeholder="Provide details about your enquiry, partnership proposal, or volunteer motivation..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-white border border-soft-grey rounded-lg p-4 text-slate-800 text-sm focus:border-gyned-blue focus:ring-2 focus:ring-gyned-blue/20 font-medium resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-gyned-blue hover:bg-deep-blue text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-base mt-2"
              >
                <span>
                  {pageType === 'donate' ? `Preview USD ${formData.amount} contribution` : 'Preview form — no submission'}
                </span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-white p-6 rounded-xl border border-soft-grey shadow-sm flex flex-col gap-6">
              <h3 className="font-bold text-gyned-navy text-base font-heading">Headquarters Contact</h3>
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gyned-blue shrink-0 mt-0.5" />
                <span className="text-xs text-slate-700 leading-relaxed">Sierra Leone — office details awaiting confirmation</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gyned-blue shrink-0" />
                <span className="text-xs text-slate-700">Awaiting confirmation</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gyned-blue shrink-0" />
                <span className="text-xs text-slate-700">Awaiting confirmation</span>
              </div>
            </div>

            <div className="bg-gyned-navy text-white p-6 rounded-xl shadow">
              <h3 className="font-bold text-base mb-2 font-heading">Financial Transparency</h3>
              <p className="text-slate-300 text-xs leading-relaxed mb-4">
                Payment and reporting arrangements will be confirmed before launch.
              </p>
              <button onClick={() => onNavigate('privacy')} className="text-xs text-blue-300 font-bold hover:underline">
                Read Safeguarding & Accountability Policies →
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
