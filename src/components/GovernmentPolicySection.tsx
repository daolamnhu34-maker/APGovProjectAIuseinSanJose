import {useState} from 'react';
import {
  Leaf,
  Droplet,
  Landmark,
  ExternalLink,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {POLICY_PROPOSALS} from '../data/reportData';
import HiddenTabGate from './HiddenTabGate';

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
  const [cityHallImgErr, setCityHallImgErr] = useState(false);
  const [openAllGates, setOpenAllGates] = useState(false);

  return (
    <section
      id="policy"
      className="animate-page-enter bg-[#DEEBE5] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b-2 border-[#C1B398] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#605951]">
              <span className="border-b-2 border-[#61A6AB] pb-0.5">
                04. Government Response and Authority
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Adopted Dec 8 Standards vs. Rejected Extension</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#605951] sm:text-4xl lg:text-5xl">
              WHO HAS THE POWER TO CHANGE THIS?
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Policy section views"
            className="flex flex-wrap gap-1.5 rounded-lg border border-[#C1B398] bg-[#FBEEC2] p-1.5"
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

        {/* Subview 1: Adopted Dec 8 Standards vs. Rejected 45 Day Extension */}
        {activeTab === 'standards' && (
          <div key="standards" className="animate-page-enter mt-10 space-y-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-lg border-2 border-[#61A6AB] bg-[#FBEEC2] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5">
                    ADOPTED 10 to 1 · IN EFFECT (DEC 8, 2026)
                  </span>
                  <CheckCircle2 className="h-5 w-5 text-[#605951]" aria-hidden="true" />
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-[#605951]">
                  Data Center Uniform Standards and Moratorium Lifted
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                  Approved 10 to 1 by San Jose City Council and effective immediately. The urgency
                  ordinance enacts renewable energy, recycled water, 55 dB noise, 1,500 foot notice,
                  union labor, and fee rules while ending the Nov 17 freeze for roughly 12 queued
                  projects.
                </p>
                <a
                  href="https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                >
                  <span>Source: City of San Jose Planning</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-lg border border-[#C1B398] border-l-4 border-l-[#605951] bg-[#FBEEC2] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#605951]">
                    REJECTED · 1 to 10 (DEC 8, 2026)
                  </span>
                  <XCircle className="h-5 w-5 text-[#605951]" aria-hidden="true" />
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-[#605951]">
                  Proposed 45 Day Extended Moratorium
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                  Introduced by District 2 Councilmember Pamela Campos alongside community demands
                  for deeper cumulative impact study. The extension failed to gain Council support,
                  leaving Campos as the sole dissenting vote (10 to 1).
                </p>
                <a
                  href="https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                >
                  <span>Source: The Santa Clara and KQED</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl">
                <p className="text-base leading-relaxed text-[#605951]">
                  While state agencies oversee regional utilities and wholesale power markets,{' '}
                  <strong>local government</strong> in San Jose controls land use zoning,
                  conditional permits, and local impact fees. Each core policy example is readable
                  directly below, with optional Hidden Tab Gates for supplementary mechanisms and
                  trade offs plus a full reference digest underneath.
                </p>
              </div>

              <button
                type="button"
                aria-pressed={openAllGates}
                onClick={() => setOpenAllGates((prev) => !prev)}
                className={`rounded-md border-2 border-[#61A6AB] px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                  openAllGates
                    ? 'bg-[#605951] text-[#FBEEC2]'
                    : 'bg-[#FBEEC2] text-[#605951] hover:bg-[#ACCEC0]'
                }`}
              >
                {openAllGates ? 'Close All Policy Tab Gates' : 'Open All Policy Tab Gates'}
              </button>
            </div>

            {/* 3 Policy Example Cards with Core Summary Visible + Discreet Hidden Tab Gates */}
            <div className="space-y-6">
              {POLICY_PROPOSALS.map((policy) => {
                const Icon = POLICY_ICONS[policy.id] ?? Landmark;

                return (
                  <article
                    key={policy.id}
                    id={`policy-${policy.id}`}
                    className="rounded-xl border border-[#C1B398] bg-[#FBEEC2] p-6 sm:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#605951] tabular-nums border-b-2 border-[#61A6AB] pb-0.5">
                        <Icon className="h-4 w-4 shrink-0 text-[#605951]" aria-hidden="true" />
                        <span>
                          {policy.number} · {policy.statusBadge}
                        </span>
                      </span>
                      <a
                        href={policy.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                      >
                        <span>Source: {policy.sourceLabel}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-bold text-[#605951]">
                      {policy.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#605951]">
                      {policy.shortSummary}
                    </p>

                    <div className="mt-4 rounded-md border border-[#C1B398] bg-[#DEEBE5] p-4">
                      <p className="text-xs font-bold uppercase text-[#605951]">
                        Core Effect on Residents
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#605951]">
                        {policy.residentEffects}
                      </p>
                    </div>

                    <HiddenTabGate
                      gateId={`policy-${policy.id}`}
                      forceOpenAll={openAllGates}
                      label="Supplementary policy details (Hidden Tab Gate)"
                      hint="Inspect how it works, resident effects, or key trade offs, or read the full digest below"
                      items={[
                        {
                          id: 'mechanism',
                          label: 'How It Works',
                          title: `Policy Mechanism · ${policy.title}`,
                          body: policy.mechanism,
                        },
                        {
                          id: 'effects',
                          label: 'Effect on Residents',
                          title: `Neighborhood Effects · ${policy.title}`,
                          body: policy.residentEffects,
                        },
                        {
                          id: 'tradeoffs',
                          label: 'Key Trade Offs',
                          title: `Debate and Trade Offs · ${policy.title}`,
                          body: policy.tradeoffs,
                        },
                      ]}
                    />
                  </article>
                );
              })}
            </div>

            {/* Policy Reference Digest */}
            <div
              id="policy-digest"
              className="rounded-xl border border-[#C1B398] bg-[#ACCEC0] p-6 sm:p-8"
            >
              <h2 className="font-display text-xl font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-2 inline-block">
                Policy Reference Digest
              </h2>
              <p className="mt-2 text-sm text-[#605951]">
                Every mechanism, resident effect, and trade off inside the policy tab gates above is
                printed openly below.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
                {POLICY_PROPOSALS.map((policy) => (
                  <div
                    key={policy.id}
                    className="rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-5 space-y-3"
                  >
                    <h3 className="font-display text-base font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-1">
                      {policy.number}. {policy.title}
                    </h3>
                    <div>
                      <p className="text-xs font-bold uppercase text-[#605951]">How It Works</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#605951]">
                        {policy.mechanism}
                      </p>
                    </div>
                    <div className="border-t border-[#C1B398] pt-2.5">
                      <p className="text-xs font-bold uppercase text-[#605951]">
                        Effect on Residents
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#605951]">
                        {policy.residentEffects}
                      </p>
                    </div>
                    <div className="border-t border-[#C1B398] pt-2.5">
                      <p className="text-xs font-bold uppercase text-[#605951]">Key Trade Offs</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#605951]">
                        {policy.tradeoffs}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Different Viewpoints on the Policy Outcome */}
            <div className="rounded-xl border border-[#C1B398] bg-[#FBEEC2] p-6 sm:p-8">
              <p className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5 inline-block">
                DIFFERENT VIEWPOINTS ON THE DEC 8 POLICY PACKAGE
              </p>
              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-4">
                  <h3 className="text-sm font-bold text-[#605951]">City Leaders and Developers</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#605951]">
                    Supporters view the 10 to 1 ordinance as a realistic middle ground, requiring
                    clean power, recycled water, and fees without pushing regional computing growth
                    out of San Jose{' '}
                    <a
                      href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                    >
                      [KQED]
                    </a>
                    .
                  </p>
                </div>
                <div className="rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-4">
                  <h3 className="text-sm font-bold text-[#605951]">Union Trades and Workers</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#605951]">
                    Local labor unions backed adopting the standards immediately because prevailing
                    wage, local hiring, and apprenticeship rules tie roughly 12 builds to union jobs{' '}
                    <a
                      href="https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                    >
                      [The Santa Clara]
                    </a>
                    .
                  </p>
                </div>
                <div className="rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-4">
                  <h3 className="text-sm font-bold text-[#605951]">
                    Residents and Climate Advocates
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#605951]">
                    Critics argue that individual project reviews ignore cumulative grid strain and
                    that a 55 dB limit does not stop low frequency infrasound near neighborhoods{' '}
                    <a
                      href="https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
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
            className="animate-page-enter mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
              <p className="text-xs font-bold tracking-wider text-[#605951] border-b-2 border-[#61A6AB] pb-0.5 inline-block self-start">
                BRANCHES OF GOVERNMENT AND LOCAL PUBLIC POLICY
              </p>
              <h2 className="font-display text-2xl font-bold text-[#605951] sm:text-3xl">
                How Local Government Branches Share Power and Oversight
              </h2>
              <p className="text-sm leading-relaxed text-[#605951] sm:text-base">
                San Jose&rsquo;s data center rules show how <strong>branches of government</strong>{' '}
                operate inside <strong>local government</strong>. The{' '}
                <strong>San Jose City Council</strong> acts as the legislative body, passing zoning
                ordinances, local development fees, and public policy rules such as the December 8
                Large Energy Projects Uniform Development Standards.
              </p>
              <p className="text-sm leading-relaxed text-[#605951] sm:text-base">
                Meanwhile, the Mayor helps guide city priorities while executive departments,
                including the Planning Division, Code Enforcement, and San José Clean Energy, carry
                out permit reviews and annual compliance audits{' '}
                <a
                  href="https://www.sanjoseinside.com/news/san-jose-oks-strict-rules-on-new-data-centers/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                >
                  [San Jose Inside]
                </a>
                . At the state level, agencies like the California Energy Commission license major
                facilities while courts review legal challenges if disputes arise.
              </p>
              <p className="text-sm leading-relaxed text-[#605951] sm:text-base">
                Even after Council voted 10 to 1 on <strong>December 8, 2026</strong> to lift the
                three week pause, each of the roughly 12 queued projects must still undergo
                individual permitting, where residents within the expanded <strong>1,500 foot</strong>{' '}
                notice radius can appeal projects to the City Council and demand active public
                enforcement.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="https://www.sanjoseca.gov/your-government/departments-offices/office-of-the-city-clerk/city-council-agendas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#61A6AB] bg-[#605951] px-4 py-2.5 text-xs font-bold text-[#FBEEC2] hover:opacity-90 transition-opacity"
                >
                  <span>Official City Council Agendas</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border-2 border-[#61A6AB] bg-[#FBEEC2] px-4 py-2.5 text-xs font-bold text-[#605951] hover:bg-[#ACCEC0] transition-colors"
                >
                  <span>Adopted Standards (City Planning)</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-xl border border-[#C1B398] bg-[#FBEEC2]">
                {!cityHallImgErr ? (
                  <img
                    src="./src/assets/real/sj_city_hall.jpg"
                    alt="Actual photograph of San Jose City Hall glass rotunda in downtown San Jose"
                    referrerPolicy="no-referrer"
                    onError={() => setCityHallImgErr(true)}
                    className="h-64 w-full object-cover sm:h-72"
                  />
                ) : (
                  <div className="flex h-64 w-full items-center justify-center bg-[#ACCEC0] text-xs font-semibold text-[#605951]">
                    San Jose City Hall
                  </div>
                )}
                <figcaption className="border-t border-[#C1B398] px-4 py-3 text-xs italic text-[#605951]">
                  Fig. 4: San Jose City Hall rotunda, where City Council voted 10 to 1 on December 8,
                  2026 to enact data center standards (HarshLight, Wikimedia Commons, CC BY 2.0).
                </figcaption>
              </figure>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
