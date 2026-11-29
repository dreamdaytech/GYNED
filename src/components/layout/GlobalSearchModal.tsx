import React, { useEffect, useRef, useState } from 'react';
import { Search, X, ArrowUpRight, FileText, Globe, BookOpen, Briefcase } from 'lucide-react';
import { INITIAL_PROGRAMMES, INITIAL_PROJECTS, INITIAL_NEWS, INITIAL_COUNTRIES } from '../../data/mockData';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const q = query.trim().toLowerCase();
  const match = (...values: string[]) => values.some(value => value.toLowerCase().includes(q));
  const groups = [
    { label: 'Countries', Icon: Globe, page: 'where-we-work', records: INITIAL_COUNTRIES.filter(c => match(c.name, c.overview)).map(c => ({ id: c.id, title: c.name, summary: c.overview })) },
    { label: 'Programmes', Icon: BookOpen, page: 'programmes', records: INITIAL_PROGRAMMES.filter(p => match(p.title, p.shortDescription)).map(p => ({ id: p.id, title: p.title, summary: p.shortDescription })) },
    { label: 'Projects', Icon: Briefcase, page: 'projects', records: INITIAL_PROJECTS.filter(p => match(p.title, p.overview)).map(p => ({ id: p.id, title: p.title, summary: p.overview })) },
    { label: 'Newsroom', Icon: FileText, page: 'newsroom', records: INITIAL_NEWS.filter(n => match(n.title, n.summary)).map(n => ({ id: n.id, title: n.title, summary: n.summary })) },
  ];
  const total = q ? groups.reduce((sum, group) => sum + group.records.length, 0) : 0;

  return (
    <dialog ref={dialogRef} aria-labelledby="gyned-search-title" onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === e.currentTarget) onClose(); }} className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-3xl max-h-[min(86dvh,760px)] overflow-hidden rounded-xl border border-soft-grey bg-white p-0 text-deep-charcoal shadow-xl backdrop:bg-deep-charcoal/70">
      <div className="flex max-h-[min(86dvh,760px)] flex-col">
        <div className="border-b border-soft-grey px-5 pt-5 pb-4 sm:px-7">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gyned-blue">Explore GYNED</p>
              <h2 id="gyned-search-title" className="mt-1 font-heading text-2xl font-extrabold tracking-tight">Search our website</h2>
            </div>
            <button type="button" onClick={onClose} aria-label="Close search" className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-soft-grey text-deep-charcoal hover:bg-light-blue hover:text-gyned-blue"><X aria-hidden="true" className="size-5" /></button>
          </div>
          <div className="mt-4 flex min-h-12 items-center gap-3 rounded-lg border border-soft-grey bg-cloud-white px-3 focus-within:border-gyned-blue focus-within:ring-2 focus-within:ring-gyned-blue/20">
            <Search aria-hidden="true" className="size-5 shrink-0 text-gyned-blue" />
            <input ref={inputRef} type="search" aria-label="Search programmes, projects, countries and news" placeholder="Search programmes, projects, countries and news…" value={query} onChange={e => setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent py-3 text-sm sm:text-base text-deep-charcoal placeholder:text-slate-grey focus:outline-none" />
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
          {!q ? (
            <div className="py-8 text-center"><Search aria-hidden="true" className="mx-auto size-10 text-gyned-blue/50" /><p className="mt-4 font-heading text-lg font-bold">What are you looking for?</p><p className="mt-2 text-sm text-slate-grey">Enter a keyword to explore available GYNED records.</p></div>
          ) : total === 0 ? (
            <div className="py-8 text-center"><p className="font-heading text-lg font-bold break-words">No matching records</p><p className="mt-2 text-sm leading-relaxed text-slate-grey">Try another keyword. Approved content will become searchable as it is added.</p></div>
          ) : (
            <div className="space-y-6">
              <p role="status" className="text-xs font-medium text-slate-grey">{total} matching {total === 1 ? 'record' : 'records'}{import.meta.env.DEV ? ' · development preview' : ''}</p>
              {groups.filter(g => g.records.length).map(({label, Icon, page, records}) => (
                <section key={page} aria-label={label}>
                  <h3 className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-gyned-blue"><Icon aria-hidden="true" className="size-4" />{label} ({records.length})</h3>
                  <div className="divide-y divide-soft-grey border-y border-soft-grey">
                    {records.map(record => <button type="button" key={record.id} onClick={() => { onNavigate(page); onClose(); }} className="group flex w-full min-w-0 items-center justify-between gap-3 rounded-md px-2 py-3 text-left hover:bg-light-blue"><span className="min-w-0"><span className="block font-heading text-sm font-bold text-deep-charcoal">{record.title}</span><span className="mt-1 block line-clamp-2 text-xs leading-relaxed text-slate-grey">{record.summary}</span></span><ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-gyned-blue" /></button>)}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-soft-grey bg-cloud-white px-5 py-3 text-xs text-slate-grey sm:px-7"><span>Press Esc or click outside to close</span><span className="font-semibold text-gyned-blue">GYNED Global</span></div>
      </div>
    </dialog>
  );
};
