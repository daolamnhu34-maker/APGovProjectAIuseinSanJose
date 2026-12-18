import {useState} from 'react';
import {
  Calendar,
  ChevronRight,
  CheckCircle2,
  Server,
  Users,
  ExternalLink,
  MapPin,
} from 'lucide-react';
import {TIMELINE_EVENTS, type TimelineEvent} from '../data/reportData';
import SanJoseMap from './SanJoseMap';

interface CrossroadsSectionProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  {id: 'brief', label: 'The Conflict and Dec 8 Outcome'},
  {id: 'map', label: 'San Jose Locations Guide'},
  {id: 'timeline', label: 'Interactive Council Timeline'},
  {id: 'comparison', label: 'Grid vs. Community'},
];

const TIMELINE_STATUS_COLOR: Record<TimelineEvent['statusTag'], string> = {
  Context: 'text-[#FACC15]',
  Enacted: 'text-[#38BDF8]',
  'Approved 10 to 1': 'text-[#FF6B1A]',
};

export default function CrossroadsSection({activeTab, onTabChange}: CrossroadsSectionProps) {
  const [activeId, setActiveId] = useState<string>(TIMELINE_EVENTS[3].id);
  const [substationErr, setSubstationErr] = useState(false);
  const [linesErr, setLinesErr] = useState(false);

  const activeEvent =
    TIMELINE_EVENTS.find((item) => item.id === activeId) ?? TIMELINE_EVENTS[0];

  return (
    <section id="crossroads" className="animate-page-enter bg-[#080A0F] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#FF6B1A]">
              01. The Growing Conflict{' '}
              <span aria-hidden="true" className="mx-2 text-slate-600">/</span>{' '}
              <span className="text-slate-400">San Jose City Council and Land Use</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              A CITY AT A CROSSROADS
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Crossroads section views"
            className="flex flex-wrap gap-1.5 rounded-lg border border-slate-800 bg-[#0D111A] p-1"
          >
            {TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onTabChange(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                    selected
                      ? 'bg-[#FF6B1A] text-[#080A0F]'
                      : 'text-slate-300 hover:bg-[#131823] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Subview 1: News Brief and Dec 8 Outcome */}
        {activeTab === 'brief' && (
          <div
            key="brief"
            className="animate-page-enter mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
          >
            <article className="lg:col-span-8 space-y-5 text-base leading-relaxed text-slate-300">
              <p>
                For decades, San Jose courted technology campuses as engines of regional prosperity.
                Today, a new generation of industrial facilities is testing the limits of Silicon
                Valley&rsquo;s physical infrastructure. Unlike office parks, large scale AI data
                centers pack immense computing power into windowless buildings, demanding tens of
                megawatts of nonstop electricity, cooling systems, and backup generators.
              </p>
              <p>
                As roughly a dozen large data center proposals entered San Jose&rsquo;s planning
                pipeline, neighborhood residents and climate coalitions raised urgent alarms. This
                pressure led to a unanimous <strong className="font-semibold text-white">November 17, 2026</strong>{' '}
                three week temporary moratorium after reporting showed a major proposed Google
                facility on Disk Drive in Alviso could clear review under older rules{' '}
                <a
                  href="https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#38BDF8] hover:underline"
                >
                  [San José Spotlight]
                </a>
                .
              </p>
              <p>
                On <strong className="font-semibold text-white">December 8, 2026</strong>, after
                roughly 220 public comments, the San Jose City Council voted{' '}
                <strong className="font-semibold text-[#FACC15]">10 to 1</strong> to adopt strict
                Uniform Development Standards effective immediately. That decision lifted the
                temporary pause for roughly 12 queued projects, while District 2 Councilmember Pamela
                Campos cast the sole dissenting vote in favor of a 45 day extended moratorium{' '}
                <a
                  href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#38BDF8] hover:underline"
                >
                  [KQED]
                </a>
                .
              </p>

              {/* Perspective Comparison */}
              <div className="grid grid-cols-1 gap-4 rounded-lg border border-slate-800 bg-[#0D111A] p-5 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[#38BDF8]">
                    PERSPECTIVE · MAYOR AND COUNCIL MAJORITY (10)
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Supporters and labor unions argued that adopting binding clean energy, recycled
                    water, and prevailing wage standards protects neighborhoods without driving jobs
                    and tax revenue to neighboring cities{' '}
                    <a
                      href="https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#38BDF8] hover:underline"
                    >
                      [The Santa Clara]
                    </a>
                    .
                  </p>
                </div>
                <div className="border-t border-slate-800 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                  <p className="font-mono text-[11px] font-semibold text-[#FF6B1A]">
                    PERSPECTIVE · DISSENTING VOTE (1) AND NEIGHBORS
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Councilmember Pamela Campos and coalitions like <em>People Over Data Centers</em>{' '}
                    argued a 45 day extension was needed to study cumulative grid strain, utility
                    bills, and low frequency noise before reopening the pipeline{' '}
                    <a
                      href="https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#38BDF8] hover:underline"
                    >
                      [San José Spotlight]
                    </a>
                    .
                  </p>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onTabChange('map')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#38BDF8] px-4 py-2.5 text-xs font-bold text-[#080A0F] hover:bg-[#FACC15] transition-colors"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View San Jose Locations</span>
                </button>
                <button
                  type="button"
                  onClick={() => onTabChange('timeline')}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#131823] px-4 py-2.5 text-xs font-semibold text-[#FACC15] hover:border-[#FF6B1A] transition-colors"
                >
                  <span>Next: Interactive Timeline</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onTabChange('comparison')}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-[#0D111A] px-4 py-2.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
                >
                  <span>View Grid vs. Community</span>
                </button>
              </div>
            </article>

            <aside
              aria-label="December 8 City Council Vote Result"
              className="decision-watch-glow lg:col-span-4 rounded-lg border border-[#38BDF8]/60 bg-[#131823] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="text-xs font-semibold tracking-wider text-[#38BDF8]">
                  COUNCIL DECISION RECORD
                </span>
                <Calendar className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
              </div>

              <h2 className="mt-5 font-display text-2xl font-bold text-white">
                December 8, 2026 Vote
              </h2>
              <p className="mt-2 font-mono text-xs font-medium text-[#FACC15]">
                PASSED 10 to 1 · Uniform Standards Effective Immediately
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                The Council adopted mandatory clean energy, recycled water, noise, labor, and fee
                rules immediately, ending the November 17 freeze for roughly 12 queued projects.
                Councilmember Pamela Campos cast the lone <strong className="text-white">No</strong>{' '}
                vote.
              </p>

              <div className="mt-5 border-t border-slate-800 pt-4 space-y-3 text-xs leading-relaxed text-slate-400">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-slate-200">What happened to the pause:</strong> A
                    last minute memo proposing a 45 day extended moratorium failed to gain majority
                    support, reopening project by project permitting under the new rules.
                  </span>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#38BDF8] hover:underline"
                  >
                    <span>Source: KQED</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#38BDF8] hover:underline"
                  >
                    <span>San José Spotlight</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* Subview 2: San Jose Locations Guide */}
        {activeTab === 'map' && <SanJoseMap />}

        {/* Subview 3: Interactive Timeline */}
        {activeTab === 'timeline' && (
          <div key="timeline" className="animate-page-enter mt-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                  Interactive Timeline: From Pipeline Surge to the Dec 8 Vote
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Select any milestone below to inspect verified developments, the Nov 17 emergency
                  pause, and the December 8 Council decision.
                </p>
              </div>
              <p className="font-mono text-xs text-slate-500 tabular-nums">
                4 Key Stages · 2025 to Dec 8, 2026
              </p>
            </div>

            <div
              role="tablist"
              aria-label="San Jose data center timeline"
              className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              {TIMELINE_EVENTS.map((event, idx) => {
                const selected = event.id === activeId;
                const statusColor = TIMELINE_STATUS_COLOR[event.statusTag];
                return (
                  <button
                    key={event.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(event.id)}
                    className={`card-hover-sheen group flex flex-col justify-between rounded-lg border p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                      selected
                        ? 'border-[#FF6B1A] bg-[#131823]'
                        : 'border-slate-800 bg-[#0D111A] hover:border-slate-700 hover:bg-[#131823]/70'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-xs font-medium tabular-nums ${
                            selected ? 'text-[#FACC15]' : 'text-slate-400'
                          }`}
                        >
                          0{idx + 1} · {event.date}
                        </span>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                            selected
                              ? 'translate-x-0.5 text-[#FF6B1A]'
                              : 'text-slate-600 group-hover:text-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p className={`mt-2 font-mono text-[10px] font-semibold uppercase ${statusColor}`}>
                        {event.statusTag} · {event.phase}
                      </p>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 line-clamp-2">
                      {event.title}
                    </p>
                  </button>
                );
              })}
            </div>

            <div
              key={activeEvent.id}
              role="tabpanel"
              className="animate-page-enter mt-5 rounded-lg border border-slate-800 bg-[#131823] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span className="font-mono font-semibold tabular-nums">
                  <span className="text-[#FACC15]">{activeEvent.date}</span>{' '}
                  <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>{' '}
                  <span className={TIMELINE_STATUS_COLOR[activeEvent.statusTag]}>
                    {activeEvent.statusTag.toUpperCase()}
                  </span>{' '}
                  <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>{' '}
                  <span className="text-slate-300">{activeEvent.phase}</span>
                </span>
                <a
                  href={activeEvent.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#38BDF8] hover:underline"
                >
                  <span>Source: {activeEvent.sourceLabel}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                {activeEvent.title}
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {activeEvent.summary}
              </p>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
                {activeEvent.detail}
              </p>
            </div>
          </div>
        )}

        {/* Subview 4: Grid vs. Community Visual Comparison */}
        {activeTab === 'comparison' && (
          <div
            key="comparison"
            className="animate-page-enter mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch"
          >
            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <div className="relative h-56 overflow-hidden rounded-lg border border-slate-800 bg-[#0D111A]">
                {!substationErr ? (
                  <img
                    src="./src/assets/real/ca_substation.jpg"
                    alt="Actual California PG&E electrical substation and overhead lines at twilight"
                    referrerPolicy="no-referrer"
                    onError={() => setSubstationErr(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#131823] text-xs text-slate-400">
                    California Electrical Substation Infrastructure
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F] via-[#080A0F]/20 to-transparent" />
                <p className="absolute bottom-3 left-4 right-4 text-xs italic text-slate-300">
                  Fig. 1: Actual California PG&amp;E substation infrastructure (Johan Jönsson,
                  Wikimedia Commons, Creative Commons ShareAlike 4.0).
                </p>
              </div>

              <div className="relative h-56 overflow-hidden rounded-lg border border-slate-800 bg-[#0D111A]">
                {!linesErr ? (
                  <img
                    src="./src/assets/real/ca_powerlines.jpg"
                    alt="Actual high voltage PG&E 500 kV transmission line tower in California"
                    referrerPolicy="no-referrer"
                    onError={() => setLinesErr(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#131823] text-xs text-slate-400">
                    California 500 kV Transmission Corridor
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F] via-[#080A0F]/20 to-transparent" />
                <p className="absolute bottom-3 left-4 right-4 text-xs italic text-slate-300">
                  Fig. 2: High voltage PG&amp;E transmission towers carrying regional grid supply
                  (Wikimedia Commons, Creative Commons ShareAlike 3.0).
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-slate-800 bg-[#131823] p-6 sm:p-8">
              <div>
                <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                  Two Competing Realities in Silicon Valley
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Why rapid AI infrastructure growth collided with neighborhood capacity concerns.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-3 border-t border-slate-800 pt-4">
                  <div className="flex items-center gap-2.5 text-[#38BDF8]">
                    <Server className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold tracking-wide text-white">
                      AI Infrastructure Pace
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-slate-300">
                    <li>Roughly 12 queued facilities now advancing under the Dec 8 uniform standards.</li>
                    <li>Facilities drawing 10 MW or more operate 24/7 with high cooling and backup demands.</li>
                    <li>Developers and union trades pushed to avoid an extended 45 day pause.</li>
                  </ul>
                </div>

                <div className="space-y-3 border-t border-slate-800 pt-4">
                  <div className="flex items-center gap-2.5 text-[#FF6B1A]">
                    <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold tracking-wide text-white">
                      Local Community Pressures
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-slate-300">
                    <li>Residents fear higher utility bills from grid upgrades and surging demand.</li>
                    <li>Neighborhoods in Alviso worry 55 dB limits still miss low frequency noise.</li>
                    <li>Advocates continue demanding cumulative environmental and health reviews.</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800 pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                <span>
                  Cited reporting:{' '}
                  <a
                    href="https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#38BDF8] hover:underline"
                  >
                    The Santa Clara
                  </a>{' '}
                  ·{' '}
                  <a
                    href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#38BDF8] hover:underline"
                  >
                    KQED
                  </a>
                </span>
                <button
                  type="button"
                  onClick={() => onTabChange('map')}
                  className="font-semibold text-[#FACC15] hover:underline"
                >
                  See Documented San Jose Sites →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
