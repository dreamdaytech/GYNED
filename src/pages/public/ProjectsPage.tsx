import React from 'react';
import { INITIAL_PROJECTS } from '../../data/mockData';
import { Briefcase, Calendar, MapPin, ArrowRight } from 'lucide-react';

interface ProjectsPageProps {
  onNavigate: (page: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-cloud-white min-h-screen">
      <div className="bg-[#152339] text-white py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Action in Communities</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-2 font-['Manrope']">Our Projects</h1>
          <p className="text-slate-300 text-lg mt-4 max-w-2xl">
            Explore active development projects implemented across Sierra Leone, Liberia, Ghana, and regional African networks.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {INITIAL_PROJECTS.map((proj) => (
            <div key={proj.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="relative h-56">
                  <img src={proj.featuredImage} alt={proj.title} className="w-full h-full object-cover" />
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
                  <h3 className="font-extrabold text-lg text-gyned-navy font-['Manrope'] leading-snug">{proj.title}</h3>
                  <p className="text-slate-600 text-sm mt-3 line-clamp-3 leading-relaxed">{proj.overview}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex flex-col gap-3">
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
