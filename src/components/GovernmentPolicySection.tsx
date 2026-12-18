import {useState} from 'react';
import {
  Leaf,
  Droplet,
  Landmark,
  ChevronDown,
  ExternalLink,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {POLICY_PROPOSALS} from '../data/reportData';

interface GovernmentPolicySectionProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  {id: 'standards', label: 'Adopted Rules vs. Rejected Pause'},
  {id: 'local-gov', label: 'Local Government Role and Oversight'},
];

const POLICY_ICONS: Record<string, typeof Leaf> = {
  'carbon-neutral': Leaf,
  'potable-water': Droplet,
  'impact-fees': Landmark,
};

export default function GovernmentPolicySection({
  activeTab,
  onTabChange,
}: GovernmentPolicySectionProps) {
  const [expandedId, setExpandedId] = useState<string>('carbon-neutral');
  const [cityHallImgErr, setCityHallImgErr] = useState(false);

  const togglePolicy = (id: string) => {
    setExpandedId((current) => (current === id ? '' : id));
  };

  return (
    <section id="policy" className="animate-page-enter bg-[#0D111A] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#FF6B1A]">
              04. Government Response and Authority{' '}
              <span aria-hidden="true" className="mx-2 text-slate-600">/</span>{' '}
              <span className="text-[#38BDF8]">Adopted Dec 8 Standards vs. Rejected Extension</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              WHO HAS THE POWER TO CHANGE THIS?
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Policy section views"
            className="flex flex-wrap gap-1.5 rounded-lg border border-slate-800 bg-[#080A0F] p-1"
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

        {/* Subview 1: Adopted Dec 8 Standards vs. Rejected 45 Day Extension */}
        {activeTab === 'standards' && (
          <div key="standards" className="animate-page-enter mt-10 space-y-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-[#38BDF8]/50 bg-[#080A0F] p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#38BDF8]">
                    ADOPTED 10 to 1 · IN EFFECT (DEC 8, 2026)
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                </div>
                <h2 className="mt-2 font-display text-lg font-bold text-white">
                  Data Center Uniform Standards and Moratorium Lifted
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Approved 10 to 1 by San Jose City Council and effective immediately. The urgency
                  ordinance enacts renewable energy, recycled water, 55 dB noise, 1,500 foot notice,
                  union labor, and fee rules while ending the Nov 17 freeze for roughly 12 queued
                  projects.
                </p>
                <a
                  href="https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#38BDF8] hover:underline"
                >
                  <span>Source: City of San Jose Planning</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-lg border border-[#FF6B1A]/60 bg-[#080A0F] p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#FF6B1A]">
                    REJECTED · 1 to 10 (DEC 8, 2026)
                  </span>
                  <XCircle className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
                </div>
                <h2 className="mt-2 font-display text-lg font-bold text-white">
                  Proposed 45 Day Extended Moratorium
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Introduced by District 2 Councilmember Pamela Campos alongside community demands
                  for deeper cumulative impact study. The extension failed to gain Council support,
                  leaving Campos as the sole dissenting vote (10 to 1).
                </p>
                <a
                  href="https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#FACC15] hover:underline"
                >
                  <span>Source: The Santa Clara and KQED</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <p className="max-w-3xl text-base leading-relaxed text-slate-300">
              While state agencies oversee regional utilities and wholesale power markets,{' '}
              <strong className="font-semibold text-white">local government</strong> in San Jose
              controls land use zoning, conditional permits, and local impact fees. Select any
              adopted policy below to inspect how it works, resident effects, and remaining trade
              offs.
            </p>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {POLICY_PROPOSALS.map((policy, idx) => {
                const Icon = POLICY_ICONS[policy.id] ?? Landmark;
                const isOpen = expandedId === policy.id;

                return (
                  <div
                    key={policy.id}
                    className={`card-hover-sheen animate-stagger-${idx + 1} flex flex-col justify-between rounded-lg border transition-colors duration-150 ${
                      isOpen
                        ? 'border-[#FF6B1A] bg-[#131823]'
                        : 'border-slate-800 bg-[#080A0F]/90 hover:border-slate-700'
                    }`}
                  >
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-[#38BDF8] tabular-nums">
                          {policy.number} · {policy.statusBadge}
                        </span>
                        <Icon
                          className={`h-5 w-5 shrink-0 ${
                            policy.id === 'potable-water' ? 'text-[#38BDF8]' : 'text-[#FF6B1A]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      <h2 className="mt-4 font-display text-xl font-bold text-white">
                        {policy.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {policy.shortSummary}
                      </p>

                      <div className="mt-4">
                        <a
                          href={policy.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#38BDF8] hover:underline"
                        >
                          <span>Source: {policy.sourceLabel}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => togglePolicy(policy.id)}
                        aria-expanded={isOpen}
                        className="mt-5 inline-flex w-full items-center justify-between rounded-md border border-slate-800 bg-[#0D111A] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                      >
                        <span>{isOpen ? 'Hide Policy Analysis' : 'Inspect Policy Effects'}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#FF6B1A] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {isOpen && (
                      <div className="animate-page-enter border-t border-slate-800 bg-[#0D111A]/60 p-6 sm:p-7 space-y-4 text-sm">
                        <div>
                          <h3 className="text-xs font-semibold tracking-wider text-[#FACC15]">
                            HOW IT WORKS
                          </h3>
                          <p className="mt-1.5 leading-relaxed text-slate-300">
                            {policy.mechanism}
                          </p>
                        </div>
                        <div className="border-t border-slate-800/80 pt-3">
                          <h3 className="text-xs font-semibold tracking-wider text-[#38BDF8]">
                            EFFECT ON RESIDENTS
                          </h3>
                          <p className="mt-1.5 leading-relaxed text-slate-300">
                            {policy.residentEffects}
                          </p>
                        </div>
                        <div className="border-t border-slate-800/80 pt-3">
                          <h3 className="text-xs font-semibold tracking-wider text-slate-400">
                            KEY TRADE OFFS
                          </h3>
                          <p className="mt-1.5 leading-relaxed text-slate-400">
                            {policy.tradeoffs}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Different Viewpoints on the Policy Outcome */}
            <div className="rounded-lg border border-slate-800 bg-[#080A0F] p-6">
              <p className="font-mono text-xs font-semibold text-[#FACC15]">
                DIFFERENT VIEWPOINTS ON THE DEC 8 POLICY PACKAGE
              </p>
              <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div>
                  <h3 className="text-sm font-bold text-white">City Leaders and Developers</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Supporters view the 10 to 1 ordinance as a realistic middle ground, requiring
                    clean power, recycled water, and fees without pushing regional computing growth
                    out of San Jose{' '}
                    <a
                      href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#38BDF8] hover:underline"
                    >
                      [KQED]
                    </a>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Union Trades and Workers</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Local labor unions backed adopting the standards immediately because prevailing
                    wage, local hiring, and apprenticeship rules tie roughly 12 builds to union jobs{' '}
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
                <div>
                  <h3 className="text-sm font-bold text-white">Residents and Climate Advocates</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Critics argue that individual project reviews ignore cumulative grid strain and
                    that a 55 dB limit does not stop low frequency infrasound near neighborhoods{' '}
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
            </div>
          </div>
        )}

        {/* Subview 2: Local Government Role, Branches of Government and Oversight */}
        {activeTab === 'local-gov' && (
          <div
            key="local-gov"
            className="animate-page-enter mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch"
          >
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#38BDF8]">
                BRANCHES OF GOVERNMENT AND LOCAL PUBLIC POLICY
              </p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                How Local Government Branches Share Power and Oversight
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                San Jose&rsquo;s data center rules show how <strong className="text-white">branches of government</strong>{' '}
                operate inside <strong className="text-white">local government</strong>. The{' '}
                <strong className="text-white">San Jose City Council</strong> acts as the legislative
                body, passing zoning ordinances, local development fees, and public policy rules
                such as the December 8 Large Energy Projects Uniform Development Standards.
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Meanwhile, the Mayor helps guide city priorities while executive departments,
                including the Planning Division, Code Enforcement, and San José Clean Energy, carry
                out permit reviews and annual compliance audits{' '}
                <a
                  href="https://www.sanjoseinside.com/news/san-jose-oks-strict-rules-on-new-data-centers/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#38BDF8] hover:underline"
                >
                  [San Jose Inside]
                </a>
                . At the state level, agencies like the California Energy Commission license major
                facilities while courts review legal challenges if disputes arise.
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Even after Council voted 10 to 1 on <strong className="text-white">December 8, 2026</strong>{' '}
                to lift the three week pause, each of the roughly 12 queued projects must still
                undergo individual permitting, where residents within the expanded{' '}
                <strong className="text-white">1,500 foot</strong> notice radius can appeal projects
                to the City Council and demand active public enforcement.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="https://www.sanjoseca.gov/your-government/departments-offices/office-of-the-city-clerk/city-council-agendas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#38BDF8] px-4 py-2.5 text-xs font-bold text-[#080A0F] hover:bg-[#FACC15] transition-colors"
                >
                  <span>Official City Council Agendas</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#080A0F] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#FACC15] hover:text-[#FACC15] transition-colors"
                >
                  <span>Adopted Standards (City Planning)</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 overflow-hidden rounded-lg border border-slate-800 bg-[#080A0F]">
              <div className="relative h-64 w-full sm:h-72 lg:h-full lg:min-h-[320px]">
                {!cityHallImgErr ? (
                  <img
                    src="./src/assets/real/sj_city_hall.jpg"
                    alt="Actual photograph of San Jose City Hall glass rotunda in downtown San Jose"
                    referrerPolicy="no-referrer"
                    onError={() => setCityHallImgErr(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#131823] text-xs text-slate-400">
                    San Jose City Hall
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F] via-[#080A0F]/25 to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 text-xs italic text-slate-200">
                  Fig. 4: San Jose City Hall rotunda, where City Council voted 10 to 1 on December 8,
                  2026 to enact data center standards (HarshLight, Wikimedia Commons, CC BY 2.0).
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
