import React from 'react';
import { INITIAL_COUNTRIES } from '../../data/mockData';
import { Globe, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { Country } from '../../types';

interface WhereWeWorkPageProps {
  onNavigate: (page: string) => void;
  onSelectCountry: (country: Country) => void;
}

export const WhereWeWorkPage: React.FC<WhereWeWorkPageProps> = ({ onNavigate, onSelectCountry }) => {
  return (
    <div className="bg-cloud-white min-h-screen">
      <div className="bg-deep-charcoal text-white py-14 sm:py-18 lg:py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-[11px] font-bold text-blue-200 uppercase tracking-[0.15em]">Global & Regional Footprint</span>
          <h1 className="text-[clamp(2.5rem,5.2vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.045em] mt-2 font-heading">Where We Work</h1>
          <p className="text-slate-200 text-base sm:text-lg leading-[1.75] mt-4 max-w-2xl">
            GYNED is rooted in Sierra Leone. Additional country operations will be listed after organizational confirmation.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8">
          {INITIAL_COUNTRIES.length === 0 && <div className="col-span-full rounded-xl border border-soft-grey bg-white p-6 sm:p-9"><p className="font-heading text-lg font-bold tracking-tight text-deep-charcoal">Content coming soon</p><p className="mt-2 text-sm leading-relaxed text-slate-grey">Country office information will be published after confirmation. GYNED is rooted in Sierra Leone.</p></div>}
          {INITIAL_COUNTRIES.map((c) => (
            <div
              key={c.id}
              onClick={() => { onSelectCountry(c); onNavigate('country-detail'); }}
              className="bg-white rounded-xl overflow-hidden border border-soft-grey shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48">
                  <img loading="lazy" decoding="async" src={c.featuredImage} alt={c.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-900 font-extrabold text-xs px-3 py-1 rounded-md">
                    {c.flag} {c.name}
                  </div>
                  <div className="absolute top-3 right-3 bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">
                    {c.operationalStatus}
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-[11px] font-bold text-gyned-blue uppercase tracking-[0.15em]">{c.region}</span>
                  <h3 className="text-xl font-bold tracking-[-0.025em] leading-snug text-gyned-navy font-heading mt-1">{c.name} Country Office</h3>
                  <p className="text-slate-grey text-sm mt-3 line-clamp-3 leading-[1.75]">{c.overview}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-soft-grey/70 flex items-center justify-between">
                <span className="text-xs font-bold text-gyned-blue">{c.activeProjectsCount} Active Projects</span>
                <span className="text-xs font-bold text-gyned-blue flex items-center gap-1">
                  <span>Country Portal</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
