import React, { useEffect, useRef, useState } from 'react';
import { Search, Menu, X, ChevronDown, Heart, ArrowUpRight, ArrowRight } from 'lucide-react';
import { Logo } from '../branding/Logo';

interface HeaderProps {
  activePage: string;
  onNavigate: (page: string) => void;
  onOpenSearch: () => void;
}

interface NavItem { id: string; label: string; route?: string; children?: NavItem[]; }

const navItems: NavItem[] = [
    { id: 'home', label: 'Home' },
    {
      id: 'who-we-are',
      label: 'Who We Are',
      children: [
        { id: 'about', label: 'About GYNED' },
        { id: 'history', label: 'Our History' },
        { id: 'mission', label: 'Mission, Vision & Values' },
        { id: 'founder', label: "Founder's Message" },
        { id: 'leadership', label: 'Governance & Leadership' },
        { id: 'team', label: 'Our Team' },
        { id: 'strategic-plan', label: 'Strategic Plan' },
        { id: 'partners', label: 'Our Partners' },
      ]
    },
    {
      id: 'what-we-do',
      label: 'What We Do',
      children: [
        { id: 'programmes', label: 'Our Programmes' },
        { id: 'projects', label: 'Our Projects' },
        { id: 'thematic-areas', label: 'Thematic Focus Areas' },
        { id: 'approach', label: 'Development Approach' },
        { id: 'sdgs', label: 'Sustainable Development Goals' },
      ]
    },
    {
      id: 'where-we-work',
      label: 'Where We Work',
      children: [
        { id: 'where-we-work', label: 'Global Overview' },
        { id: 'africa-overview', label: 'Africa Operations', route: 'where-we-work' },
        { id: 'country-directory', label: 'Country Offices', route: 'where-we-work' },
      ]
    },
    {
      id: 'our-impact',
      label: 'Our Impact',
      children: [
        { id: 'impact-overview', label: 'Impact Overview' },
        { id: 'achievements', label: 'Results & Achievements' },
        { id: 'stories-of-change', label: 'Stories of Change' },
        { id: 'annual-reports', label: 'Annual Reports' },
        { id: 'monitoring', label: 'Monitoring & Evaluation' },
      ]
    },
    {
      id: 'insights',
      label: 'Insights & Resources',
      children: [
        { id: 'newsroom', label: 'Newsroom' },
        { id: 'events', label: 'Events' },
        { id: 'publications', label: 'Research & Publications' },
        { id: 'resources', label: 'Resource Library' },
        { id: 'media-gallery', label: 'Media Gallery' },
      ]
    },
    {
      id: 'get-involved',
      label: 'Get Involved',
      children: [
        { id: 'become-partner', label: 'Become a Partner' },
        { id: 'volunteer', label: 'Volunteer' },
        { id: 'membership', label: 'Become a Member' },
        { id: 'careers', label: 'Careers & Internships' },
        { id: 'opportunities', label: 'Calls for Applications' },
        { id: 'tenders', label: 'Tenders & Procurement' },
      ]
    }
  ];


const descriptions: Record<string, string> = {
  'who-we-are': 'Discover our identity, values and the people behind our work.',
  'what-we-do': 'Explore our programmes, projects and development priorities.',
  'where-we-work': 'Discover our roots and international vision.',
  'our-impact': 'Explore results, stories and organizational reporting.',
  insights: 'Find public updates, publications and resources.',
  'get-involved': 'Find meaningful ways to collaborate and contribute.',
};

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate, onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const desktopTriggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const navigate = (route: string) => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    onNavigate(route);
  };
  const search = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    onOpenSearch();
  };
  const isActive = (item: NavItem) => activePage === item.id || (item.id === 'where-we-work' && activePage === 'country-detail') || !!item.children?.some(c => c.id === activePage);
  useEffect(() => { setMobileMenuOpen(false); setActiveDropdown(null); }, [activePage]);
  useEffect(() => {
    const onPointer = (e: PointerEvent) => { if (!headerRef.current?.contains(e.target as Node)) { setMobileMenuOpen(false); setActiveDropdown(null); } };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (mobileMenuOpen) { setMobileMenuOpen(false); setActiveDropdown(null); mobileToggle.current?.focus(); }
      else if (activeDropdown) { setActiveDropdown(null); desktopTriggers.current[activeDropdown]?.focus(); }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onPointer); document.removeEventListener('keydown', onKey); };
  }, [activeDropdown, mobileMenuOpen]);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const reset = () => { setMobileMenuOpen(false); setActiveDropdown(null); };
    query.addEventListener('change', reset);
    return () => query.removeEventListener('change', reset);
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 bg-white border-b border-soft-grey shadow-[0_4px_20px_rgba(21,35,57,0.06)]">
      <div className="gyned-container flex min-h-[74px] items-center justify-between gap-3 lg:min-h-[84px]">
        <div className="flex min-w-0 items-center gap-2">
          <Logo onClick={() => navigate('home')} className="sm:max-w-[290px]" />
          <span className="sm:hidden font-heading text-xl font-extrabold tracking-tight text-gyned-navy">GYNED</span>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button type="button" onClick={search} aria-label="Search GYNED website" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-soft-grey px-3 text-deep-charcoal transition-colors hover:border-gyned-blue hover:text-gyned-blue">
            <Search aria-hidden="true" className="size-[18px]" /><span className="hidden sm:inline text-sm font-medium">Search</span>
          </button>
          <button type="button" onClick={() => navigate('donate')} className="hidden sm:inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gyned-blue px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-deep-blue">
            <Heart aria-hidden="true" className="size-4" /> Donate <ArrowUpRight aria-hidden="true" className="size-4" />
          </button>
          <button ref={mobileToggle} type="button" onClick={() => { setMobileMenuOpen(v => !v); setActiveDropdown(null); }} aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileMenuOpen} aria-controls="gyned-mobile-navigation" className="inline-flex size-11 items-center justify-center rounded-full bg-light-blue text-deep-blue hover:bg-blue-100 lg:hidden">
            {mobileMenuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      <div className="hidden border-t border-soft-grey lg:block">
        <nav aria-label="Main navigation" className="gyned-container relative flex items-stretch justify-between gap-1">
          {navItems.map(item => (
            <div key={item.id} className="flex items-stretch">
              <button ref={el => { desktopTriggers.current[item.id] = el; }} type="button" onClick={() => item.children ? setActiveDropdown(v => v === item.id ? null : item.id) : navigate(item.id)} aria-current={!item.children && activePage === item.id ? 'page' : undefined} aria-expanded={item.children ? activeDropdown === item.id : undefined} aria-controls={item.children ? 'gyned-nav-' + item.id : undefined} className={'flex min-h-[51px] items-center gap-1.5 border-b-[3px] px-2 xl:px-3 pt-[3px] text-[13px] xl:text-sm font-semibold whitespace-nowrap transition-colors ' + (isActive(item) || activeDropdown === item.id ? 'border-gyned-blue text-gyned-blue' : 'border-transparent text-deep-charcoal hover:text-gyned-blue hover:border-soft-grey')}>
                {item.label}{item.children && <ChevronDown aria-hidden="true" className={'size-3.5 shrink-0 transition-transform ' + (activeDropdown === item.id ? 'rotate-180' : '')} />}
              </button>
              {item.children && activeDropdown === item.id && <div id={'gyned-nav-' + item.id} className="absolute inset-x-0 top-full z-50 px-4 xl:px-8">
                <div className="grid grid-cols-[0.8fr_1.7fr] overflow-hidden rounded-b-xl border border-soft-grey border-t-2 border-t-gyned-blue bg-white shadow-xl">
                  <div className="bg-light-blue p-7">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-gyned-blue">Explore GYNED</span>
                    <p className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-deep-charcoal">{item.label}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-grey">{descriptions[item.id]}</p>
                  </div>
                  <div className="grid grid-cols-2 content-start gap-x-4 gap-y-1 p-5">
                    {item.children.map(child => <button key={child.id} type="button" onClick={() => navigate(child.route ?? child.id)} aria-current={activePage === child.id ? 'page' : undefined} className={'group flex min-h-11 items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ' + (activePage === child.id ? 'bg-light-blue text-gyned-blue' : 'text-deep-charcoal hover:bg-cloud-white hover:text-gyned-blue')}>
                      <span>{child.label}</span><ArrowRight aria-hidden="true" className="size-3.5 shrink-0 text-gyned-blue" />
                    </button>)}
                  </div>
                </div>
              </div>}
            </div>
          ))}
        </nav>
      </div>

      {mobileMenuOpen && <nav id="gyned-mobile-navigation" aria-label="Mobile navigation" className="max-h-[min(65dvh,560px)] overflow-y-auto overscroll-contain border-t border-soft-grey bg-white lg:hidden">
        <div className="gyned-container py-3 pb-6">
          {navItems.map(item => <div key={item.id} className="border-b border-soft-grey">
            <button type="button" onClick={() => item.children ? setActiveDropdown(v => v === item.id ? null : item.id) : navigate(item.id)} aria-expanded={item.children ? activeDropdown === item.id : undefined} aria-controls={item.children ? 'gyned-mobile-' + item.id : undefined} aria-current={!item.children && activePage === item.id ? 'page' : undefined} className={'flex min-h-12 w-full items-center justify-between gap-3 text-left font-heading text-base font-bold ' + (isActive(item) ? 'text-gyned-blue' : 'text-deep-charcoal')}>
              {item.label}{item.children && <ChevronDown aria-hidden="true" className={'size-4 shrink-0 transition-transform ' + (activeDropdown === item.id ? 'rotate-180' : '')} />}
            </button>
            {item.children && activeDropdown === item.id && <div id={'gyned-mobile-' + item.id} className="mb-3 ml-1 border-l-2 border-gyned-blue pl-3">
              {item.children.map(child => <button key={child.id} type="button" onClick={() => navigate(child.route ?? child.id)} aria-current={activePage === child.id ? 'page' : undefined} className="flex min-h-11 w-full items-center justify-between gap-2 rounded-md px-2 text-left text-sm text-slate-grey hover:bg-light-blue hover:text-gyned-blue"><span>{child.label}</span><ArrowRight aria-hidden="true" className="size-3.5 shrink-0" /></button>)}
            </div>}
          </div>)}
          <button type="button" onClick={() => navigate('donate')} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gyned-blue px-4 text-sm font-bold text-white hover:bg-deep-blue"><Heart aria-hidden="true" className="size-4" /> Donate to GYNED <ArrowUpRight aria-hidden="true" className="size-4" /></button>
        </div>
      </nav>}
    </header>
  );
};
