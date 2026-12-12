import {useState} from 'react';
import {Zap, Volume2, Wind, Droplets, ArrowUpRight, ExternalLink} from 'lucide-react';
import {HIDDEN_COSTS, type HiddenCostItem} from '../data/reportData';
import EnergyDashboard from './EnergyDashboard';

interface HiddenCostsSectionProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  {id: 'energy-dashboard', label: 'Energy & Megawatt Dashboard'},
  {id: 'explorer', label: 'Environmental Impact (4 Pillars)'},
  {id: 'gallery', label: 'Real Infrastructure Photos'},
];

const COST_ICONS: Record<HiddenCostItem['id'], typeof Zap> = {
  energy: Zap,
  noise: Volume2,
  air: Wind,
  water: Droplets,
};

export default function HiddenCostsSection({activeTab, onTabChange}: HiddenCostsSectionProps) {
  const [selectedCostId, setSelectedCostId] = useState<HiddenCostItem['id']>('energy');
  const [imgErrMap, setImgErrMap] = useState<Record<string, boolean>>({});

  const selectedCost =
    HIDDEN_COSTS.find((item) => item.id === selectedCostId) ?? HIDDEN_COSTS[0];

  const handleImgError = (key: string) => {
    setImgErrMap((prev) => ({...prev, [key]: true}));
  };

  return (
    <section id="hidden-costs" className="animate-page-enter bg-[#0D111A] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#FF6B1A]">
              02. Energy &amp; Environmental Impact{' '}
              <span aria-hidden="true" className="mx-2 text-slate-600">/</span>{' '}
              <span className="text-[#38BDF8]">Power Grid, Water, Noise &amp; Air</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              WHAT DOES IT COST TO POWER AI?
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Hidden Costs section views"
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

        {/* Sub-view 1: Energy & Megawatt Dashboard */}
        {activeTab === 'energy-dashboard' && <EnergyDashboard />}

        {/* Sub-view 2: Interactive 4-Pillar Environmental Impact Explorer */}
        {activeTab === 'explorer' && (
          <div key="explorer" className="animate-page-enter mt-10">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HIDDEN_COSTS.map((cost, idx) => {
                const Icon = COST_ICONS[cost.id];
                const isSelected = cost.id === selectedCostId;
                const isWaterOrGrid = cost.id === 'water' || cost.id === 'energy';

                return (
                  <button
                    key={cost.id}
                    type="button"
                    onClick={() => setSelectedCostId(cost.id)}
                    aria-expanded={isSelected}
                    className={`card-hover-sheen animate-stagger-${idx + 1} group flex flex-col justify-between rounded-lg border p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                      isSelected
                        ? 'border-[#FF6B1A] bg-[#131823]'
                        : 'border-slate-800 bg-[#080A0F]/80 hover:border-slate-700 hover:bg-[#131823]/70'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon
                          className={`h-5 w-5 ${
                            isSelected
                              ? 'text-[#FACC15]'
                              : isWaterOrGrid
                                ? 'text-[#38BDF8]'
                                : 'text-[#FF6B1A]'
                          }`}
                          aria-hidden="true"
                        />
                        <ArrowUpRight
                          className={`h-4 w-4 transition-transform duration-150 ${
                            isSelected
                              ? 'text-[#FACC15] translate-x-0.5 -translate-y-0.5'
                              : 'text-slate-600 group-hover:text-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <h2 className="mt-4 font-display text-base font-bold tracking-wide text-white">
                        {cost.title}
                      </h2>
                      <p className="mt-1 text-xs font-medium text-slate-400">{cost.shortLabel}</p>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{cost.summary}</p>
                    </div>

                    <div className="mt-5 border-t border-slate-800 pt-3 flex items-baseline justify-between gap-2">
                      <span className="text-[11px] text-slate-500">{cost.keyMetricLabel}</span>
                      <span className="font-mono text-xs font-semibold text-[#FACC15] tabular-nums">
                        {cost.keyMetricValue}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              key={selectedCost.id}
              className="animate-page-enter mt-6 grid grid-cols-1 gap-8 rounded-lg border border-slate-800 bg-[#131823] p-6 sm:p-8 lg:grid-cols-12 lg:items-stretch"
            >
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs font-semibold text-[#FACC15] tabular-nums">
                      {selectedCost.title}{' '}
                      <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>{' '}
                      {selectedCost.keyMetricLabel}: {selectedCost.keyMetricValue}
                    </p>
                    <a
                      href={selectedCost.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#38BDF8] hover:underline"
                    >
                      <span>Source: {selectedCost.sourceLabel}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    {selectedCost.headline}
                  </h2>
                </div>

                {/* Visual 3-step Storytelling Chain */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {selectedCost.visualSteps.map((vs, stepIdx) => (
                    <div
                      key={vs.step}
                      className="rounded-md border border-slate-800 bg-[#080A0F] p-3.5"
                    >
                      <p
                        className={`font-mono text-[11px] font-bold ${
                          stepIdx === 0
                            ? 'text-[#FF6B1A]'
                            : stepIdx === 1
                              ? 'text-[#FACC15]'
                              : 'text-[#38BDF8]'
                        }`}
                      >
                        {vs.step}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{vs.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-5 border-t border-slate-800 pt-5">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wider text-slate-400">
                      VERIFIED INFRASTRUCTURE CONTEXT
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                      {selectedCost.verifiedContext}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 border-t border-slate-800/80 pt-5">
                    <div>
                      <h3 className="text-xs font-semibold tracking-wider text-[#FF6B1A]">
                        WHY RESIDENTS ARE CONCERNED
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {selectedCost.communityImpact}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold tracking-wider text-[#38BDF8]">
                        PROPOSED POLICY RESPONSE
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {selectedCost.policyConnection}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                <div className="relative h-60 overflow-hidden rounded-md border border-slate-800 sm:h-64">
                  {!imgErrMap[selectedCost.id] ? (
                    <img
                      src={selectedCost.imageSrc}
                      alt={selectedCost.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImgError(selectedCost.id)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#080A0F] text-xs text-slate-400">
                      {selectedCost.shortLabel} Infrastructure
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F]/95 via-[#080A0F]/25 to-transparent" />
                  <p className="absolute bottom-3 left-3 right-3 text-xs italic text-slate-200">
                    {selectedCost.imageCaption}
                  </p>
                </div>

                <div className="rounded-md border border-slate-800 bg-[#080A0F] p-4">
                  <p className="text-xs font-medium text-slate-400">
                    Facility-to-Neighborhood Pathway ({selectedCost.shortLabel})
                  </p>
                  <svg
                    viewBox="0 0 420 76"
                    className="mt-3 h-16 w-full"
                    role="img"
                    aria-label={`Diagram illustrating ${selectedCost.shortLabel} flow from data center operations to neighborhood impacts`}
                  >
                    <rect
                      x="4"
                      y="14"
                      width="112"
                      height="48"
                      rx="6"
                      fill="#131823"
                      stroke="#FF6B1A"
                      strokeOpacity="0.7"
                    />
                    <text x="60" y="35" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600">
                      AI Facility
                    </text>
                    <text x="60" y="50" textAnchor="middle" fill="#94A3B8" fontSize="9">
                      20 MW+ Load
                    </text>

                    <line
                      x1="116"
                      y1="38"
                      x2="162"
                      y2="38"
                      stroke="#FACC15"
                      strokeWidth="1.5"
                      className="animate-grid-flow"
                    />

                    <rect
                      x="162"
                      y="14"
                      width="112"
                      height="48"
                      rx="6"
                      fill="#131823"
                      stroke="#38BDF8"
                      strokeOpacity="0.65"
                    />
                    <text x="218" y="35" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="600">
                      {selectedCost.shortLabel}
                    </text>
                    <text x="218" y="50" textAnchor="middle" fill="#94A3B8" fontSize="9">
                      Local Impact
                    </text>

                    <line
                      x1="274"
                      y1="38"
                      x2="316"
                      y2="38"
                      stroke="#38BDF8"
                      strokeWidth="1.5"
                      className="animate-grid-flow"
                    />

                    <rect
                      x="316"
                      y="14"
                      width="100"
                      height="48"
                      rx="6"
                      fill="#131823"
                      stroke="#334155"
                    />
                    <text x="366" y="35" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600">
                      City Standards
                    </text>
                    <text x="366" y="50" textAnchor="middle" fill="#94A3B8" fontSize="9">
                      In Effect (Dec 8)
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Sub-view 3: Real Infrastructure Photos */}
        {activeTab === 'gallery' && (
          <div key="gallery" className="animate-page-enter mt-10">
            <p className="text-sm leading-relaxed text-slate-300 max-w-2xl">
              Real-life documentary photographs showing the physical machinery—server halls, cooling
              towers, rooftop fan rows, and diesel standby units—behind everyday AI queries.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="card-hover-sheen overflow-hidden rounded-lg border border-slate-800 bg-[#080A0F]">
                <img
                  src="./src/assets/real/datacenter_servers.jpg"
                  alt="Real-life server racks inside a data center"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover"
                />
                <div className="p-4">
                  <p className="font-display text-sm font-bold text-white">Server &amp; Power Distribution</p>
                  <p className="mt-1 text-xs text-slate-400">
                    High-density compute aisles draw nonstop 20 MW+ electrical loads (Carl Lender /
                    Wikimedia Commons, CC BY 2.0).
                  </p>
                </div>
              </div>

              <div className="card-hover-sheen overflow-hidden rounded-lg border border-slate-800 bg-[#080A0F]">
                <img
                  src="./src/assets/real/datacenter_roof.jpg"
                  alt="Real-life aerial photo of data center rooftop cooling and generators"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover"
                />
                <div className="p-4">
                  <p className="font-display text-sm font-bold text-white">Rooftop Chiller &amp; Generator Rows</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Continuous rooftop fan banks and standby generator rows generate 24/7 ambient hum
                    (Rsparks3 / Wikimedia Commons, CC0).
                  </p>
                </div>
              </div>

              <div className="card-hover-sheen overflow-hidden rounded-lg border border-slate-800 bg-[#080A0F]">
                <img
                  src="./src/assets/real/industrial_standby_generator.jpg"
                  alt="Real-life standby diesel generator unit being installed"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover"
                />
                <div className="p-4">
                  <p className="font-display text-sm font-bold text-white">Industrial Standby Diesel Units</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Backup generators raise neighborhood particulate emissions concerns during testing
                    and outages (PEO ACWA / Wikimedia Commons, CC BY 2.0).
                  </p>
                </div>
              </div>

              <div className="card-hover-sheen overflow-hidden rounded-lg border border-slate-800 bg-[#080A0F]">
                <img
                  src="./src/assets/real/datacenter_cooling.jpg"
                  alt="Real-life data center rooftop cooling towers"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover"
                />
                <div className="p-4">
                  <p className="font-display text-sm font-bold text-white">Evaporative Cooling Arrays</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Cooling requirements drove San Jose&rsquo;s adopted Dec 8 ban on using potable
                    drinking water (Rsparks3 / Wikimedia Commons, CC0).
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
