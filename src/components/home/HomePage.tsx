import React from 'react';
import { ArrowRight, ArrowUpRight, Globe2, UsersRound, BookOpen, Handshake, MapPin, ShieldCheck, FileText, HeartHandshake, Mail, Plus } from 'lucide-react';
import { INITIAL_COUNTRIES, INITIAL_PROGRAMMES, INITIAL_PROJECTS, INITIAL_NEWS, INITIAL_STORIES, INITIAL_PARTNERS, IMPACT_STATS } from '../../data/mockData';
import type { Country } from '../../types';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onSelectCountry: (country: Country) => void;
}

const photography = {
  hero: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1400&q=82',
  community: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80',
};

const heading = 'font-heading font-extrabold text-[clamp(2rem,4.1vw,3.6rem)] leading-[1.06] tracking-[-0.045em] text-deep-charcoal';
const body = 'text-[15px] sm:text-base leading-[1.8] text-slate-grey';
const primary = 'inline-flex min-h-12 items-center justify-center gap-4 rounded-full bg-gyned-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-deep-blue';
const secondary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-soft-grey bg-white px-6 py-3 text-sm font-semibold text-deep-charcoal transition-colors hover:border-gyned-blue hover:text-gyned-blue';

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <div className={'flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.17em] ' + (light ? 'text-blue-200' : 'text-gyned-blue')}>
    <span aria-hidden="true" className={'h-1.5 w-1.5 rounded-full ' + (light ? 'bg-growth-green' : 'bg-gyned-blue')} />{children}
  </div>;
}

function TextLink({ children, onClick, light = false }: { children: React.ReactNode; onClick: () => void; light?: boolean }) {
  return <button type="button" onClick={onClick} className={'group inline-flex min-h-11 items-center gap-2 text-sm font-bold text-left ' + (light ? 'text-white hover:text-blue-200' : 'text-gyned-blue hover:text-deep-blue')}>
    {children}<ArrowUpRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  </button>;
}

function SectionIntro({ label, title, description, action }: { label: string; title: string; description?: string; action?: React.ReactNode }) {
  return <div className="mb-9 sm:mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
    <div className="max-w-3xl">
      <Eyebrow>{label}</Eyebrow>
      <h2 className={heading + ' mt-3'}>{title}</h2>
      {description && <p className={body + ' mt-4 max-w-2xl'}>{description}</p>}
    </div>
    {action && <div className="shrink-0 self-start lg:self-end">{action}</div>}
  </div>;
}

function EmptyPreview({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-soft-grey py-6">
    <p className="text-sm leading-relaxed text-slate-grey">{children}</p>{action}
  </div>;
}

function EditorialImage({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = React.useState(false);
  return <div className={'relative overflow-hidden bg-light-blue ' + className}>
    {failed ? <div role="img" aria-label={alt + ' unavailable'} className="absolute inset-0 flex items-center justify-center bg-deep-charcoal/90"><span className="text-sm text-white">Image unavailable</span></div> :
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : 'auto'} onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />}
  </div>;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectCountry }) => {
  const [newsletterNotice, setNewsletterNotice] = React.useState(false);
  const demo = import.meta.env.DEV;
  const pathways = [
    { icon: BookOpen, label: 'Explore our programmes', description: 'Education, skills, entrepreneurship and youth participation.', route: 'programmes' },
    { icon: Globe2, label: 'Discover where we work', description: 'Explore our roots and growing international vision.', route: 'where-we-work' },
    { icon: Handshake, label: 'Work with us', description: 'Connect with GYNED through partnerships and collaboration.', route: 'become-partner' },
  ];
  const focus = [
    { title: 'Opportunity and livelihoods', description: 'Youth entrepreneurship, skills development and economic participation.' },
    { title: 'Knowledge and innovation', description: 'Education, capacity development and digital inclusion.' },
    { title: 'Rights and participation', description: 'Advocacy, youth leadership, community engagement and health education.' },
  ];
  const resources = [
    { icon: FileText, title: 'Reports and publications', text: 'Explore organizational reports and development resources as they become available.', route: 'publications' },
    { icon: ShieldCheck, title: 'Safeguarding and accountability', text: 'Learn about the policies and practices being prepared for public access.', route: 'safeguarding' },
    { icon: HeartHandshake, title: 'Opportunities to get involved', text: 'Discover future opportunities to contribute, collaborate and volunteer.', route: 'opportunities' },
  ];
  const faqs = [
    { q: 'What does GYNED stand for?', a: 'Global Youth Network for Empowerment and Development.' },
    { q: 'Where is GYNED rooted?', a: 'GYNED has its roots in Sierra Leone and is developing its international presence. Country information will be published when confirmed.' },
    { q: 'How can I explore GYNED’s programmes?', a: 'Visit the programmes directory. Approved programme information will be added as the content is reviewed.' },
    { q: 'How can an organization partner with GYNED?', a: 'Use the partnership page to explore the proposed engagement process. Online enquiries are not connected during this design phase.' },
  ];

  return (
    <div className="bg-white text-deep-charcoal">
      {/* A GYNED-specific editorial split hero, not a copy of the reference website. */}
      <section className="relative isolate overflow-hidden bg-[#F3F7FA]">
        <div className="gyned-container grid gap-8 py-9 sm:py-14 lg:grid-cols-[1.04fr_1fr] lg:items-stretch lg:gap-12 lg:py-16">
          <div className="flex min-w-0 flex-col items-start justify-center py-4 lg:py-10">
            <Eyebrow>Local action. Global impact.</Eyebrow>
            <h1 className="mt-5 max-w-[12ch] font-heading text-[clamp(2.6rem,5.6vw,5.5rem)] font-extrabold leading-[0.99] tracking-[-0.065em] text-deep-charcoal">
              Empowering people.<br className="hidden sm:block" /> Transforming communities.<span className="block text-gyned-blue">Shaping the future.</span>
            </h1>
            <p className={body + ' mt-6 max-w-lg'}>Advancing youth empowerment, inclusive opportunities and sustainable development to build stronger communities across Africa and beyond.</p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <button type="button" onClick={() => onNavigate('programmes')} className={primary}>Explore our work <ArrowUpRight className="size-4" aria-hidden="true" /></button>
              <button type="button" onClick={() => onNavigate('become-partner')} className={secondary}>Partner with us <ArrowRight className="size-4" aria-hidden="true" /></button>
            </div>
          </div>
          <figure className="relative min-w-0 self-stretch">
            <EditorialImage src={photography.hero} alt="Illustrative photograph of young people together" eager className="min-h-[300px] h-full rounded-[1.25rem] sm:min-h-[420px] lg:min-h-[550px]" />
            <figcaption className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-xl bg-deep-charcoal/90 px-4 py-3 text-white sm:bottom-5 sm:left-5 sm:right-5 sm:px-5">
              <div><span className="text-[10px] font-bold uppercase tracking-widest text-blue-200">GYNED Global</span><p className="mt-1 text-sm font-semibold">Young people. Stronger communities.</p><span className="text-[10px] text-slate-300">Illustrative photography</span></div>
              <Globe2 className="size-7 shrink-0 text-blue-200" aria-hidden="true" />
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Compact visitor pathways, with links rather than disconnected card actions. */}
      <section aria-label="Explore GYNED" className="border-b border-soft-grey bg-white">
        <div className="gyned-container grid divide-y divide-soft-grey md:grid-cols-3 md:divide-x md:divide-y-0">
          {pathways.map(({ icon: Icon, label, description, route }) => (
            <button key={route} type="button" onClick={() => onNavigate(route)} className="group flex min-w-0 items-start gap-4 py-6 text-left md:px-5 lg:px-7 first:md:pl-0 last:md:pr-0">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-light-blue text-gyned-blue"><Icon className="size-5" aria-hidden="true" /></span>
              <span className="min-w-0 flex-1"><span className="block font-heading text-base font-bold group-hover:text-gyned-blue">{label}</span><span className="mt-1 block text-sm leading-relaxed text-slate-grey">{description}</span></span>
              <ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-gyned-blue" />
            </button>
          ))}
        </div>
      </section>

      {/* Asymmetric institutional introduction. */}
      <section className="gyned-section">
        <div className="gyned-container grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <figure>
            <EditorialImage src={photography.community} alt="Illustrative photograph of a collaborative learning environment" className="aspect-[5/4] rounded-xl" />
            <figcaption className="mt-2 text-xs text-slate-grey">Illustrative photography</figcaption>
          </figure>
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className={heading + ' mt-3 max-w-[15ch]'}>Opportunity begins with people.</h2>
            <p className={body + ' mt-5'}>The Global Youth Network for Empowerment and Development (GYNED) is rooted in Sierra Leone, with an international vision for youth empowerment and inclusive development.</p>
            <p className={body + ' mt-4'}>We believe young people should have the knowledge, opportunities and voice to contribute to stronger communities and sustainable futures.</p>
            <div className="mt-6 border-t border-soft-grey pt-4"><TextLink onClick={() => onNavigate('about')}>Discover our story</TextLink></div>
          </div>
        </div>
      </section>

      {/* Impact: no fabricated figures in public builds. */}
      <section className="bg-deep-charcoal text-white">
        <div className="gyned-container grid gap-8 py-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow light>Our reach and impact</Eyebrow>
            <h2 className="mt-3 max-w-[15ch] font-heading text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-[1.07] tracking-[-0.04em]">Building a future with purpose.</h2>
            <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-slate-300">Our impact centre will bring together approved results, project outcomes and stories of change.</p>
            <div className="mt-4"><TextLink light onClick={() => onNavigate('impact-overview')}>Explore our impact</TextLink></div>
          </div>
          <div className="grid gap-0 border-t border-white/20 sm:grid-cols-3">
            {(demo ? [
              { value: String(IMPACT_STATS.countriesOfOperation), label: 'Countries (sample)' },
              { value: IMPACT_STATS.youngPeopleEmpowered.toLocaleString(), label: 'Young people (sample)' },
              { value: String(IMPACT_STATS.projectsImplemented), label: 'Projects (sample)' },
            ] : [
              { value: 'Sierra Leone', label: 'Our roots' },
              { value: 'Youth', label: 'At the centre' },
              { value: 'Africa', label: 'International vision' },
            ]).map((item) => (
              <div key={item.label} className="min-w-0 border-b border-white/20 py-6 sm:border-b-0 sm:border-l sm:px-4 first:sm:border-l-0 first:sm:pl-0">
                <span className="block break-words font-heading text-[clamp(1.6rem,2.9vw,2.7rem)] font-extrabold leading-tight tracking-tight text-white">{item.value}</span>
                <span className="mt-2 block text-xs text-slate-300">{item.label}</span>
              </div>
            ))}
            {demo && <p className="sm:col-span-3 mt-3 text-xs text-blue-200">Illustrative development figures — not verified organizational results.</p>}
          </div>
        </div>
      </section>

      {/* Programme themes: structured editorial list, with optional sample cards. */}
      <section className="gyned-section bg-[#F6F8FB]">
        <div className="gyned-container">
          <SectionIntro label="What we do" title="Creating pathways to lasting change." description="Explore the development themes that guide our proposed programme presentation." action={<TextLink onClick={() => onNavigate('programmes')}>All programmes</TextLink>} />
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="rounded-xl bg-gyned-blue p-7 sm:p-10 text-white flex flex-col justify-between gap-9">
              <span className="flex size-14 items-center justify-center rounded-full border border-white/40"><UsersRound className="size-7" aria-hidden="true" /></span>
              <div><h3 className="font-heading text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight">People at the heart of development.</h3><p className="mt-4 text-sm leading-relaxed text-blue-100">We envision opportunities for young people to learn, lead, innovate and participate in their communities.</p></div>
              <TextLink light onClick={() => onNavigate('programmes')}>Discover our focus areas</TextLink>
            </div>
            <div className="border-t border-soft-grey">
              {focus.map((item, i) => <div key={item.title} className="grid grid-cols-[2.6rem_1fr] gap-3 border-b border-soft-grey py-6 sm:py-7"><span className="font-heading text-xl font-bold text-gyned-blue">{String(i + 1).padStart(2, '0')}</span><div><h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight">{item.title}</h3><p className={body + ' mt-2'}>{item.description}</p></div></div>)}
            </div>
          </div>
          {INITIAL_PROGRAMMES.length > 0 && <div className="mt-10"><p className="mb-4 text-xs font-semibold text-slate-grey">Sample programme content — development preview only</p><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {INITIAL_PROGRAMMES.slice(0, 6).map(prog => <button key={prog.id} type="button" onClick={() => onNavigate('programmes')} className="group rounded-lg border border-soft-grey bg-white p-5 text-left transition-colors hover:border-gyned-blue"><span className="text-xs font-semibold text-gyned-blue">{prog.category}</span><h3 className="mt-2 font-heading text-lg font-bold">{prog.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-grey line-clamp-3">{prog.shortDescription}</p><span className="mt-4 flex items-center gap-2 text-sm font-semibold text-gyned-blue">Explore programme <ArrowUpRight className="size-4" aria-hidden="true" /></span></button>)}
          </div></div>}
        </div>
      </section>

      {/* Geographic expansion: no fabricated office records in public builds. */}
      <section className="gyned-section bg-white">
        <div className="gyned-container">
          <div className="grid gap-8 rounded-2xl border border-soft-grey bg-[#EDF5FC] p-6 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:p-14">
            <div><Eyebrow>Where we work</Eyebrow><h2 className={heading + ' mt-3 max-w-[17ch]'}>Rooted in Africa. Connected to the world.</h2><p className={body + ' mt-5 max-w-xl'}>Beginning in Sierra Leone, GYNED is developing its international presence. Explore the country directory as approved information becomes available.</p><div className="mt-7"><button type="button" onClick={() => onNavigate('where-we-work')} className={primary}>Explore where we work <ArrowUpRight className="size-4" aria-hidden="true" /></button></div></div>
            <div className="relative isolate overflow-hidden rounded-xl bg-white p-6 sm:p-8">
              <Globe2 className="pointer-events-none absolute -right-8 -top-9 -z-10 size-52 text-light-blue" aria-hidden="true" strokeWidth={1} />
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-gyned-blue"><MapPin className="size-4" aria-hidden="true" /> Our starting point</span>
              <h3 className="mt-4 font-heading text-3xl font-extrabold tracking-tight">Sierra Leone</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-grey">Additional country offices will be listed following organizational confirmation.</p>
              <div className="mt-6"><TextLink onClick={() => onNavigate('where-we-work')}>Country directory</TextLink></div>
            </div>
          </div>
          {INITIAL_COUNTRIES.length > 0 && <div className="mt-7"><p className="mb-3 text-xs font-semibold text-slate-grey">Sample countries — development preview only</p><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{INITIAL_COUNTRIES.map(c => <button key={c.id} type="button" onClick={() => { onSelectCountry(c); onNavigate('country-detail'); }} className="flex items-center gap-3 rounded-lg border border-soft-grey p-4 text-left hover:border-gyned-blue"><span aria-hidden="true" className="text-2xl">{c.flag}</span><span className="min-w-0 flex-1"><span className="block font-semibold">{c.name}</span><span className="block text-xs text-slate-grey">{c.region}</span></span><ArrowRight className="size-4 shrink-0 text-gyned-blue" aria-hidden="true" /></button>)}</div></div>}
        </div>
      </section>

      {/* Projects and stories use a shared editorial visual language; empty public data has intentional layouts. */}
      <section className="gyned-section border-t border-soft-grey bg-white">
        <div className="gyned-container">
          <SectionIntro label="Our projects" title="Turning commitment into action." description="Discover development initiatives, their objectives and their progress as approved project records are published." action={<TextLink onClick={() => onNavigate('projects')}>View projects</TextLink>} />
          {INITIAL_PROJECTS.length ? <><p className="mb-4 text-xs font-semibold text-slate-grey">Illustrative projects — development preview only</p><div className="grid gap-6 md:grid-cols-3">{INITIAL_PROJECTS.map(proj => <article key={proj.id} className="border-b border-soft-grey pb-5"><EditorialImage src={proj.featuredImage} alt="Illustrative project photograph" className="aspect-[16/10] rounded-lg" /><p className="mt-4 text-xs font-bold uppercase tracking-wider text-gyned-blue">{proj.status} · sample</p><h3 className="mt-2 font-heading text-xl font-bold leading-tight">{proj.title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-grey line-clamp-3">{proj.overview}</p><TextLink onClick={() => onNavigate('projects')}>Explore projects</TextLink></article>)}</div></> : <EmptyPreview action={<TextLink onClick={() => onNavigate('projects')}>Project directory</TextLink>}>Verified project information will be added following content review.</EmptyPreview>}
          <div className="mt-12 grid gap-7 rounded-xl bg-[#F6F8FB] p-6 sm:p-9 lg:grid-cols-[1fr_1fr] lg:items-center"><div><Eyebrow>Stories of change</Eyebrow><h3 className="mt-3 font-heading text-3xl font-extrabold tracking-tight">Real people. Meaningful impact.</h3><p className={body + ' mt-3'}>A dedicated space for approved stories of resilience, opportunity and community transformation.</p><div className="mt-3"><TextLink onClick={() => onNavigate('stories-of-change')}>Explore stories of change</TextLink></div></div><div className="border-l-2 border-gyned-blue pl-5 text-sm leading-relaxed text-slate-grey">{INITIAL_STORIES.length ? <><span className="block text-xs font-bold uppercase text-gyned-blue">Sample story — illustrative only</span><h4 className="mt-2 font-heading text-lg font-bold text-deep-charcoal">{INITIAL_STORIES[0].title}</h4><p className="mt-2">{INITIAL_STORIES[0].summary}</p></> : 'Stories will be published with appropriate consent and organizational approval.'}</div></div>
        </div>
      </section>

      <section className="border-y border-soft-grey bg-[#F6F8FB]">
        <div className="gyned-container py-12 sm:py-16">
          <SectionIntro label="Partnerships" title="Progress through collaboration." description="We welcome collaboration with institutions and communities working towards inclusive and sustainable development." action={<TextLink onClick={() => onNavigate('become-partner')}>Become a partner</TextLink>} />
          {INITIAL_PARTNERS.length > 0 && <div><p className="mb-3 text-xs font-semibold text-slate-grey">Illustrative partner names — not confirmed affiliations</p><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{INITIAL_PARTNERS.map(p => <div key={p.id} className="border border-soft-grey bg-white p-4 rounded-lg text-sm"><p className="font-semibold">{p.name}</p><p className="mt-1 text-xs text-slate-grey">{p.category}</p></div>)}</div></div>}
        </div>
      </section>

      <section className="gyned-section">
        <div className="gyned-container">
          <SectionIntro label="Knowledge and accountability" title="Information that builds trust." description="Find information about our work, resources and engagement opportunities." />
          <div className="grid gap-0 border-t border-soft-grey md:grid-cols-3 md:divide-x md:divide-soft-grey">{resources.map(({icon: Icon, title, text, route}) => <article key={route} className="border-b border-soft-grey py-7 md:px-6 first:md:pl-0 last:md:pr-0"><Icon className="size-7 text-gyned-blue" aria-hidden="true" /><h3 className="mt-5 font-heading text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-grey">{text}</p><div className="mt-3"><TextLink onClick={() => onNavigate(route)}>Learn more</TextLink></div></article>)}</div>
        </div>
      </section>

      <section className="gyned-section bg-[#F6F8FB]">
        <div className="gyned-container">
          <SectionIntro label="Newsroom" title="News, perspectives and progress." description="Follow organizational updates and insights from GYNED." action={<TextLink onClick={() => onNavigate('newsroom')}>Visit newsroom</TextLink>} />
          {INITIAL_NEWS.length ? <><p className="mb-4 text-xs font-semibold text-slate-grey">Sample articles — development preview only</p><div className="grid gap-7 md:grid-cols-3">{INITIAL_NEWS.map(news => <article key={news.id}><EditorialImage src={news.featuredImage} alt="Illustrative news photograph" className="aspect-[16/10] rounded-lg" /><p className="mt-4 text-xs font-bold text-gyned-blue">{news.category} · sample</p><h3 className="mt-2 font-heading text-xl font-bold leading-tight">{news.title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-grey line-clamp-3">{news.summary}</p><TextLink onClick={() => onNavigate('newsroom')}>Read more</TextLink></article>)}</div></> : <EmptyPreview action={<TextLink onClick={() => onNavigate('newsroom')}>Newsroom</TextLink>}>Approved articles and public updates will be available here after content review.</EmptyPreview>}
        </div>
      </section>

      <section className="gyned-section">
        <div className="gyned-container grid gap-9 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div><Eyebrow>Useful information</Eyebrow><h2 className={heading + ' mt-3 max-w-[13ch]'}>Frequently asked questions.</h2><p className={body + ' mt-4'}>Find a starting point for learning about GYNED and getting involved.</p><div className="mt-4"><TextLink onClick={() => onNavigate('contact')}>Contact GYNED</TextLink></div></div>
          <div className="border-t border-soft-grey">{faqs.map(f => <details key={f.q} className="group border-b border-soft-grey"><summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-heading text-base font-bold [&::-webkit-details-marker]:hidden">{f.q}<Plus className="size-5 shrink-0 text-gyned-blue group-open:rotate-45 transition-transform" aria-hidden="true" /></summary><p className="pb-5 pr-8 text-sm leading-relaxed text-slate-grey">{f.a}</p></details>)}</div>
        </div>
      </section>

      <section className="bg-deep-charcoal text-white">
        <div className="gyned-container grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16">
          <div><Eyebrow light>Get involved</Eyebrow><h2 className="mt-4 font-heading text-[clamp(2rem,4.6vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.045em]">Together, we can create lasting change.</h2><p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300">Partner with us, volunteer your skills or explore ways to support a more inclusive future.</p><div className="mt-7 flex flex-wrap gap-3"><button type="button" className={primary} onClick={() => onNavigate('become-partner')}>Become a partner <ArrowUpRight className="size-4" aria-hidden="true" /></button><button type="button" className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-5 py-3 text-sm font-semibold hover:bg-white/10" onClick={() => onNavigate('volunteer')}>Volunteer</button><button type="button" className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-5 py-3 text-sm font-semibold hover:bg-white/10" onClick={() => onNavigate('donate')}>Support our work</button></div></div>
          <div className="border-t border-white/20 pt-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"><Mail className="size-7 text-blue-200" aria-hidden="true" /><h3 className="mt-4 font-heading text-2xl font-bold">Stay connected.</h3><p className="mt-3 text-sm leading-relaxed text-slate-300">Newsletter subscriptions will be available once the service is connected.</p><button type="button" onClick={() => setNewsletterNotice(v => !v)} aria-expanded={newsletterNotice} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white underline underline-offset-4">Newsletter availability <ArrowRight className="size-4" aria-hidden="true" /></button>{newsletterNotice && <p role="status" className="mt-2 text-sm text-blue-200">The newsletter is not connected yet. No personal information is collected.</p>}</div>
        </div>
      </section>
    </div>
  );
};
