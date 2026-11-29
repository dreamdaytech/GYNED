import React, { useEffect, useRef, useState } from 'react';
import { Globe, Languages, ShieldCheck, ChevronDown, Check } from 'lucide-react';
import type { Country } from '../../types';

interface TopUtilityBarProps {
  countries: Country[];
  selectedCountry: Country | null;
  onSelectCountry: (country: Country | null) => void;
  onOpenAdmin: () => void;
  currentLanguage: string;
  onSelectLanguage: (lang: string) => void;
}

export const TopUtilityBar: React.FC<TopUtilityBarProps> = ({ countries, selectedCountry, onSelectCountry, onOpenAdmin, currentLanguage, onSelectLanguage }) => {
  const [open, setOpen] = useState<'country' | 'language' | null>(null);
  const bar = useRef<HTMLDivElement>(null);
  const countryTrigger = useRef<HTMLButtonElement>(null);
  const languageTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const outside = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setOpen(null); };
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape' && open) { setOpen(null); (open === 'country' ? countryTrigger : languageTrigger).current?.focus(); } };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [open]);
  const trigger = 'inline-flex min-h-10 items-center gap-1.5 rounded-md px-2 text-[11px] sm:text-xs font-medium text-white hover:bg-white/10';
  const option = 'flex min-h-11 w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm hover:bg-light-blue hover:text-gyned-blue';
  return (
    <div ref={bar} className="relative z-50 bg-deep-blue text-white">
      <div className="gyned-container flex min-h-10 flex-wrap items-center justify-between gap-x-4">
        <p className="hidden items-center gap-2 text-[11px] font-medium tracking-wide md:flex"><span className="size-1.5 rounded-full bg-growth-green" aria-hidden="true" /> Local action. Global impact.</p>
        <div className="ml-auto flex min-w-0 flex-wrap items-center justify-end gap-x-1 sm:gap-x-3">
          <div className="sm:relative">
            <button ref={countryTrigger} type="button" onClick={() => setOpen(v => v === 'country' ? null : 'country')} aria-expanded={open === 'country'} aria-controls="gyned-country-options" className={trigger}><Globe aria-hidden="true" className="size-3.5 shrink-0 text-blue-200" /><span className="max-w-[130px] truncate sm:max-w-none">{selectedCountry ? selectedCountry.flag + ' ' + selectedCountry.name : 'Global website'}</span><ChevronDown aria-hidden="true" className="size-3 shrink-0" /></button>
            {open === 'country' && <div id="gyned-country-options" className="absolute inset-x-4 top-full z-50 mt-1 sm:left-auto sm:right-0 sm:w-56 rounded-lg border border-soft-grey bg-white p-2 text-deep-charcoal shadow-xl">
              <button type="button" onClick={() => { onSelectCountry(null); setOpen(null); }} className={option}><span>Global portal</span>{!selectedCountry && <Check aria-hidden="true" className="size-4 text-gyned-blue" />}</button>
              {countries.map(c => <button key={c.id} type="button" onClick={() => { onSelectCountry(c); setOpen(null); }} className={option}><span>{c.flag} {c.name}</span>{selectedCountry?.id === c.id && <Check aria-hidden="true" className="size-4 text-gyned-blue" />}</button>)}
              {!countries.length && <p className="px-3 py-2 text-xs leading-relaxed text-slate-grey">Country pages will be listed when approved.</p>}
            </div>}
          </div>
          <div className="border-l border-white/20 pl-1 sm:relative sm:pl-2">
            <button ref={languageTrigger} type="button" onClick={() => setOpen(v => v === 'language' ? null : 'language')} aria-expanded={open === 'language'} aria-controls="gyned-language-options" className={trigger}><Languages aria-hidden="true" className="size-3.5 text-blue-200" /><span>{currentLanguage === 'fr' ? 'Français' : currentLanguage === 'pt' ? 'Português' : 'English'}</span><ChevronDown aria-hidden="true" className="size-3" /></button>
            {open === 'language' && <div id="gyned-language-options" className="absolute inset-x-4 top-full z-50 mt-1 sm:left-auto sm:right-0 sm:w-44 rounded-lg border border-soft-grey bg-white p-2 text-deep-charcoal shadow-xl">
              <button type="button" onClick={() => { onSelectLanguage('en'); setOpen(null); }} className={option}>English {currentLanguage === 'en' && <Check aria-hidden="true" className="size-4 text-gyned-blue" />}</button>
              <button type="button" disabled className="min-h-10 w-full px-3 text-left text-xs text-slate-grey">Français — planned</button>
              <button type="button" disabled className="min-h-10 w-full px-3 text-left text-xs text-slate-grey">Português — planned</button>
            </div>}
          </div>
          {import.meta.env.DEV && <button type="button" onClick={() => { setOpen(null); onOpenAdmin(); }} title="Local design preview only" className="inline-flex min-h-10 items-center gap-1.5 px-2 text-[11px] font-semibold text-white hover:underline"><ShieldCheck aria-hidden="true" className="size-3.5 text-growth-green" /><span>Admin preview</span></button>}
        </div>
      </div>
    </div>
  );
};
