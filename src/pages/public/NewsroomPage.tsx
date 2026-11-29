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
      <div className="bg-[#152339] text-white py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">News & Perspectives</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-2 font-['Manrope']">GYNED Newsroom</h1>
          <p className="text-slate-300 text-lg mt-4 max-w-2xl">
            Stay updated with institutional press releases, programme milestones, stories of progress, and youth development insights.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        {selectedArticle ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden max-w-4xl mx-auto p-8 sm:p-12">
            <button
              onClick={() => setSelectedArticle(null)}
              className="text-xs font-bold text-gyned-blue mb-6 hover:underline inline-flex items-center gap-1"
            >
              ← Back to Newsroom
            </button>

            <span className="bg-blue-100 text-gyned-blue font-bold text-xs px-3 py-1 rounded-md uppercase tracking-wider">{selectedArticle.category}</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gyned-navy font-['Manrope'] mt-3 mb-4 leading-tight">{selectedArticle.title}</h1>
            
            <div className="flex items-center gap-6 text-xs text-slate-500 mb-8 pb-6 border-b border-slate-100">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-gyned-blue" />{selectedArticle.publishedAt}</span>
              <span className="flex items-center gap-1.5"><User className="w-4 h-4 text-gyned-blue" />{selectedArticle.author}</span>
            </div>

            <div className="relative h-80 rounded-2xl overflow-hidden mb-8 shadow-md">
              <img src={selectedArticle.featuredImage} alt={selectedArticle.title} className="w-full h-full object-cover" />
            </div>

            <div className="prose max-w-none text-slate-700 leading-relaxed text-base flex flex-col gap-4 whitespace-pre-line">
              {selectedArticle.content}
            </div>

            <div className="mt-12 pt-8 border-t border-slate-200 flex justify-between">
              <button onClick={() => setSelectedArticle(null)} className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-6 py-2.5 rounded-xl text-sm transition-colors">
                Close Article
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INITIAL_NEWS.map((news) => (
              <div
                key={news.id}
                onClick={() => setSelectedArticle(news)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56">
                    <img src={news.featuredImage} alt={news.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 bg-gyned-blue text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">
                      {news.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-xs text-slate-400 font-medium">{news.publishedAt}</span>
                    <h3 className="font-extrabold text-lg text-gyned-navy font-['Manrope'] mt-1 line-clamp-2">{news.title}</h3>
                    <p className="text-slate-600 text-sm mt-3 line-clamp-3 leading-relaxed">{news.summary}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between">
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
