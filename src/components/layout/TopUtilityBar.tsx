import React from 'react';
import { Globe, Phone, Mail, ShieldCheck, ChevronDown } from 'lucide-react';
import { Country } from '../../types';

interface TopUtilityBarProps {
  countries: Country[];
  selectedCountry: Country | null;
  onSelectCountry: (country: Country | null) => void;
  onOpenAdmin: () => void;
  currentLanguage: string;
  onSelectLanguage: (lang: string) => void;
}

export const TopUtilityBar: React.FC<TopUtilityBarProps> = ({
  countries,
  selectedCountry,
  onSelectCountry,
  onOpenAdmin,
  currentLanguage,
  onSelectLanguage
}) => {
  const [showCountryDropdown, setShowCountryDropdown] = React.useState(false);
  const [showLangDropdown, setShowLangDropdown] = React.useState(false);

  return (
    <div className="bg-[#0467B0] text-white text-xs py-2 px-4 sm:px-8 border-b border-blue-600">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="w-2 h-2 rounded-full bg-growth-green animate-pulse"></span>
            <span>International Headquarters: Freetown, Sierra Leone</span>
          </div>
          <a href="mailto:info@gyned.org" className="hidden md:flex items-center gap-1 hover:text-blue-200 transition-colors">
            <Mail className="w-3.5 h-3.5" />
            <span>info@gyned.org</span>
          </a>
          <a href="tel:+23276000000" className="hidden lg:flex items-center gap-1 hover:text-blue-200 transition-colors">
            <Phone className="w-3.5 h-3.5" />
            <span>+232 76 000 000</span>
          </a>
        </div>

        <div className="flex items-center gap-4">
          {/* Country Selector */}
          <div className="relative">
            <button
              onClick={() => { setShowCountryDropdown(!showCountryDropdown); setShowLangDropdown(false); }}
              className="flex items-center gap-1.5 bg-blue-800/60 hover:bg-blue-800 px-2.5 py-1 rounded text-white font-medium transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-blue-300" />
              <span>{selectedCountry ? `${selectedCountry.flag} ${selectedCountry.name}` : 'Global Website'}</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {showCountryDropdown && (
              <div className="absolute right-0 mt-1 w-56 bg-white text-slate-800 rounded-lg shadow-xl py-1 z-50 border border-slate-200">
                <button
                  onClick={() => { onSelectCountry(null); setShowCountryDropdown(false); }}
                  className="w-full text-left px-3.5 py-2 hover:bg-slate-100 font-medium text-xs border-b border-slate-100 flex items-center justify-between"
                >
                  <span>🌐 Global International Portal</span>
                  {!selectedCountry && <span className="text-gyned-blue font-bold">✓</span>}
                </button>
                {countries.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => { onSelectCountry(c); setShowCountryDropdown(false); }}
                    className="w-full text-left px-3.5 py-2 hover:bg-slate-100 text-xs flex items-center justify-between"
                  >
                    <span>{c.flag} {c.name}</span>
                    {selectedCountry?.id === c.id && <span className="text-gyned-blue font-bold">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => { setShowLangDropdown(!showLangDropdown); setShowCountryDropdown(false); }}
              className="flex items-center gap-1 bg-blue-800/60 hover:bg-blue-800 px-2.5 py-1 rounded text-white font-medium transition-colors"
            >
              <span>{currentLanguage === 'en' ? 'English' : currentLanguage === 'fr' ? 'Français' : 'Português'}</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {showLangDropdown && (
              <div className="absolute right-0 mt-1 w-36 bg-white text-slate-800 rounded-lg shadow-xl py-1 z-50 border border-slate-200">
                <button onClick={() => { onSelectLanguage('en'); setShowLangDropdown(false); }} className="w-full text-left px-3 py-1.5 hover:bg-slate-100 text-xs font-medium">
                  English {currentLanguage === 'en' && '✓'}
                </button>
                <button onClick={() => { onSelectLanguage('fr'); setShowLangDropdown(false); }} className="w-full text-left px-3 py-1.5 hover:bg-slate-100 text-xs font-medium">
                  Français {currentLanguage === 'fr' && '✓'}
                </button>
                <button onClick={() => { onSelectLanguage('pt'); setShowLangDropdown(false); }} className="w-full text-left px-3 py-1.5 hover:bg-slate-100 text-xs font-medium">
                  Português {currentLanguage === 'pt' && '✓'}
                </button>
              </div>
            )}
          </div>

          {/* Admin Portal Toggle */}
          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-1 bg-growth-green hover:bg-green-600 text-white px-2.5 py-1 rounded font-semibold transition-colors shadow-sm"
            title="Secure Administration Dashboard"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
};
