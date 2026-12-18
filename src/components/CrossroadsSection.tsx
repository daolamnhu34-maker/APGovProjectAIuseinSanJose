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
  {id: 'brief', label: 'The Dec 8 Vote'},
  {id: 'map', label: 'San Jose Sites'},
  {id: 'timeline', label: 'Timeline'},
  {id: 'comparison', label: 'Grid vs. Neighborhoods'},
];

export default function CrossroadsSection({
  activeTab,
  onTabChange,
  onNavigate,
}: CrossroadsSectionProps) {
  const [substationErr, setSubstationErr] = useState(false);
  const [linesErr, setLinesErr] = useState(false);

  return (
    <section id="crossroads" className="animate-page-enter bg-[#FBEEC2] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b-2 border-[#C1B398] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#605951]">
              <span className="border-b-2 border-[#61A6AB] pb-0.5">01. What Happened</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>San Jose City Council and Land Use</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#605951] sm:text-4xl lg:text-5xl">
              San Jose Is at a Crossroads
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
                The Fight Over New Data Centers
              </h2>
              <p>
                For years, San Jose wanted more tech offices because they brought jobs and tax
                money. AI data centers are different. They are windowless buildings packed with
                servers that run all day and night. Each one can ask for tens of megawatts of power,
                constant cooling, and rows of backup diesel generators.
              </p>
              <p>
                Around a dozen big data center projects applied to build in San Jose. Neighbors and
                climate groups pushed back. On <strong className="font-bold">November 17, 2026</strong>
                , the City Council unanimously passed a three week freeze after news broke that a
                huge Google project on Disk Drive in Alviso might get approved under older rules{' '}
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
                On <strong className="font-bold">December 8, 2026</strong>, after about 220 public
                comments, the Council voted{' '}
                <strong className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-4">
                  10 to 1
                </strong>{' '}
                to pass strict new standards right away and end the pause. That reopened permitting
                for roughly 12 queued projects. Councilmember Pamela Campos cast the only No vote
                because she wanted a 45 day pause extension{' '}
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
                    Why 10 Councilmembers Voted Yes
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#605951]">
                    Supporters and unions said the new clean energy, water, and union wage rules
                    protect residents without pushing jobs and taxes to other cities{' '}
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
                    Why Campos and Neighbors Disagreed
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#605951]">
                    Councilmember Pamela Campos and groups like <em>People Over Data Centers</em>{' '}
                    wanted 45 more days to study total grid strain, electric bills, and low rumble
                    noise before letting projects move ahead{' '}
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
                  <span>See San Jose Sites</span>
                </button>
                <button
                  type="button"
                  onClick={() => onTabChange('timeline')}
                  className="inline-flex items-center gap-2 rounded-md border border-[#C1B398] bg-[#DEEBE5] px-4 py-2.5 text-xs font-bold text-[#605951] hover:border-[#61A6AB] hover:bg-[#ACCEC0] transition-colors"
                >
                  <span>View Timeline</span>
                </button>
              </div>
            </article>

            <aside
              aria-label="December 8 City Council Vote Result"
              className="lg:col-span-4 rounded-xl border-2 border-[#61A6AB] bg-[#DEEBE5] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-[#C1B398] pb-4">
                <span className="text-xs font-bold tracking-wider text-[#605951]">
                  How Council Voted
                </span>
                <Calendar className="h-4 w-4 text-[#605951]" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-[#605951]">
                December 8, 2026
              </h3>
              <p className="mt-2 font-mono text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-4">
                Passed 10 to 1 · Rules Active Now
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#605951]">
                The Council passed clean power, recycled water, noise, union wage, and fee rules
                right away. That ended the Nov 17 freeze for about 12 projects. Pamela Campos was
                the only <strong>No</strong> vote.
              </p>

              <div className="mt-5 border-t border-[#C1B398] pt-4 space-y-3 text-xs leading-relaxed text-[#605951]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#605951]" aria-hidden="true" />
                  <span>
                    <strong>What changed:</strong> A 45 day pause extension failed, so each project
                    now goes through city review one by one under the new rules.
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
                  Step by Step
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#605951] sm:text-3xl">
                  How We Got to the December 8 Vote
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-[#605951]">
                  Here is how the debate unfolded from 2025 through December 2026.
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
                      <span className="font-mono text-[11px] font-bold text-[#605951]">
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
                    alt="California PG&E electrical substation and overhead lines at twilight"
                    referrerPolicy="no-referrer"
                    onError={() => setSubstationErr(true)}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 w-full items-center justify-center bg-[#ACCEC0] text-xs font-semibold text-[#605951]">
                    California Electrical Substation
                  </div>
                )}
                <figcaption className="border-t border-[#C1B398] px-4 py-3 text-xs italic text-[#605951]">
                  Fig. 1: California PG&amp;E substation (Johan Jönsson, Wikimedia Commons, CC SA 4.0).
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-lg border border-[#C1B398] bg-[#DEEBE5]">
                {!linesErr ? (
                  <img
                    src="./src/assets/real/ca_powerlines.jpg"
                    alt="High voltage PG&E 500 kV transmission line tower in California"
                    referrerPolicy="no-referrer"
                    onError={() => setLinesErr(true)}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 w-full items-center justify-center bg-[#ACCEC0] text-xs font-semibold text-[#605951]">
                    California 500 kV Power Lines
                  </div>
                )}
                <figcaption className="border-t border-[#C1B398] px-4 py-3 text-xs italic text-[#605951]">
                  Fig. 2: High voltage PG&amp;E power towers (Wikimedia Commons, CC SA 3.0).
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5 inline-block">
                  Side by Side
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#605951]">
                  Two Sides of San Jose&rsquo;s Growth
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                  Big power needs ran straight into neighborhood limits.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-md border border-[#C1B398] bg-[#FBEEC2] p-5 space-y-3">
                  <div className="flex items-center gap-2 text-[#605951] border-b-2 border-[#61A6AB] pb-2">
                    <Server className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold text-[#605951]">
                      What Developers Need
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#605951]">
                    <li>About 12 sites in line can move forward under the Dec 8 rules.</li>
                    <li>Buildings using 10 MW or more need power, cooling, and backup units 24/7.</li>
                    <li>Builders and unions wanted to avoid a longer 45 day freeze.</li>
                  </ul>
                </div>

                <div className="rounded-md border border-[#C1B398] bg-[#FBEEC2] p-5 space-y-3">
                  <div className="flex items-center gap-2 text-[#605951] border-b-2 border-[#ACCEC0] pb-2">
                    <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold text-[#605951]">
                      What Neighbors Worry About
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#605951]">
                    <li>People worry paying for grid upgrades will raise monthly electric bills.</li>
                    <li>Alviso neighbors say a 55 dB limit misses deep low frequency hum.</li>
                    <li>Groups still want studies that check all projects together.</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-[#C1B398] pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#605951]">
                <span>
                  Sources:{' '}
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
                    Next: Power and Hidden Costs →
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
