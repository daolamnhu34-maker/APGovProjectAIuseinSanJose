import {useState} from 'react';
import {Zap, Volume2, Wind, Droplets, ExternalLink} from 'lucide-react';
import {HIDDEN_COSTS, type HiddenCostItem} from '../data/reportData';
import EnergyDashboard from './EnergyDashboard';
import HiddenTabGate from './HiddenTabGate';

interface HiddenCostsSectionProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  {id: 'energy-dashboard', label: 'Energy and Megawatt Dashboard'},
  {id: 'explorer', label: 'Environmental Impact (4 Pillars)'},
  {id: 'gallery', label: 'Actual Infrastructure Photos'},
];

const COST_ICONS: Record<HiddenCostItem['id'], typeof Zap> = {
  energy: Zap,
  noise: Volume2,
  air: Wind,
  water: Droplets,
};

export default function HiddenCostsSection({
  activeTab,
  onTabChange,
}: HiddenCostsSectionProps) {
  const [imgErrMap, setImgErrMap] = useState<Record<string, boolean>>({});
  const [openAllGates, setOpenAllGates] = useState<boolean>(false);

  const handleImgError = (key: string) => {
    setImgErrMap((prev) => ({...prev, [key]: true}));
  };

  return (
    <section
      id="hidden-costs"
      className="animate-page-enter bg-[#DEEBE5] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b-2 border-[#C1B398] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#605951]">
              <span className="border-b-2 border-[#61A6AB] pb-0.5">
                02. Energy and Environmental Impact
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Power Grid, Water, Noise and Air</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#605951] sm:text-4xl lg:text-5xl">
              WHAT DOES IT COST TO POWER AI?
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Hidden Costs section views"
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

        {/* Subview 1: Energy and Megawatt Dashboard */}
        {activeTab === 'energy-dashboard' && (
          <div key="energy-dashboard" className="animate-page-enter">
            <EnergyDashboard />
          </div>
        )}

        {/* Subview 2: Environmental Impact (4 Pillars with Hidden Tab Gates + Reference Digest) */}
        {activeTab === 'explorer' && (
          <div key="explorer" className="animate-page-enter mt-10 space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5 inline-block">
                  ENVIRONMENTAL IMPACT (4 PILLARS)
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#605951] sm:text-3xl">
                  Energy, Noise, Air and Water Impacts
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-[#605951]">
                  Core infrastructure facts and step breakdowns appear openly below. Optional Hidden
                  Tab Gates let you inspect resident concerns or adopted policies in place, and
                  every detail also appears in the reference digest underneath.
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
                {openAllGates ? 'Close All Tab Gates' : 'Open All Tab Gates'}
              </button>
            </div>

            <div className="space-y-8">
              {HIDDEN_COSTS.map((cost) => {
                const Icon = COST_ICONS[cost.id];

                return (
                  <article
                    key={cost.id}
                    id={`pillar-${cost.id}`}
                    className="rounded-xl border border-[#C1B398] bg-[#FBEEC2] p-6 sm:p-8"
                  >
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                      <div className="lg:col-span-7 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#605951] tabular-nums border-b-2 border-[#61A6AB] pb-0.5">
                            <Icon className="h-4 w-4 text-[#605951]" aria-hidden="true" />
                            <span>
                              {cost.title} · {cost.keyMetricLabel}: {cost.keyMetricValue}
                            </span>
                          </div>
                          <a
                            href={cost.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                          >
                            <span>Source: {cost.sourceLabel}</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </div>

                        <h3 className="font-display text-2xl font-bold text-[#605951]">
                          {cost.headline}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#605951]">{cost.summary}</p>

                        {/* 3 Step Story Chain */}
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          {cost.visualSteps.map((vs) => (
                            <div
                              key={vs.step}
                              className="rounded-md border border-[#C1B398] bg-[#DEEBE5] p-3.5"
                            >
                              <p className="font-mono text-[11px] font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-1 inline-block">
                                {vs.step}
                              </p>
                              <p className="mt-2 text-xs leading-relaxed text-[#605951]">
                                {vs.detail}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="rounded-md border border-[#C1B398] bg-[#DEEBE5] p-4">
                          <h4 className="text-xs font-bold tracking-wider text-[#605951]">
                            VERIFIED INFRASTRUCTURE CONTEXT
                          </h4>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#605951]">
                            {cost.verifiedContext}
                          </p>
                        </div>
                      </div>

                      <div className="lg:col-span-5">
                        <figure className="overflow-hidden rounded-lg border border-[#C1B398] bg-[#DEEBE5]">
                          {!imgErrMap[cost.id] ? (
                            <img
                              src={cost.imageSrc}
                              alt={cost.imageAlt}
                              referrerPolicy="no-referrer"
                              onError={() => handleImgError(cost.id)}
                              className="h-56 w-full object-cover sm:h-64"
                            />
                          ) : (
                            <div className="flex h-56 w-full items-center justify-center bg-[#ACCEC0] text-xs font-semibold text-[#605951]">
                              {cost.shortLabel} Infrastructure
                            </div>
                          )}
                          <figcaption className="border-t border-[#C1B398] px-4 py-3 text-xs italic text-[#605951]">
                            {cost.imageCaption}
                          </figcaption>
                        </figure>
                      </div>
                    </div>

                    <HiddenTabGate
                      gateId={`cost-${cost.id}`}
                      forceOpenAll={openAllGates}
                      hint="Select a tab to inspect local impact or policy response, or read all notes in the digest below"
                      items={[
                        {
                          id: 'concerns',
                          label: 'Why Residents Are Concerned',
                          title: `Resident Impact · ${cost.shortLabel}`,
                          body: cost.communityImpact,
                        },
                        {
                          id: 'policy',
                          label: 'Adopted Policy Response',
                          title: `December 8 Policy Rule · ${cost.shortLabel}`,
                          body: cost.policyConnection,
                        },
                      ]}
                    />
                  </article>
                );
              })}
            </div>

            {/* Reference Digest */}
            <div
              id="environmental-digest"
              className="rounded-xl border border-[#C1B398] bg-[#ACCEC0] p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-2 inline-block">
                Environmental Reference Digest
              </h3>
              <p className="mt-2 text-sm text-[#605951]">
                All resident concerns and adopted December 8 policy responses from the tab gates
                above also appear openly below.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {HIDDEN_COSTS.map((cost) => (
                  <div
                    key={cost.id}
                    className="rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-5 space-y-3"
                  >
                    <h4 className="font-display text-base font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-1 inline-block">
                      {cost.shortLabel} ({cost.keyMetricValue})
                    </h4>
                    <div>
                      <p className="text-xs font-bold uppercase text-[#605951]">
                        Why Residents Are Concerned
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#605951]">
                        {cost.communityImpact}
                      </p>
                    </div>
                    <div className="border-t border-[#C1B398] pt-2.5">
                      <p className="text-xs font-bold uppercase text-[#605951]">
                        Adopted Policy Response
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#605951]">
                        {cost.policyConnection}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Subview 3: Actual Infrastructure Photos Gallery */}
        {activeTab === 'gallery' && (
          <div key="gallery" className="animate-page-enter mt-10">
            <p className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5 inline-block">
              DOCUMENTARY PHOTOGRAPHY
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#605951]">
              Actual Infrastructure Photos
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#605951] max-w-2xl">
              Actual documentary photographs showing the physical machinery behind everyday AI
              queries, including server halls, cooling towers, rooftop fan rows, and diesel standby
              units.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-lg border border-[#C1B398] bg-[#FBEEC2]">
                <img
                  src="./src/assets/real/datacenter_servers.jpg"
                  alt="Actual server racks inside a data center"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover border-b border-[#C1B398]"
                />
                <figcaption className="p-4">
                  <h3 className="font-display text-sm font-bold text-[#605951]">
                    Server and Power Distribution
                  </h3>
                  <p className="mt-1 text-xs text-[#605951]">
                    Dense compute aisles draw nonstop electrical loads of 10 MW or more (Carl
                    Lender, Wikimedia Commons, CC BY 2.0).
                  </p>
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-lg border border-[#C1B398] bg-[#FBEEC2]">
                <img
                  src="./src/assets/real/datacenter_roof.jpg"
                  alt="Actual aerial photo of data center rooftop cooling and generators"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover border-b border-[#C1B398]"
                />
                <figcaption className="p-4">
                  <h3 className="font-display text-sm font-bold text-[#605951]">
                    Rooftop Chiller and Generator Rows
                  </h3>
                  <p className="mt-1 text-xs text-[#605951]">
                    Continuous rooftop fan banks and standby generator rows generate 24/7 ambient
                    hum (Rsparks3, Wikimedia Commons, CC0).
                  </p>
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-lg border border-[#C1B398] bg-[#FBEEC2]">
                <img
                  src="./src/assets/real/industrial_standby_generator.jpg"
                  alt="Actual standby diesel generator unit being installed"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover border-b border-[#C1B398]"
                />
                <figcaption className="p-4">
                  <h3 className="font-display text-sm font-bold text-[#605951]">
                    Industrial Standby Diesel Units
                  </h3>
                  <p className="mt-1 text-xs text-[#605951]">
                    Backup generators raise neighborhood particulate emissions concerns during
                    testing and outages (PEO ACWA, Wikimedia Commons, CC BY 2.0).
                  </p>
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-lg border border-[#C1B398] bg-[#FBEEC2]">
                <img
                  src="./src/assets/real/datacenter_cooling.jpg"
                  alt="Actual data center rooftop cooling towers"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover border-b border-[#C1B398]"
                />
                <figcaption className="p-4">
                  <h3 className="font-display text-sm font-bold text-[#605951]">
                    Evaporative Cooling Arrays
                  </h3>
                  <p className="mt-1 text-xs text-[#605951]">
                    Cooling requirements drove San Jose&rsquo;s adopted Dec 8 ban on using potable
                    drinking water (Rsparks3, Wikimedia Commons, CC0).
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
