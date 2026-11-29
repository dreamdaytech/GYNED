import React from 'react';
import { Country } from '../../types';
import { MapPin, Phone, Mail, Globe, Users, Briefcase, ArrowRight } from 'lucide-react';
import { INITIAL_PROJECTS, INITIAL_NEWS } from '../../data/mockData';

interface CountryDetailPageProps {
  country: Country | null;
  onNavigate: (page: string) => void;
}

export const CountryDetailPage: React.FC<CountryDetailPageProps> = ({ country, onNavigate }) => {
  if (!country) {
    return (
      <div className="bg-cloud-white min-h-screen py-24 text-center">
        <h2 className="text-2xl font-bold text-slate-800">No Country Selected</h2>
        <button onClick={() => onNavigate('where-we-work')} className="mt-4 bg-gyned-blue text-white px-6 py-2.5 rounded-xl text-sm font-bold">
          View Where We Work
        </button>
      </div>
    );
  }

  const countryProjects = INITIAL_PROJECTS.filter(p => p.countryId === country.id);
  const countryNews = INITIAL_NEWS.filter(n => n.countryId === country.id);

  return (
    <div className="bg-cloud-white min-h-screen">
      <div className="relative bg-[#152339] text-white py-24 px-4 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img src={country.featuredImage} alt={country.name} className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{country.flag}</span>
            <span className="bg-blue-100 text-gyned-blue text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">{country.operationalStatus}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Manrope']">GYNED {country.name}</h1>
          <p className="text-slate-300 text-lg max-w-2xl">{country.overview}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 flex flex-col gap-10">
            {/* Active Projects */}
            <div>
              <h2 className="text-2xl font-extrabold text-gyned-navy font-['Manrope'] mb-6">Projects in {country.name}</h2>
              {countryProjects.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl border border-slate-200 text-slate-500">
                  No active projects currently listed for {country.name}.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {countryProjects.map(proj => (
                    <div key={proj.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                      <div>
                        <span className="text-xs font-bold text-gyned-blue uppercase tracking-wider">{proj.reference}</span>
                        <h3 className="font-extrabold text-base text-gyned-navy font-['Manrope'] mt-1">{proj.title}</h3>
                        <p className="text-slate-600 text-xs mt-2 line-clamp-3">{proj.overview}</p>
                      </div>
                      <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-emerald-600">{proj.status}</span>
                        <button onClick={() => onNavigate('projects')} className="text-xs font-bold text-gyned-blue hover:underline">
                          View Details →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Country News */}
            <div>
              <h2 className="text-2xl font-extrabold text-gyned-navy font-['Manrope'] mb-6">{country.name} News & Updates</h2>
              {countryNews.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl border border-slate-200 text-slate-500">
                  No recent news articles for {country.name}.
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {countryNews.map(n => (
                    <div key={n.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-6 items-center">
                      <img src={n.featuredImage} alt={n.title} className="w-full sm:w-40 h-28 object-cover rounded-xl" />
                      <div className="flex flex-col gap-1 flex-grow">
                        <span className="text-xs text-slate-400 font-medium">{n.publishedAt}</span>
                        <h3 className="font-extrabold text-base text-gyned-navy font-['Manrope']">{n.title}</h3>
                        <p className="text-xs text-slate-600 line-clamp-2">{n.summary}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar: Office info & Country Director */}
          <div className="flex flex-col gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-6">
              <h3 className="font-bold text-gyned-navy text-base font-['Manrope']">Country Office & Contact</h3>
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gyned-blue shrink-0 mt-0.5" />
                <span className="text-xs text-slate-700 leading-relaxed">{country.officeAddress}</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gyned-blue shrink-0" />
                <span className="text-xs text-slate-700">{country.telephone}</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gyned-blue shrink-0" />
                <span className="text-xs text-slate-700">{country.email}</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <h3 className="font-bold text-gyned-navy text-base font-['Manrope']">Country Leadership</h3>
              <div className="flex items-center gap-4">
                <img src={country.countryDirector.photo} alt={country.countryDirector.name} className="w-14 h-14 rounded-full object-cover shadow" />
                <div>
                  <h4 className="font-bold text-sm text-slate-900">{country.countryDirector.name}</h4>
                  <p className="text-xs text-gyned-blue font-medium">{country.countryDirector.title}</p>
                </div>
              </div>
            </div>

            <div className="bg-gyned-blue text-white p-6 rounded-2xl shadow">
              <h3 className="font-bold text-base mb-2 font-['Manrope']">Impact in {country.name}</h3>
              <div className="flex flex-col gap-3 mt-4">
                <div className="flex justify-between items-center pb-2 border-b border-blue-400/30">
                  <span className="text-xs text-blue-100">People Reached</span>
                  <span className="font-extrabold text-lg">{(country.peopleReachedCount).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-blue-100">Active Projects</span>
                  <span className="font-extrabold text-lg">{country.activeProjectsCount}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
