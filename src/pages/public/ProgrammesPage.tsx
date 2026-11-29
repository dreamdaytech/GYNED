import React, { useState } from 'react';
import { INITIAL_PROGRAMMES } from '../../data/mockData';
import { ArrowRight, CheckCircle2, ChevronRight, Globe } from 'lucide-react';
import { Programme } from '../../types';

interface ProgrammesPageProps {
  onNavigate: (page: string) => void;
}

export const ProgrammesPage: React.FC<ProgrammesPageProps> = ({ onNavigate }) => {
  const [selectedProgramme, setSelectedProgramme] = useState<Programme | null>(null);

  return (
    <div className="bg-cloud-white min-h-screen">
      <div className="bg-deep-charcoal text-white py-14 sm:py-18 lg:py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-[11px] font-bold text-blue-200 uppercase tracking-[0.15em]">Thematic Portfolio</span>
          <h1 className="text-[clamp(2.5rem,5.2vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.045em] mt-2 font-heading">Our Programmes</h1>
          <p className="text-slate-200 text-base sm:text-lg leading-[1.75] mt-4 max-w-2xl">
            Driving inclusive and sustainable development across youth entrepreneurship, civic advocacy, education, TVET, health, and digital innovation.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 lg:py-16">
        {selectedProgramme ? (
          <div className="bg-white rounded-xl shadow-sm border border-soft-grey overflow-hidden">
            <div className="relative h-72 sm:h-96">
              <img loading="lazy" decoding="async" src={selectedProgramme.featuredImage} alt={selectedProgramme.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent"></div>
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 text-white">
                <span className="bg-gyned-blue text-white text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider">{selectedProgramme.category}</span>
                <h2 className="text-[clamp(1.875rem,3.3vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.12] mt-2 font-heading">{selectedProgramme.title}</h2>
              </div>
            </div>

            <div className="p-5 sm:p-8 lg:p-10 flex flex-col gap-8">
              <div className="flex flex-col md:flex-row gap-12">
                <div className="md:w-2/3 flex flex-col gap-6">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-gyned-navy font-heading mb-3">Programme Overview</h3>
                    <p className="text-slate-grey leading-[1.8] text-base">{selectedProgramme.detailedOverview}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-gyned-navy font-heading mb-3">Key Objectives</h3>
                    <ul className="flex flex-col gap-3">
                      {selectedProgramme.objectives.map((obj, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-growth-green shrink-0 mt-0.5" />
                          <span className="text-slate-700 font-medium text-sm">{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-gyned-navy font-heading mb-3">Target Beneficiaries</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProgramme.targetGroups.map((g, i) => (
                        <span key={i} className="bg-light-blue text-gyned-blue font-bold text-xs px-3 py-1.5 rounded-lg border border-blue-100">
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="md:w-1/3 flex flex-col gap-6">
                  <div className="bg-cloud-white p-6 rounded-xl border border-soft-grey">
                    <h4 className="font-bold text-gyned-navy text-sm uppercase tracking-wider mb-4">Impact Metrics</h4>
                    <div className="flex flex-col gap-4">
                      {selectedProgramme.impactMetrics.map((m, i) => (
                        <div key={i} className="flex flex-wrap gap-3 justify-between items-center pb-3 border-b border-soft-grey/60 last:border-none last:pb-0">
                          <span className="text-slate-grey text-sm font-medium">{m.label}</span>
                          <span className="font-extrabold text-gyned-blue text-lg font-heading">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gyned-blue text-white p-6 rounded-xl shadow">
                    <h4 className="font-bold text-base mb-2 font-heading">Associated SDGs</h4>
                    <p className="text-blue-100 text-xs mb-4">Contributing to United Nations Sustainable Development Goals.</p>
                    <div className="flex gap-2">
                      {selectedProgramme.sdgs.map(sdg => (
                        <span key={sdg} className="w-10 h-10 rounded-lg bg-white text-gyned-blue font-extrabold flex items-center justify-center text-sm shadow">
                          #{sdg}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-soft-grey flex flex-wrap gap-3 justify-between">
                <button
                  onClick={() => setSelectedProgramme(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-6 py-2.5 rounded-xl text-sm transition-colors"
                >
                  ← Back to All Programmes
                </button>
                <button
                  onClick={() => onNavigate('projects')}
                  className="bg-gyned-blue hover:bg-deep-blue text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-colors flex items-center gap-2"
                >
                  <span>View Related Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8">
            {INITIAL_PROGRAMMES.length === 0 && <div className="col-span-full rounded-xl border border-soft-grey bg-white p-6 sm:p-9"><p className="font-heading text-lg font-bold tracking-tight text-deep-charcoal">Content coming soon</p><p className="mt-2 text-sm leading-relaxed text-slate-grey">Programme information will be published after organizational review.</p></div>}
            {INITIAL_PROGRAMMES.map((prog) => (
              <div
                key={prog.id}
                onClick={() => setSelectedProgramme(prog)}
                className="bg-white rounded-xl overflow-hidden border border-soft-grey hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img loading="lazy" decoding="async" src={prog.featuredImage} alt={prog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3 bg-gyned-blue text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                      {prog.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg tracking-[-0.02em] text-gyned-navy font-heading group-hover:text-gyned-blue transition-colors line-clamp-2">
                      {prog.title}
                    </h3>
                    <p className="text-slate-grey text-sm mt-3 line-clamp-3 leading-[1.75]">
                      {prog.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-soft-grey/70">
                  <span className="text-xs font-bold text-gyned-blue">View Programme Details</span>
                  <ChevronRight className="w-4 h-4 text-gyned-blue group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
