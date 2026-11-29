import React from 'react';
import { ArrowRight, Globe, Users, Briefcase, Award, Heart, CheckCircle2, Building2, BookOpen, ChevronRight, Download, Send, ShieldCheck, Sparkles } from 'lucide-react';
import { INITIAL_COUNTRIES, INITIAL_PROGRAMMES, INITIAL_PROJECTS, INITIAL_NEWS, INITIAL_STORIES, INITIAL_PARTNERS, IMPACT_STATS } from '../../data/mockData';
import { Country } from '../../types';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onSelectCountry: (country: Country) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectCountry }) => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* SECTION 02 — Hero Section */}
      <section className="relative bg-deep-charcoal text-white overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 z-0 opacity-30 mix-blend-overlay">
          <img
            src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1920&q=80"
            alt="Illustrative youth development photograph"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#152339] via-[#152339]/90 to-transparent z-1"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-gyned-blue/30 border border-blue-400/30 px-3.5 py-1.5 rounded-full text-blue-200 text-xs font-bold tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-growth-green"></span>
              <span>Local Action. Global Impact.</span>
            </div>

            <h1 className="text-[clamp(2.5rem,5.3vw,4.25rem)] font-extrabold tracking-[-0.045em] leading-[1.06] font-heading">
              Empowering People. Transforming Communities. <span className="text-blue-400">Shaping the Future.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 font-normal leading-[1.75]">
              Advancing youth empowerment, inclusive opportunities, digital transformation, and sustainable development to build stronger communities across Africa and create lasting international change.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={() => onNavigate('programmes')}
                className="bg-gyned-blue hover:bg-deep-blue text-white font-bold px-8 py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-base"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => onNavigate('become-partner')}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold px-8 py-4 rounded-xl backdrop-blur-sm transition-all flex items-center justify-center gap-2 text-base"
              >
                <span>Partner With Us</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — Impact at a Glance */}
      <section className="bg-light-blue gyned-section border-b border-soft-grey">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-[11px] font-bold text-gyned-blue uppercase tracking-[0.15em]">Our Reach & Scale</h2>
            <h3 className="text-[clamp(1.5rem,2.8vw,2.125rem)] font-extrabold tracking-[-0.03em] leading-[1.15] text-deep-charcoal mt-2 font-heading">Making a Difference That Matters</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 flex flex-col items-center">
              <Globe className="w-8 h-8 text-gyned-blue mb-2" />
              <span className="text-3xl font-extrabold tracking-[-0.04em] tabular-nums text-gyned-navy font-heading">{import.meta.env.DEV ? IMPACT_STATS.countriesOfOperation : '—'}</span>
              <span className="text-xs text-slate-600 font-medium mt-1">Countries of Operation</span>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 flex flex-col items-center">
              <Users className="w-8 h-8 text-gyned-blue mb-2" />
              <span className="text-3xl font-extrabold tracking-[-0.04em] tabular-nums text-gyned-navy font-heading">{import.meta.env.DEV ? (IMPACT_STATS.youngPeopleEmpowered / 1000).toFixed(0) + 'K+' : '—'}</span>
              <span className="text-xs text-slate-600 font-medium mt-1">Young People Empowered</span>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 flex flex-col items-center">
              <Building2 className="w-8 h-8 text-gyned-blue mb-2" />
              <span className="text-3xl font-extrabold tracking-[-0.04em] tabular-nums text-gyned-navy font-heading">{import.meta.env.DEV ? IMPACT_STATS.communitiesReached : '—'}</span>
              <span className="text-xs text-slate-600 font-medium mt-1">Communities Reached</span>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 flex flex-col items-center">
              <Briefcase className="w-8 h-8 text-gyned-blue mb-2" />
              <span className="text-3xl font-extrabold tracking-[-0.04em] tabular-nums text-gyned-navy font-heading">{import.meta.env.DEV ? IMPACT_STATS.projectsImplemented : '—'}</span>
              <span className="text-xs text-slate-600 font-medium mt-1">Projects Implemented</span>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 flex flex-col items-center">
              <Award className="w-8 h-8 text-gyned-blue mb-2" />
              <span className="text-3xl font-extrabold tracking-[-0.04em] tabular-nums text-gyned-navy font-heading">{import.meta.env.DEV ? IMPACT_STATS.developmentPartners : '—'}</span>
              <span className="text-xs text-slate-600 font-medium mt-1">Development Partners</span>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 flex flex-col items-center">
              <Sparkles className="w-8 h-8 text-gyned-blue mb-2" />
              <span className="text-3xl font-extrabold tracking-[-0.04em] tabular-nums text-gyned-navy font-heading">{import.meta.env.DEV ? IMPACT_STATS.yearsOfOperation : '—'}</span>
              <span className="text-xs text-slate-600 font-medium mt-1">Years of Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — Who We Are */}
      <section className="py-14 sm:py-18 lg:py-20 bg-cloud-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <span className="text-[11px] font-bold text-gyned-blue uppercase tracking-[0.15em]">Who We Are</span>
              <h2 className="text-[clamp(1.875rem,3.3vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.12] text-gyned-navy font-heading">
                Creating Opportunities. Inspiring Change.
              </h2>
              <p className="text-slate-600 leading-[1.8] text-base">
                Rooted in Sierra Leone with a rapidly expanding international footprint across Africa, the Global Youth Network for Empowerment and Development (GYNED) is dedicated to unlocking the immense potential of young people.
              </p>
              <p className="text-slate-600 leading-[1.8] text-base">
                We believe sustainable development requires local leadership, digital innovation, economic inclusion, and active civic participation. GYNED aims to build partnerships that support inclusive opportunities and lasting development.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-gyned-blue font-bold hover:text-blue-700 transition-colors group"
                >
                  <span>Learn more about our organizational history</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gyned-blue/10 rounded-3xl transform -rotate-2"></div>
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80"
                alt="Illustrative community development photograph"
                className="relative rounded-2xl shadow-xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — What We Do (Programmes) */}
      <section className="py-14 sm:py-18 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-9 sm:mb-12 gap-4">
            <div>
              <span className="text-[11px] font-bold text-gyned-blue uppercase tracking-[0.15em]">Thematic Focus Areas</span>
              <h2 className="text-[clamp(1.875rem,3.3vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.12] text-deep-charcoal mt-2 font-heading">Driving Inclusive and Sustainable Development</h2>
            </div>
            <button
              onClick={() => onNavigate('programmes')}
              className="inline-flex items-center gap-2 bg-blue-50 text-gyned-blue hover:bg-blue-100 px-5 py-2.5 rounded-lg font-bold text-sm transition-colors self-start"
            >
              <span>View All Programmes ({INITIAL_PROGRAMMES.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INITIAL_PROGRAMMES.slice(0, 6).map((prog) => (
              <div
                key={prog.id}
                onClick={() => onNavigate('programmes')}
                className="bg-cloud-white rounded-xl overflow-hidden border border-slate-200/80 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={prog.featuredImage}
                      alt={prog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-gyned-blue text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                      {prog.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg tracking-[-0.02em] leading-snug text-gyned-navy font-heading group-hover:text-gyned-blue transition-colors line-clamp-2">
                      {prog.title}
                    </h3>
                    <p className="text-slate-600 text-[14px] mt-2.5 line-clamp-3 leading-relaxed">
                      {prog.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-200/60">
                  <span className="text-xs font-bold text-gyned-blue">Explore Programme</span>
                  <div className="w-8 h-8 rounded-full bg-blue-50 group-hover:bg-gyned-blue group-hover:text-white flex items-center justify-center text-gyned-blue transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — Where We Work (Interactive Africa map & country directory) */}
      <section className="py-14 sm:py-18 lg:py-20 bg-cloud-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-[11px] font-bold text-gyned-blue uppercase tracking-[0.15em]">Global & Regional Footprint</span>
            <h2 className="text-[clamp(1.875rem,3.3vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.12] text-deep-charcoal mt-2 font-heading">Rooted in Africa. Connected to the World.</h2>
            <p className="text-slate-600 mt-3 text-base">Select a country office below to explore local operations, regional projects, and country teams.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {INITIAL_COUNTRIES.map((c) => (
              <div
                key={c.id}
                onClick={() => { onSelectCountry(c); onNavigate('country-detail'); }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-slate-200 cursor-pointer transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl">{c.flag}</span>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {c.operationalStatus}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gyned-navy font-heading group-hover:text-gyned-blue transition-colors">
                    {c.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-medium">{c.region}</p>
                  <p className="text-xs text-slate-600 mt-3 line-clamp-3 leading-relaxed">
                    {c.overview}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-gyned-blue">{c.activeProjectsCount} Active Projects</span>
                  <ArrowRight className="w-4 h-4 text-gyned-blue group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — Featured Projects */}
      <section className="py-14 sm:py-18 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-9 sm:mb-12 gap-4">
            <div>
              <span className="text-[11px] font-bold text-gyned-blue uppercase tracking-[0.15em]">Turning Commitment into Action</span>
              <h2 className="text-[clamp(1.875rem,3.3vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.12] text-deep-charcoal mt-2 font-heading">Featured Development Projects</h2>
            </div>
            <button
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 bg-blue-50 text-gyned-blue hover:bg-blue-100 px-5 py-2.5 rounded-lg font-bold text-sm transition-colors self-start"
            >
              <span>View All Projects ({INITIAL_PROJECTS.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {INITIAL_PROJECTS.map((proj) => (
              <div key={proj.id} className="bg-cloud-white rounded-xl overflow-hidden border border-slate-200 flex flex-col justify-between hover:shadow-lg transition-shadow">
                <div>
                  <div className="relative h-52">
                    <img src={proj.featuredImage} alt={proj.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 right-3 bg-gyned-navy text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">
                      {proj.status}
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-bold text-gyned-blue uppercase tracking-wider">{proj.reference}</span>
                    <h3 className="font-bold text-lg tracking-[-0.02em] leading-snug text-gyned-navy font-heading mt-1">{proj.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 font-medium">{proj.geographicalCoverage}</p>
                    <p className="text-slate-600 text-[14px] mt-3 line-clamp-3">{proj.overview}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2 border-t border-slate-200/60 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">{proj.fundingInfo}</span>
                  <button onClick={() => onNavigate('projects')} className="text-xs font-bold text-gyned-blue hover:underline flex items-center gap-1">
                    <span>Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — Stories of Change */}
      <section className="py-14 sm:py-18 lg:py-20 bg-cloud-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-[11px] font-bold text-gyned-blue uppercase tracking-[0.15em]">Real People. Meaningful Impact.</span>
            <h2 className="text-[clamp(1.875rem,3.3vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.12] text-deep-charcoal mt-2 font-heading">Stories of Change</h2>
            <p className="text-slate-600 mt-3 text-base">Read how our youth empowerment and entrepreneurship programmes have transformed lives and communities across Africa.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {INITIAL_STORIES.map((story) => (
              <div key={story.id} className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm flex flex-col md:flex-row">
                <div className="md:w-1/2 relative h-64 md:h-auto">
                  <img src={story.image} alt={story.beneficiaryName} className="w-full h-full object-cover" />
                </div>
                <div className="md:w-1/2 p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-gyned-blue uppercase tracking-wider">{story.community}</span>
                    <h3 className="text-xl font-bold tracking-[-0.025em] leading-snug text-gyned-navy font-heading mt-1">{story.title}</h3>
                    <p className="text-slate-600 text-[14px] mt-3 line-clamp-3 leading-relaxed">{story.summary}</p>
                    <blockquote className="mt-4 text-xs italic text-slate-500 border-l-2 border-gyned-blue pl-3">
                      "{story.quote}"
                    </blockquote>
                  </div>
                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">{story.beneficiaryName}</span>
                    <button onClick={() => onNavigate('stories-of-change')} className="text-xs font-bold text-gyned-blue hover:underline">
                      Read Full Story →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — Our Partners */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 text-center">
          <span className="text-[11px] font-bold text-gyned-blue uppercase tracking-[0.15em]">Stronger Through Partnership</span>
          <h2 className="text-[clamp(1.5rem,2.8vw,2.125rem)] font-extrabold tracking-[-0.03em] leading-[1.15] text-slate-900 mt-1 mb-10 font-heading">Our Institutional Partners & Donors</h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
            {INITIAL_PARTNERS.map(partner => (
              <div key={partner.id} className="p-6 rounded-xl bg-cloud-white border border-slate-100 flex flex-col items-center justify-center gap-2 hover:shadow-md transition-shadow">
                <span className="font-bold text-gyned-navy text-sm text-center font-heading">{partner.name}</span>
                <span className="text-[10px] bg-blue-100 text-gyned-blue font-bold px-2 py-0.5 rounded uppercase">{partner.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13 — Latest News and Insights */}
      <section className="py-14 sm:py-18 lg:py-20 bg-cloud-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-9 sm:mb-12 gap-4">
            <div>
              <span className="text-[11px] font-bold text-gyned-blue uppercase tracking-[0.15em]">Newsroom & Press</span>
              <h2 className="text-[clamp(1.875rem,3.3vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.12] text-deep-charcoal mt-2 font-heading">News, Perspectives and Progress</h2>
            </div>
            <button
              onClick={() => onNavigate('newsroom')}
              className="inline-flex items-center gap-2 bg-blue-50 text-gyned-blue hover:bg-blue-100 px-5 py-2.5 rounded-lg font-bold text-sm transition-colors self-start"
            >
              <span>Explore Newsroom ({INITIAL_NEWS.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {INITIAL_NEWS.map((news) => (
              <div key={news.id} className="bg-white rounded-xl overflow-hidden border border-slate-200 flex flex-col justify-between hover:shadow-lg transition-all">
                <div>
                  <div className="relative h-52">
                    <img src={news.featuredImage} alt={news.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 bg-gyned-blue text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">
                      {news.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-xs text-slate-400 font-medium">{news.publishedAt}</span>
                    <h3 className="font-bold text-lg tracking-[-0.02em] leading-snug text-gyned-navy font-heading mt-1 line-clamp-2">{news.title}</h3>
                    <p className="text-slate-600 text-[14px] mt-3 line-clamp-3">{news.summary}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">{news.author}</span>
                  <button onClick={() => onNavigate('newsroom')} className="text-xs font-bold text-gyned-blue hover:underline flex items-center gap-1">
                    <span>Read Article</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 15 & 16 — Get Involved & Newsletter */}
      <section className="py-14 sm:py-18 lg:py-20 bg-deep-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="flex flex-col gap-6">
            <span className="text-[11px] font-bold text-blue-300 uppercase tracking-[0.15em]">Get Involved</span>
            <h2 className="text-[clamp(1.875rem,3.3vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.12] font-heading">Together, We Can Create Lasting Change.</h2>
            <p className="text-slate-300 leading-relaxed">
              Whether you are a donor, development institution, corporate partner, volunteer, or passionate young leader, there are numerous ways to join our mission across Africa.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button onClick={() => onNavigate('become-partner')} className="bg-gyned-blue hover:bg-deep-blue text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md">
                Become a Partner
              </button>
              <button onClick={() => onNavigate('volunteer')} className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3 rounded-xl transition-all border border-white/20">
                Volunteer With Us
              </button>
              <button onClick={() => onNavigate('donate')} className="bg-growth-green hover:bg-green-600 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md">
                Support Our Work
              </button>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md">
            <h3 className="text-2xl font-extrabold tracking-[-0.025em] leading-tight font-heading mb-2">Stay Connected. Stay Inspired.</h3>
            <p className="text-slate-300 text-sm mb-6">Receive quarterly impact reports, policy briefs, and updates on GYNED programmes across Africa.</p>
            
            <form onSubmit={(e) => { e.preventDefault(); alert('Newsletter is not connected. No information has been submitted.'); }} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-slate-400 text-sm outline-none focus:border-blue-400 flex-grow"
              />
              <button type="submit" className="bg-gyned-blue hover:bg-deep-blue text-white font-bold px-6 py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                <span>Subscribe</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
            <p className="text-[11px] text-slate-400 mt-3">We respect your privacy. You can unsubscribe at any time.</p>
          </div>

        </div>
      </section>

    </div>
  );
};
