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
        <div className="bg-white p-12 rounded-3xl shadow-xl max-w-lg text-center border border-slate-200">
          <div className="w-16 h-16 bg-emerald-100 text-growth-green rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-extrabold text-gyned-navy font-['Manrope'] mb-2">Preview only — not submitted</h2>
          <p className="text-slate-600 text-sm mb-8 leading-relaxed">
            This interface is a design preview. Nothing was sent, saved or charged.
          </p>
          <button
            onClick={() => { setSubmitted(false); onNavigate('home'); }}
            className="bg-gyned-blue text-white font-bold px-8 py-3 rounded-xl text-sm shadow-md hover:bg-blue-600 transition-colors"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cloud-white min-h-screen">
      <div className="bg-[#152339] text-white py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Global Engagement</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-2 font-['Manrope']">
            {pageType === 'donate' && 'Support GYNED Mission & Programmes'}
            {pageType === 'contact' && 'Contact GYNED Global Secretariat'}
            {pageType === 'volunteer' && 'Volunteer With GYNED'}
            {pageType === 'become-partner' && 'Institutional Partnership Enquiry'}
          </h1>
          <p className="text-slate-300 text-lg mt-4 max-w-2xl">
            {pageType === 'donate' && 'Your contribution fuels youth empowerment, agricultural entrepreneurship, and digital transformation across Africa.'}
            {pageType === 'contact' && 'Get in touch with our international headquarters in Freetown or regional country offices.'}
            {pageType === 'volunteer' && 'Join our community corps and contribute your skills to grassroots development.'}
            {pageType === 'become-partner' && 'Collaborate with GYNED to advance sustainable development goals across Africa.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 bg-white p-8 sm:p-12 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-2xl font-extrabold text-gyned-navy font-['Manrope'] mb-6">
              {pageType === 'donate' && 'Donation Form Preview'}
              {pageType === 'contact' && 'Send Us a Message'}
              {pageType === 'volunteer' && 'Volunteer Application Form'}
              {pageType === 'become-partner' && 'Partnership Proposal Form'}
            </h2>

            <p role="note" className="mb-5 text-sm text-slate-600">Design preview only. Do not enter real personal or payment information.</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {pageType === 'donate' && (
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Select Donation Amount (USD)</label>
                  <div className="grid grid-cols-4 gap-3">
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
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Aminata Kamara"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm outline-none focus:border-gyned-blue font-medium"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. aminata@example.org"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm outline-none focus:border-gyned-blue font-medium"
                  />
                </div>
              </div>

              {(pageType === 'become-partner' || pageType === 'volunteer') && (
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Organization / Affiliation</label>
                  <input
                    type="text"
                    placeholder="e.g. Ministry of Youth / University / Foundation"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm outline-none focus:border-gyned-blue font-medium"
                  />
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  {pageType === 'donate' ? 'Donor Message / Dedication (Optional)' : 'Message / Proposal Details *'}
                </label>
                <textarea
                  rows={5}
                  required={pageType !== 'donate'}
                  placeholder="Provide details about your enquiry, partnership proposal, or volunteer motivation..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-800 text-sm outline-none focus:border-gyned-blue font-medium resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-gyned-blue hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-base mt-2"
              >
                <span>
                  {pageType === 'donate' ? `Preview USD ${formData.amount} contribution` : 'Preview form — no submission'}
                </span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-6">
              <h3 className="font-bold text-gyned-navy text-base font-['Manrope']">Headquarters Contact</h3>
              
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

            <div className="bg-gyned-navy text-white p-6 rounded-2xl shadow">
              <h3 className="font-bold text-base mb-2 font-['Manrope']">Financial Transparency</h3>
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
