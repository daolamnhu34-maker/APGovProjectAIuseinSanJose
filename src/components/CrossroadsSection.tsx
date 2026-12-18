import {useState} from 'react';
import {
  Calendar,
  CheckCircle2,
  Server,
  Users,
  ExternalLink,
  MapPin,
} from 'lucide-react';
import {TIMELINE_EVENTS, type PageId} from '../data/reportData';
import SanJoseMap from './SanJoseMap';

interface CrossroadsSectionProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate?: (page: PageId, subTab?: string) => void;
}

const TABS = [
  {id: 'brief', label: 'The Conflict and Dec 8 Outcome'},
  {id: 'map', label: 'San Jose Locations Guide'},
  {id: 'timeline', label: 'Council Timeline'},
  {id: 'comparison', label: 'Grid vs. Community'},
];

export default function CrossroadsSection({
  activeTab,
  onTabChange,
  onNavigate,
}: CrossroadsSectionProps) {
  const [substationErr, setSubstationErr] = useState(false);
  const [linesErr, setLinesErr] = useState(false);

  return (
    <section
      id="crossroads"
      className="animate-page-enter bg-[#FBEEC2] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b-2 border-[#C1B398] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#605951]">
              <span className="border-b-2 border-[#61A6AB] pb-0.5">01. The Growing Conflict</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>San Jose City Council and Land Use</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#605951] sm:text-4xl lg:text-5xl">
              A CITY AT A CROSSROADS
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Crossroads section views"
            className="flex flex-wrap gap-1.5 rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-1.5"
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
                  className={`rounded-md px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    selected
                      ? 'border border-[#61A6AB] bg-[#605951] text-[#FBEEC2] shadow-[inset_0_-3px_0_#61A6AB]'
                      : 'text-[#605951] hover:bg-[#ACCEC0]'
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
            className="animate-page-enter mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
          >
            <article className="lg:col-span-8 space-y-5 text-base leading-relaxed text-[#605951]">
              <h2 className="font-display text-2xl font-bold text-[#605951]">
                The Conflict and December 8 Vote
              </h2>
              <p>
                For decades, San Jose courted technology campuses as engines of regional
                prosperity. Today, a new generation of industrial facilities is testing the limits
                of Silicon Valley&rsquo;s physical infrastructure. Unlike office parks, large scale
                AI data centers pack immense computing power into windowless buildings, demanding
                tens of megawatts of nonstop electricity, cooling systems, and backup generators.
              </p>
              <p>
                As roughly a dozen large data center proposals entered San Jose&rsquo;s planning
                pipeline, neighborhood residents and climate coalitions raised urgent alarms. This
                pressure led to a unanimous <strong className="font-bold">November 17, 2026</strong>{' '}
                three week temporary moratorium after reporting showed a major proposed Google
                facility on Disk Drive in Alviso could clear review under older rules{' '}
                <a
                  href="https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0]"
                >
                  [San José Spotlight]
                </a>
                .
              </p>
              <p>
                On <strong className="font-bold">December 8, 2026</strong>, after roughly 220 public
                comments, the San Jose City Council voted{' '}
                <strong className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-4">
                  10 to 1
                </strong>{' '}
                to adopt strict Uniform Development Standards effective immediately. That decision
                lifted the temporary pause for roughly 12 queued projects, while District 2
                Councilmember Pamela Campos cast the sole dissenting vote in favor of a 45 day
                extended moratorium{' '}
                <a
                  href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0]"
                >
                  [KQED]
                </a>
                .
              </p>

              {/* Perspective Comparison */}
              <div className="grid grid-cols-1 gap-5 rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-5 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-1 inline-block">
                    PERSPECTIVE · MAYOR AND COUNCIL MAJORITY (10)
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#605951]">
                    Supporters and labor unions argued that adopting binding clean energy, recycled
                    water, and prevailing wage standards protects neighborhoods without driving
                    jobs and tax revenue to neighboring cities{' '}
                    <a
                      href="https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2"
                    >
                      [The Santa Clara]
                    </a>
                    .
                  </p>
                </div>
                <div className="border-t border-[#C1B398] pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                  <p className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#C1B398] pb-1 inline-block">
                    PERSPECTIVE · DISSENTING VOTE (1) AND NEIGHBORS
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#605951]">
                    Councilmember Pamela Campos and coalitions like{' '}
                    <em>People Over Data Centers</em> argued a 45 day extension was needed to study
                    cumulative grid strain, utility bills, and low frequency noise before reopening
                    the pipeline{' '}
                    <a
                      href="https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2"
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
                  className="inline-flex items-center gap-2 rounded-md border-2 border-[#61A6AB] bg-[#605951] px-4 py-2.5 text-xs font-bold text-[#FBEEC2] hover:opacity-90 transition-opacity"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#ACCEC0]" aria-hidden="true" />
                  <span>Open San Jose Locations Guide</span>
                </button>
                <button
                  type="button"
                  onClick={() => onTabChange('timeline')}
                  className="inline-flex items-center gap-2 rounded-md border border-[#C1B398] bg-[#DEEBE5] px-4 py-2.5 text-xs font-bold text-[#605951] hover:border-[#61A6AB] hover:bg-[#ACCEC0] transition-colors"
                >
                  <span>View Council Timeline</span>
                </button>
              </div>
            </article>

            <aside
              aria-label="December 8 City Council Vote Result"
              className="lg:col-span-4 rounded-xl border-2 border-[#61A6AB] bg-[#DEEBE5] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-[#C1B398] pb-4">
                <span className="text-xs font-bold tracking-wider text-[#605951]">
                  COUNCIL DECISION RECORD
                </span>
                <Calendar className="h-4 w-4 text-[#605951]" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-[#605951]">
                December 8, 2026 Vote
              </h3>
              <p className="mt-2 font-mono text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-4">
                PASSED 10 to 1 · Uniform Standards Effective Immediately
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#605951]">
                The Council adopted mandatory clean energy, recycled water, noise, labor, and fee
                rules immediately, ending the November 17 freeze for roughly 12 queued projects.
                Councilmember Pamela Campos cast the lone <strong>No</strong> vote.
              </p>

              <div className="mt-5 border-t border-[#C1B398] pt-4 space-y-3 text-xs leading-relaxed text-[#605951]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#605951]" aria-hidden="true" />
                  <span>
                    <strong>What happened to the pause:</strong> A last minute memo proposing a 45
                    day extended moratorium failed to gain majority support, reopening project by
                    project permitting under the new rules.
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-2"
                  >
                    <span>Source: KQED</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-2"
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
        {activeTab === 'map' && (
          <div key="map" className="animate-page-enter mt-10">
            <SanJoseMap />
          </div>
        )}

        {/* Subview 3: Chronological City Council Timeline */}
        {activeTab === 'timeline' && (
          <div key="timeline" className="animate-page-enter mt-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5 inline-block">
                  CHRONOLOGICAL RECORD · 4 KEY STAGES
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#605951] sm:text-3xl">
                  Timeline: From Pipeline Surge to the December 8 Vote
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-[#605951]">
                  Verified developments from 2025 through the November 17 emergency pause and
                  December 8 City Council decision.
                </p>
              </div>
              <p className="font-mono text-xs font-semibold text-[#605951] tabular-nums">
                2025 to Dec 8, 2026
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {TIMELINE_EVENTS.map((event, idx) => (
                <article
                  key={event.id}
                  className="flex flex-col justify-between rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold text-[#605951] tabular-nums border-b-2 border-[#61A6AB] pb-0.5">
                        0{idx + 1} · {event.date}
                      </span>
                      <span className="font-mono text-[11px] font-bold uppercase text-[#605951]">
                        {event.statusTag} · {event.phase}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-[#605951] sm:text-xl">
                      {event.title}
                    </h3>
                    <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#605951]">
                      {event.summary}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#605951]">{event.detail}</p>
                  </div>

                  <div className="mt-5 border-t border-[#C1B398] pt-3">
                    <a
                      href={event.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0]"
                    >
                      <span>Source: {event.sourceLabel}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Subview 4: Grid vs. Community Comparison */}
        {activeTab === 'comparison' && (
          <div
            key="comparison"
            className="animate-page-enter mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch"
          >
            <div className="lg:col-span-5 grid grid-cols-1 gap-5">
              <figure className="overflow-hidden rounded-lg border border-[#C1B398] bg-[#DEEBE5]">
                {!substationErr ? (
                  <img
                    src="./src/assets/real/ca_substation.jpg"
                    alt="Actual California PG&E electrical substation and overhead lines at twilight"
                    referrerPolicy="no-referrer"
                    onError={() => setSubstationErr(true)}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 w-full items-center justify-center bg-[#ACCEC0] text-xs font-semibold text-[#605951]">
                    California Electrical Substation Infrastructure
                  </div>
                )}
                <figcaption className="border-t border-[#C1B398] px-4 py-3 text-xs italic text-[#605951]">
                  Fig. 1: Actual California PG&amp;E substation infrastructure (Johan Jönsson,
                  Wikimedia Commons, Creative Commons ShareAlike 4.0).
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-lg border border-[#C1B398] bg-[#DEEBE5]">
                {!linesErr ? (
                  <img
                    src="./src/assets/real/ca_powerlines.jpg"
                    alt="Actual high voltage PG&E 500 kV transmission line tower in California"
                    referrerPolicy="no-referrer"
                    onError={() => setLinesErr(true)}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 w-full items-center justify-center bg-[#ACCEC0] text-xs font-semibold text-[#605951]">
                    California 500 kV Transmission Corridor
                  </div>
                )}
                <figcaption className="border-t border-[#C1B398] px-4 py-3 text-xs italic text-[#605951]">
                  Fig. 2: High voltage PG&amp;E transmission towers carrying regional grid supply
                  (Wikimedia Commons, Creative Commons ShareAlike 3.0).
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5 inline-block">
                  GRID VS. COMMUNITY COMPARISON
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#605951]">
                  Two Competing Realities in Silicon Valley
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                  Why rapid AI infrastructure growth collided with neighborhood capacity concerns.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-md border border-[#C1B398] bg-[#FBEEC2] p-5 space-y-3">
                  <div className="flex items-center gap-2 text-[#605951] border-b-2 border-[#61A6AB] pb-2">
                    <Server className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold tracking-wide text-[#605951]">
                      AI Infrastructure Pace
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#605951]">
                    <li>Roughly 12 queued facilities now advancing under the Dec 8 uniform standards.</li>
                    <li>Facilities drawing 10 MW or more operate 24/7 with high cooling and backup demands.</li>
                    <li>Developers and union trades pushed to avoid an extended 45 day pause.</li>
                  </ul>
                </div>

                <div className="rounded-md border border-[#C1B398] bg-[#FBEEC2] p-5 space-y-3">
                  <div className="flex items-center gap-2 text-[#605951] border-b-2 border-[#ACCEC0] pb-2">
                    <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold tracking-wide text-[#605951]">
                      Local Community Pressures
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#605951]">
                    <li>Residents fear higher utility bills from grid upgrades and surging demand.</li>
                    <li>Neighborhoods in Alviso worry 55 dB limits still miss low frequency noise.</li>
                    <li>Advocates continue demanding cumulative environmental and health reviews.</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-[#C1B398] pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#605951]">
                <span>
                  Cited reporting:{' '}
                  <a
                    href="https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2"
                  >
                    The Santa Clara
                  </a>{' '}
                  ·{' '}
                  <a
                    href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2"
                  >
                    KQED
                  </a>
                </span>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('hidden-costs', 'energy-dashboard')}
                    className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0]"
                  >
                    Next: Energy and Hidden Costs →
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
