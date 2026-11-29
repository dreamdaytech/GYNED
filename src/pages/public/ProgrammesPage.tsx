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
      <div className="bg-[#152339] text-white py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Thematic Portfolio</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-2 font-['Manrope']">Our Programmes</h1>
          <p className="text-slate-300 text-lg mt-4 max-w-2xl">
            Driving inclusive and sustainable development across youth entrepreneurship, civic advocacy, education, TVET, health, and digital innovation.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        {selectedProgramme ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="relative h-72 sm:h-96">
              <img src={selectedProgramme.featuredImage} alt={selectedProgramme.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <span className="bg-gyned-blue text-white text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider">{selectedProgramme.category}</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 font-['Manrope']">{selectedProgramme.title}</h2>
              </div>
            </div>

            <div className="p-8 sm:p-12 flex flex-col gap-8">
              <div className="flex flex-col md:flex-row gap-12">
                <div className="md:w-2/3 flex flex-col gap-6">
                  <div>
                    <h3 className="text-xl font-bold text-gyned-navy font-['Manrope'] mb-3">Programme Overview</h3>
                    <p className="text-slate-600 leading-relaxed text-base">{selectedProgramme.detailedOverview}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gyned-navy font-['Manrope'] mb-3">Key Objectives</h3>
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
                    <h3 className="text-xl font-bold text-gyned-navy font-['Manrope'] mb-3">Target Beneficiaries</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProgramme.targetGroups.map((g, i) => (
                        <span key={i} className="bg-blue-50 text-gyned-blue font-bold text-xs px-3 py-1.5 rounded-lg border border-blue-100">
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="md:w-1/3 flex flex-col gap-6">
                  <div className="bg-cloud-white p-6 rounded-2xl border border-slate-200">
                    <h4 className="font-bold text-gyned-navy text-sm uppercase tracking-wider mb-4">Impact Metrics</h4>
                    <div className="flex flex-col gap-4">
                      {selectedProgramme.impactMetrics.map((m, i) => (
                        <div key={i} className="flex justify-between items-center pb-3 border-b border-slate-200/60 last:border-none last:pb-0">
                          <span className="text-slate-600 text-sm font-medium">{m.label}</span>
                          <span className="font-extrabold text-gyned-blue text-lg font-['Manrope']">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gyned-blue text-white p-6 rounded-2xl shadow">
                    <h4 className="font-bold text-base mb-2 font-['Manrope']">Associated SDGs</h4>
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

              <div className="pt-6 border-t border-slate-200 flex justify-between">
                <button
                  onClick={() => setSelectedProgramme(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-6 py-2.5 rounded-xl text-sm transition-colors"
                >
                  ← Back to All Programmes
                </button>
                <button
                  onClick={() => onNavigate('projects')}
                  className="bg-gyned-blue hover:bg-blue-600 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-colors flex items-center gap-2"
                >
                  <span>View Related Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INITIAL_PROGRAMMES.map((prog) => (
              <div
                key={prog.id}
                onClick={() => setSelectedProgramme(prog)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img src={prog.featuredImage} alt={prog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3 bg-gyned-blue text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                      {prog.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-extrabold text-lg text-gyned-navy font-['Manrope'] group-hover:text-gyned-blue transition-colors line-clamp-2">
                      {prog.title}
                    </h3>
                    <p className="text-slate-600 text-sm mt-3 line-clamp-3 leading-relaxed">
                      {prog.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-100">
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
