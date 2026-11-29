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
      <div className="bg-[#152339] text-white py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Global & Regional Footprint</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-2 font-['Manrope']">Where We Work</h1>
          <p className="text-slate-300 text-lg mt-4 max-w-2xl">
            GYNED operates across West and East Africa, with international headquarters in Freetown, Sierra Leone, and active country offices.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INITIAL_COUNTRIES.map((c) => (
            <div
              key={c.id}
              onClick={() => { onSelectCountry(c); onNavigate('country-detail'); }}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48">
                  <img src={c.featuredImage} alt={c.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-900 font-extrabold text-xs px-3 py-1 rounded-md">
                    {c.flag} {c.name}
                  </div>
                  <div className="absolute top-3 right-3 bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">
                    {c.operationalStatus}
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-xs font-bold text-gyned-blue uppercase tracking-wider">{c.region}</span>
                  <h3 className="text-xl font-extrabold text-gyned-navy font-['Manrope'] mt-1">{c.name} Country Office</h3>
                  <p className="text-slate-600 text-sm mt-3 line-clamp-3 leading-relaxed">{c.overview}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between">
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
