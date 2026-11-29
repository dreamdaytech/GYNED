import React, { useState } from 'react';
import { INITIAL_NEWS } from '../../data/mockData';
import { Calendar, User, ArrowRight, X } from 'lucide-react';
import { NewsArticle } from '../../types';

interface NewsroomPageProps {
  onNavigate: (page: string) => void;
}

export const NewsroomPage: React.FC<NewsroomPageProps> = ({ onNavigate }) => {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  return (
    <div className="bg-cloud-white min-h-screen">
      <div className="bg-deep-charcoal text-white py-14 sm:py-18 lg:py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-[11px] font-bold text-blue-200 uppercase tracking-[0.15em]">News & Perspectives</span>
          <h1 className="text-[clamp(2.5rem,5.2vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.045em] mt-2 font-heading">GYNED Newsroom</h1>
          <p className="text-slate-200 text-base sm:text-lg leading-[1.75] mt-4 max-w-2xl">
            Stay updated with institutional press releases, programme milestones, stories of progress, and youth development insights.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 lg:py-16">
        {selectedArticle ? (
          <div className="bg-white rounded-xl shadow-sm border border-soft-grey overflow-hidden max-w-4xl mx-auto p-5 sm:p-8 lg:p-10">
            <button
              onClick={() => setSelectedArticle(null)}
              className="text-xs font-bold text-gyned-blue mb-6 hover:underline inline-flex items-center gap-1"
            >
              ← Back to Newsroom
            </button>

            <span className="bg-blue-100 text-gyned-blue font-bold text-xs px-3 py-1 rounded-md uppercase tracking-wider">{selectedArticle.category}</span>
            <h1 className="text-[clamp(1.875rem,3.3vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.12] text-gyned-navy font-heading mt-3 mb-4">{selectedArticle.title}</h1>
            
            <div className="flex items-center gap-6 text-xs text-slate-500 mb-8 pb-6 border-b border-soft-grey/70">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-gyned-blue" />{selectedArticle.publishedAt}</span>
              <span className="flex items-center gap-1.5"><User className="w-4 h-4 text-gyned-blue" />{selectedArticle.author}</span>
            </div>

            <div className="relative h-52 sm:h-80 rounded-xl overflow-hidden mb-8 shadow-md">
              <img loading="lazy" decoding="async" src={selectedArticle.featuredImage} alt={selectedArticle.title} className="w-full h-full object-cover" />
            </div>

            <div className="prose max-w-none text-slate-700 leading-[1.8] text-base flex flex-col gap-4 whitespace-pre-line">
              {selectedArticle.content}
            </div>

            <div className="mt-12 pt-8 border-t border-soft-grey flex flex-wrap gap-3 justify-between">
              <button onClick={() => setSelectedArticle(null)} className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-6 py-2.5 rounded-xl text-sm transition-colors">
                Close Article
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8">
            {INITIAL_NEWS.length === 0 && <div className="col-span-full rounded-xl border border-soft-grey bg-white p-6 sm:p-9"><p className="font-heading text-lg font-bold tracking-tight text-deep-charcoal">Content coming soon</p><p className="mt-2 text-sm leading-relaxed text-slate-grey">Approved news and public updates will appear here.</p></div>}
            {INITIAL_NEWS.map((news) => (
              <div
                key={news.id}
                onClick={() => setSelectedArticle(news)}
                className="bg-white rounded-xl overflow-hidden border border-soft-grey shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56">
                    <img loading="lazy" decoding="async" src={news.featuredImage} alt={news.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 bg-gyned-blue text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">
                      {news.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-xs text-slate-500 font-medium">{news.publishedAt}</span>
                    <h3 className="font-bold text-lg tracking-[-0.02em] text-gyned-navy font-heading mt-1 line-clamp-2">{news.title}</h3>
                    <p className="text-slate-grey text-sm mt-3 line-clamp-3 leading-[1.75]">{news.summary}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-soft-grey/70 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">{news.author}</span>
                  <span className="text-xs font-bold text-gyned-blue flex items-center gap-1">
                    <span>Read Article</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
