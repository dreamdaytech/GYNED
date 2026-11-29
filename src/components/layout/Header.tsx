import React, { useState } from 'react';
import { Search, Menu, X, ChevronDown, Heart, ArrowRight } from 'lucide-react';
import { Logo } from '../branding/Logo';

interface HeaderProps {
  activePage: string;
  onNavigate: (page: string) => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate, onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navItems = [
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
        { id: 'strategic-plan', label: 'Strategic Plan 2030' },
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
        { id: 'africa-overview', label: 'Africa Operations' },
        { id: 'country-directory', label: 'Country Offices' },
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

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Logo onClick={() => onNavigate('home')} />

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.id}
                className="relative group"
                onMouseEnter={() => item.children && setActiveDropdown(item.id)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => !item.children && onNavigate(item.id)}
                  className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                    activePage === item.id || (item.children && item.children.some(c => c.id === activePage))
                      ? 'text-gyned-blue bg-blue-50/80'
                      : 'text-slate-700 hover:text-gyned-blue hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.children && <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />}
                </button>

                {/* Dropdown Menu */}
                {item.children && activeDropdown === item.id && (
                  <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl py-2 border border-slate-100 animate-fadeIn z-50">
                    {item.children.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => {
                          onNavigate(child.id);
                          setActiveDropdown(null);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-xs font-medium hover:bg-blue-50 hover:text-gyned-blue transition-colors flex items-center justify-between group/item ${
                          activePage === child.id ? 'text-gyned-blue font-bold bg-blue-50/50' : 'text-slate-600'
                        }`}
                      >
                        <span>{child.label}</span>
                        <ArrowRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 transition-opacity text-gyned-blue" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenSearch}
              className="p-2.5 text-slate-600 hover:text-gyned-blue hover:bg-slate-100 rounded-full transition-colors"
              title="Global Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => onNavigate('donate')}
              className="hidden sm:flex items-center gap-2 bg-gyned-blue hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-md hover:shadow-lg transition-all"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Donate</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2.5 text-slate-700 hover:bg-slate-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 px-4 py-6 max-h-[80vh] overflow-y-auto shadow-2xl">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <div key={item.id} className="flex flex-col">
                <button
                  onClick={() => {
                    if (!item.children) {
                      onNavigate(item.id);
                      setMobileMenuOpen(false);
                    } else {
                      setActiveDropdown(activeDropdown === item.id ? null : item.id);
                    }
                  }}
                  className="flex items-center justify-between py-2.5 px-3 text-left font-bold text-slate-800 hover:bg-slate-100 rounded-lg text-sm"
                >
                  <span>{item.label}</span>
                  {item.children && <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === item.id ? 'rotate-180' : ''}`} />}
                </button>

                {item.children && activeDropdown === item.id && (
                  <div className="flex flex-col pl-4 gap-1 mt-1 border-l-2 border-gyned-blue ml-2">
                    {item.children.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => {
                          onNavigate(child.id);
                          setMobileMenuOpen(false);
                          setActiveDropdown(null);
                        }}
                        className="text-left py-2 px-3 text-xs font-medium text-slate-600 hover:text-gyned-blue hover:bg-blue-50 rounded-md"
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => { onNavigate('donate'); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 bg-gyned-blue text-white py-3 rounded-lg font-bold text-sm shadow"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Donate to GYNED</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
