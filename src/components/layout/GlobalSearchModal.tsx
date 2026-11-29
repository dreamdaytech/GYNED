import React, { useState } from 'react';
import { Search, X, ArrowRight, FileText, Globe, BookOpen, Briefcase } from 'lucide-react';
import { INITIAL_PROGRAMMES, INITIAL_PROJECTS, INITIAL_NEWS, INITIAL_COUNTRIES } from '../../data/mockData';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const q = query.toLowerCase();

  const matchingProgrammes = INITIAL_PROGRAMMES.filter(p => p.title.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q));
  const matchingProjects = INITIAL_PROJECTS.filter(pr => pr.title.toLowerCase().includes(pr.title.toLowerCase()) || pr.overview.toLowerCase().includes(q));
  const matchingNews = INITIAL_NEWS.filter(n => n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q));
  const matchingCountries = INITIAL_COUNTRIES.filter(c => c.name.toLowerCase().includes(q) || c.overview.toLowerCase().includes(q));

  const hasResults = query.trim().length > 0 && (matchingProgrammes.length > 0 || matchingProjects.length > 0 || matchingNews.length > 0 || matchingCountries.length > 0);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-fadeIn">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        
        {/* Search Bar Header */}
        <div className="flex items-center px-6 py-4 border-b border-slate-100 gap-3">
          <Search className="w-6 h-6 text-gyned-blue" />
          <input
            type="text"
            placeholder="Search programmes, projects, countries, news, and reports..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full text-lg outline-none text-slate-800 placeholder-slate-400 font-medium"
          />
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-6 flex flex-col gap-6">
          {query.trim().length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <Search className="w-12 h-12 mx-auto mb-3 opacity-30 text-gyned-blue" />
              <p className="font-medium">Type a keyword to search GYNED Global resources</p>
            </div>
          ) : !hasResults ? (
            <div className="text-center py-12 text-slate-500">
              <p className="font-semibold text-lg">No matching records found for "{query}"</p>
              <p className="text-sm text-slate-400 mt-1">Try searching for "Agribusiness", "Sierra Leone", "Digital", or "Education".</p>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {matchingCountries.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-gyned-blue" />
                    <span>Countries ({matchingCountries.length})</span>
                  </h4>
                  <div className="flex flex-col gap-2">
                    {matchingCountries.map(c => (
                      <div
                        key={c.id}
                        onClick={() => { onNavigate('where-we-work'); onClose(); }}
                        className="p-3 rounded-xl hover:bg-blue-50 cursor-pointer transition-colors flex items-center justify-between border border-slate-100"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{c.flag}</span>
                          <div>
                            <h5 className="font-bold text-slate-800 text-sm">{c.name}</h5>
                            <p className="text-xs text-slate-500 line-clamp-1">{c.overview}</p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gyned-blue" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matchingProgrammes.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-gyned-blue" />
                    <span>Programmes ({matchingProgrammes.length})</span>
                  </h4>
                  <div className="flex flex-col gap-2">
                    {matchingProgrammes.map(p => (
                      <div
                        key={p.id}
                        onClick={() => { onNavigate('programmes'); onClose(); }}
                        className="p-3 rounded-xl hover:bg-blue-50 cursor-pointer transition-colors flex items-center justify-between border border-slate-100"
                      >
                        <div>
                          <h5 className="font-bold text-slate-800 text-sm">{p.title}</h5>
                          <p className="text-xs text-slate-500 line-clamp-1">{p.shortDescription}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gyned-blue" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matchingNews.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-gyned-blue" />
                    <span>Newsroom ({matchingNews.length})</span>
                  </h4>
                  <div className="flex flex-col gap-2">
                    {matchingNews.map(n => (
                      <div
                        key={n.id}
                        onClick={() => { onNavigate('newsroom'); onClose(); }}
                        className="p-3 rounded-xl hover:bg-blue-50 cursor-pointer transition-colors flex items-center justify-between border border-slate-100"
                      >
                        <div>
                          <span className="text-[10px] font-bold text-gyned-blue uppercase tracking-wider">{n.publishedAt}</span>
                          <h5 className="font-bold text-slate-800 text-sm">{n.title}</h5>
                          <p className="text-xs text-slate-500 line-clamp-1">{n.summary}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gyned-blue" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 text-xs text-slate-500 flex justify-between items-center">
          <span>Press ESC or click backdrop to close</span>
          <span className="font-medium text-gyned-blue">GYNED Global Search Engine</span>
        </div>
      </div>
    </div>
  );
};
