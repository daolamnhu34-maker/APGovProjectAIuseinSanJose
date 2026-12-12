import {useState} from 'react';
import {
  Calendar,
  ChevronRight,
  AlertTriangle,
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
  {id: 'brief', label: 'The Conflict & Dec 8 Vote'},
  {id: 'map', label: 'Interactive San Jose Project Map'},
  {id: 'timeline', label: 'Interactive Council Timeline'},
  {id: 'comparison', label: 'Grid vs. Community'},
];

const TIMELINE_STATUS_COLOR: Record<TimelineEvent['statusTag'], string> = {
  Context: 'text-[#FACC15]',
  Enacted: 'text-[#38BDF8]',
  Upcoming: 'text-[#FF6B1A]',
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
              <span className="text-slate-400">San Jose City Council &amp; Land Use</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              A CITY AT A CROSSROADS
            </h1>
          </div>

          {/* Sub-section switcher */}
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

        {/* Sub-view 1: News Brief & Dec 8 Vote */}
        {activeTab === 'brief' && (
          <div
            key="brief"
            className="animate-page-enter mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
          >
            <article className="lg:col-span-8 space-y-6 text-base leading-relaxed text-slate-300">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:text-[#FACC15]">
                For decades, San Jose courted technology campuses as engines of regional prosperity.
                Today, a new generation of industrial facilities is testing the limits of Silicon
                Valley&rsquo;s physical infrastructure. Unlike office parks, hyperscale AI data
                centers pack immense computing power into windowless warehouses—demanding tens of
                megawatts of nonstop electricity, cooling systems, and backup generators.
              </p>
              <p>
                As roughly a dozen large data center proposals entered San Jose&rsquo;s planning
                pipeline, neighborhood residents and climate coalitions raised urgent alarms.
                Tensions escalated after reporting revealed that a major proposed Google data center
                on Disk Drive in Alviso could advance under older land-use rules before updated
                environmental safeguards were finalized{' '}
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
                On <strong className="font-semibold text-white">November 17, 2026</strong>, Mayor
                Matt Mahan and Councilmembers Pamela Campos, David Cohen, Peter Ortiz, and Domingo
                Candelas led a unanimous City Council vote enacting an approved temporary moratorium
                on land-use approvals for data centers and other large energy-consuming facilities{' '}
                <a
                  href="https://www.kron4.com/news/technology-ai/san-jose-officials-taking-emergency-action-to-stop-data-center-development/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#38BDF8] hover:underline"
                >
                  [KRON4]
                </a>
                .
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onTabChange('map')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#38BDF8] px-4 py-2.5 text-xs font-bold text-[#080A0F] hover:bg-[#FACC15] transition-colors"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Explore San Jose Project Map</span>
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
              aria-label="Upcoming December 8 City Council Vote"
              className="decision-watch-glow lg:col-span-4 rounded-lg border border-[#FF6B1A]/60 bg-[#131823] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="text-xs font-semibold tracking-wider text-[#FACC15]">
                  UPCOMING COUNCIL VOTE
                </span>
                <Calendar className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
              </div>

              <h2 className="mt-5 font-display text-2xl font-bold text-white">
                December 8, 2026 Vote
              </h2>
              <p className="mt-2 font-mono text-xs font-medium text-[#FF6B1A]">
                UPCOMING EVENT · Outcome Pending Council Decision
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                San Jose&rsquo;s approved temporary pause bridges the gap until the City
                Council&rsquo;s scheduled vote on <strong className="text-white">December 8, 2026</strong>.
                Council members are set to vote on proposed Data Center Uniform Standards alongside
                a proposed <strong className="text-white">urgency ordinance</strong>.
              </p>

              <div className="mt-5 border-t border-slate-800 pt-4 space-y-3 text-xs leading-relaxed text-slate-400">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-slate-200">Why &ldquo;urgency&rdquo; matters:</strong>{' '}
                    Standard ordinances take 30 days to take effect. A proposed urgency ordinance
                    would apply immediately upon passage, covering pending pipeline projects.
                  </span>
                </div>
                <a
                  href="https://www.sanjoseca.gov/Home/Components/News/News/7584/4699"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#38BDF8] hover:underline"
                >
                  <span>Source: City of San Jose Standards Notice</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        )}

        {/* Sub-view 2: Interactive San Jose Project Map */}
        {activeTab === 'map' && <SanJoseMap />}

        {/* Sub-view 3: Interactive Timeline */}
        {activeTab === 'timeline' && (
          <div key="timeline" className="animate-page-enter mt-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                  Interactive Timeline: How San Jose Reached the Pause
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Select any milestone below to inspect verified developments, enacted holds, and
                  upcoming decisions.
                </p>
              </div>
              <p className="font-mono text-xs text-slate-500 tabular-nums">
                4 Key Stages · 2025 – Dec 2026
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

        {/* Sub-view 4: Grid vs. Community Visual Comparison */}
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
                    alt="Real-life California PG&E electrical substation and overhead lines at twilight"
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
                  Fig. 1 — Real California PG&amp;E substation infrastructure (Johan Jönsson /
                  Wikimedia Commons, CC BY-SA 4.0).
                </p>
              </div>

              <div className="relative h-56 overflow-hidden rounded-lg border border-slate-800 bg-[#0D111A]">
                {!linesErr ? (
                  <img
                    src="./src/assets/real/ca_powerlines.jpg"
                    alt="Real-life high-voltage PG&E 500 kV transmission line tower in California"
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
                  Fig. 2 — High-voltage PG&amp;E transmission towers carrying regional grid supply
                  (Wikimedia Commons, CC BY-SA 3.0).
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
                    <li>Roughly 12 proposed facilities queued in San Jose planning review.</li>
                    <li>Facilities drawing 20 MW+ operate 24/7 with high cooling and backup demands.</li>
                    <li>Developers seek rapid permitting near existing fiber networks and substations.</li>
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
                    <li>Neighborhoods in Alviso and North San Jose report noise and diesel concerns.</li>
                    <li>Advocates demand cumulative environmental review before permanent approvals.</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800 pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                <span>
                  Cited reporting:{' '}
                  <a
                    href="https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#38BDF8] hover:underline"
                  >
                    The Santa Clara
                  </a>{' '}
                  ·{' '}
                  <a
                    href="https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#38BDF8] hover:underline"
                  >
                    San José Spotlight
                  </a>
                </span>
                <button
                  type="button"
                  onClick={() => onTabChange('map')}
                  className="font-semibold text-[#FACC15] hover:underline"
                >
                  See Documented Sites on Map →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
