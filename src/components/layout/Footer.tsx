import React from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight, Facebook, Globe, MapPin, Heart, Mail } from 'lucide-react';
import { Logo } from '../branding/Logo';
import { brand } from '../../config/brand';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const groups = [
  { title: 'Who we are', links: [
    ['about', 'About GYNED'], ['mission', 'Mission & Values'], ['leadership', 'Governance & Leadership'], ['strategic-plan', 'Strategic Plan'], ['partners', 'Our Partners'],
  ] },
  { title: 'Our work', links: [
    ['programmes', 'Our Programmes'], ['projects', 'Featured Projects'], ['where-we-work', 'Where We Work'], ['impact-overview', 'Impact & Results'], ['newsroom', 'Newsroom'],
  ] },
  { title: 'Get involved', links: [
    ['become-partner', 'Become a Partner'], ['volunteer', 'Volunteer'], ['membership', 'Become a Member'], ['careers', 'Careers & Internships'], ['opportunities', 'Opportunities'],
  ] },
];
const legal = [
  ['privacy', 'Privacy Policy'], ['terms', 'Terms of Use'], ['safeguarding', 'Safeguarding'], ['accessibility', 'Accessibility'], ['report-concern', 'Report a Concern'],
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-deep-charcoal text-white">
      <div className="border-t-[3px] border-gyned-blue">
        <div className="gyned-container flex flex-col gap-6 border-b border-white/15 py-9 sm:py-11 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.17em] text-blue-200"><span className="size-1.5 rounded-full bg-growth-green" aria-hidden="true" /> Local action. Global impact.</p>
            <h2 className="mt-3 font-heading text-[clamp(1.65rem,3.5vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.035em]">Let's build a better future, together.</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">Connect with GYNED and explore ways to support youth empowerment and inclusive development.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => onNavigate('become-partner')} className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-bold text-deep-charcoal transition-colors hover:bg-light-blue">Partner with us <ArrowUpRight aria-hidden="true" className="size-4 text-gyned-blue" /></button>
            <button type="button" onClick={() => onNavigate('donate')} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gyned-blue px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-deep-blue"><Heart aria-hidden="true" className="size-4" /> Support our work</button>
          </div>
        </div>
      </div>
      <div className="gyned-container py-11 lg:py-14">
        <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-12">
          <div className="min-w-0 sm:col-span-2 lg:col-span-4">
            <Logo variant="footer" onClick={() => onNavigate('home')} className="max-w-[260px]" />
            <p className="mt-5 max-w-sm font-heading text-lg font-bold leading-snug tracking-tight">Empowering People. Transforming Communities. Shaping the Future.</p>
            <p className="mt-3 max-w-sm text-sm leading-[1.8] text-slate-300">The Global Youth Network for Empowerment and Development is rooted in Sierra Leone, advancing youth empowerment, inclusive opportunities and sustainable development.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={brand.facebook} target="_blank" rel="noopener noreferrer" aria-label="GYNED on Facebook (opens in a new tab)" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-3.5 text-xs font-semibold text-white hover:bg-white/10"><Facebook aria-hidden="true" className="size-4" /> Facebook <ArrowUpRight aria-hidden="true" className="size-3" /></a>
              <button type="button" onClick={() => onNavigate('where-we-work')} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-3.5 text-xs font-semibold text-white hover:bg-white/10"><Globe aria-hidden="true" className="size-4" /> Global network</button>
            </div>
          </div>
          {groups.map(group => (
            <nav key={group.title} aria-label={group.title + ' footer links'} className="min-w-0 lg:col-span-2">
              <h3 className="font-heading text-base font-bold tracking-tight text-white">{group.title}</h3>
              <div aria-hidden="true" className="mb-4 mt-3 h-[2px] w-7 bg-growth-green" />
              <ul className="space-y-1">
                {group.links.map(([route, label]) => <li key={route}><button type="button" onClick={() => onNavigate(route)} className="group flex min-h-9 items-center gap-1.5 py-1.5 text-left text-sm leading-snug text-slate-300 transition-colors hover:text-white"><span>{label}</span><ArrowUpRight aria-hidden="true" className="size-3 shrink-0 text-blue-200 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" /></button></li>)}
              </ul>
            </nav>
          ))}
          <div className="min-w-0 lg:col-span-2">
            <h3 className="font-heading text-base font-bold tracking-tight text-white">Connect with us</h3>
            <div aria-hidden="true" className="mb-4 mt-3 h-[2px] w-7 bg-growth-green" />
            <div className="flex items-start gap-2 text-sm leading-relaxed text-slate-300"><MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-200" /><span>Sierra Leone</span></div>
            <button type="button" onClick={() => onNavigate('contact')} className="mt-3 inline-flex min-h-11 items-center gap-2 text-left text-sm font-semibold text-white hover:text-blue-200"><Mail aria-hidden="true" className="size-4 shrink-0 text-blue-200" /> Contact GYNED <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" /></button>
            <button type="button" onClick={() => onNavigate('publications')} className="block min-h-9 text-left text-sm text-slate-300 hover:text-white">Reports & publications</button>
            <button type="button" onClick={() => onNavigate('resources')} className="block min-h-9 text-left text-sm text-slate-300 hover:text-white">Resource library</button>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 bg-black/10">
        <div className="gyned-container py-5 sm:py-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-sm text-xs leading-relaxed text-slate-300">© {new Date().getFullYear()} GYNED. All rights reserved.</p>
            <nav aria-label="Policies and accountability" className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {legal.map(([route,label]) => <button type="button" key={route} onClick={() => onNavigate(route)} className={'min-h-8 text-left text-xs transition-colors hover:underline underline-offset-4 ' + (route === 'report-concern' ? 'font-semibold text-blue-200' : 'text-slate-300 hover:text-white')}>{label}</button>)}
            </nav>
            <button type="button" onClick={() => window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})} aria-label="Back to top" className="inline-flex min-h-10 items-center gap-2 self-start rounded-full border border-white/25 px-3 text-xs font-semibold hover:bg-white/10 lg:self-auto">Back to top <ArrowUp aria-hidden="true" className="size-4" /></button>
          </div>
        </div>
      </div>
    </footer>
  );
};
