import React from 'react';
import { INITIAL_PROJECTS } from '../../data/mockData';
import { Briefcase, Calendar, MapPin, ArrowRight } from 'lucide-react';

interface ProjectsPageProps {
  onNavigate: (page: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-cloud-white min-h-screen">
      <div className="bg-deep-charcoal text-white py-14 sm:py-18 lg:py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-[11px] font-bold text-blue-200 uppercase tracking-[0.15em]">Action in Communities</span>
          <h1 className="text-[clamp(2.5rem,5.2vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.045em] mt-2 font-heading">Our Projects</h1>
          <p className="text-slate-200 text-base sm:text-lg leading-[1.75] mt-4 max-w-2xl">
            Explore active development projects implemented across Sierra Leone, Liberia, Ghana, and regional African networks.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-8">
          {INITIAL_PROJECTS.length === 0 && <div className="col-span-full rounded-xl border border-soft-grey bg-white p-6 sm:p-9"><p className="font-heading text-lg font-bold tracking-tight text-deep-charcoal">Content coming soon</p><p className="mt-2 text-sm leading-relaxed text-slate-grey">Approved project information will be available here.</p></div>}
          {INITIAL_PROJECTS.map((proj) => (
            <div key={proj.id} className="bg-white rounded-xl overflow-hidden border border-soft-grey shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="relative h-56">
                  <img loading="lazy" decoding="async" src={proj.featuredImage} alt={proj.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-gyned-navy text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {proj.status}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-gyned-blue text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {proj.reference}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-gyned-blue" />
                    <span className="font-medium">{proj.geographicalCoverage}</span>
                  </div>
                  <h3 className="font-bold text-lg tracking-[-0.02em] text-gyned-navy font-heading leading-snug">{proj.title}</h3>
                  <p className="text-slate-grey text-sm mt-3 line-clamp-3 leading-[1.75]">{proj.overview}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-soft-grey/70 flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{proj.startDate} to {proj.endDate}</span>
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs font-bold text-gyned-blue">{proj.fundingInfo}</span>
                  <button onClick={() => alert(`Viewing project: ${proj.title}`)} className="text-xs font-bold text-gyned-blue hover:underline flex items-center gap-1">
                    <span>Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
