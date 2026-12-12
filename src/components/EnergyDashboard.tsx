import {useState} from 'react';
import {Zap, Activity, Gauge, ExternalLink, Info} from 'lucide-react';
import {ENERGY_BENCHMARKS, type EnergyBenchmark} from '../data/reportData';

type LoadScenario = 'max-rating' | 'it-load' | 'consumption';

const CATEGORY_COLORS: Record<EnergyBenchmark['category'], {bar: string; text: string}> = {
  Threshold: {
    bar: 'from-[#FF6B1A] to-[#FF6B1A]',
    text: 'text-[#FF6B1A]',
  },
  'Single Project': {
    bar: 'from-[#FF6B1A] to-[#FACC15]',
    text: 'text-[#FACC15]',
  },
  'City Baseline': {
    bar: 'from-[#38BDF8] to-[#38BDF8]',
    text: 'text-[#38BDF8]',
  },
  'Pipeline / Grid Plan': {
    bar: 'from-[#38BDF8] via-[#FACC15] to-[#FF6B1A]',
    text: 'text-[#38BDF8]',
  },
};

const SCENARIO_EXPLAINER: Record<
  LoadScenario,
  {
    title: string;
    metricLabel: string;
    metricValue: string;
    barPct: number;
    accent: string;
    summary: string;
    example: string;
  }
> = {
  'max-rating': {
    title: 'Power Capacity (Maximum Engineered Rating)',
    metricLabel: 'Maximum Electrical Capacity (MW)',
    metricValue: '99 MW (Microsoft Alviso Max Load)',
    barPct: 100,
    accent: 'text-[#FF6B1A]',
    summary:
      'Power capacity (measured in megawatts, MW) is the ceiling a facility’s substation, transformers, and cooling systems are engineered to handle at full demand—not the amount used every single hour.',
    example:
      'In California Energy Commission filings, Microsoft’s Alviso campus lists 99 MW total engineered electrical load capacity, including all servers, cooling, and support gear.',
  },
  'it-load': {
    title: 'Critical IT Load (Server Computing Ceiling)',
    metricLabel: 'Server Rack Capacity (MW)',
    metricValue: '48 MW (Microsoft Alviso Critical IT)',
    barPct: 48.5,
    accent: 'text-[#FACC15]',
    summary:
      'Critical IT load isolates the power dedicated specifically to compute servers and networking racks before factoring in chillers, fans, and power distribution overhead.',
    example:
      'Microsoft Alviso’s 48 MW critical IT rating shows why cooling and auxiliary equipment nearly double a facility’s maximum grid allocation up to 99 MW.',
  },
  consumption: {
    title: 'Actual Electricity Consumption (Energy Over Time)',
    metricLabel: 'Continuous Draw (Megawatt-Hours · MWh)',
    metricValue: '24/7 Industrial Load Profile',
    barPct: 76,
    accent: 'text-[#38BDF8]',
    summary:
      'Actual electricity consumption measures how much energy (megawatt-hours, MWh) is drawn continuously over hours and months. Unlike homes that peak mainly in late afternoon and evening, AI data centers pull steady power day and night.',
    example:
      'Even when a facility runs below its maximum MW rating, a 24/7 continuous baseload alters substation utilization and grid planning across entire neighborhoods.',
  },
};

export default function EnergyDashboard() {
  const [selectedBenchmarkId, setSelectedBenchmarkId] = useState<string>('google-disk');
  const [scenario, setScenario] = useState<LoadScenario>('max-rating');

  const selectedBenchmark =
    ENERGY_BENCHMARKS.find((b) => b.id === selectedBenchmarkId) ?? ENERGY_BENCHMARKS[3];
  const activeExplainer = SCENARIO_EXPLAINER[scenario];

  return (
    <div className="animate-page-enter mt-10 space-y-10">
      {/* Row 1: Plain-language MW Explainer + Capacity vs Consumption Module */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* What is a Megawatt? */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-lg border border-slate-800 bg-[#080A0F] p-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#FACC15]">
                PLAIN-LANGUAGE GUIDE
              </span>
              <Zap className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-white">
              What Is a Megawatt (MW)?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              A <strong className="text-white">megawatt (MW)</strong> equals{' '}
              <span className="font-mono text-[#FACC15] tabular-nums">1,000 kilowatts</span>—a
              measure of how much electricity is flowing at a single instant.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              As reported in San Jose coverage, a single large proposal like the{' '}
              <span className="font-mono text-[#FF6B1A] tabular-nums">250 MW</span> Disk Drive
              facility requires roughly as much instantaneous power as{' '}
              <strong className="text-white tabular-nums">250,000 households</strong>.
            </p>
          </div>

          <div className="mt-6 rounded-md border border-slate-800 bg-[#131823] p-4 space-y-2">
            <p className="font-mono text-[11px] font-semibold text-[#38BDF8]">
              SAN JOSE BASELINE COMPARISON
            </p>
            <p className="text-xs leading-relaxed text-slate-300">
              Typical peak demand for the <strong className="text-white">entire City of San Jose</strong>{' '}
              is <span className="font-mono text-[#38BDF8] tabular-nums">1,000–1,200 MW</span>.
              PG&amp;E discussions for expanding San Jose data center supply have reached up to{' '}
              <span className="font-mono text-[#FACC15] tabular-nums">2,000 MW</span>.
            </p>
            <div className="pt-1">
              <a
                href="https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#38BDF8] hover:underline"
              >
                <span>Source: The Santa Clara</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Capacity vs Actual Consumption Interactive Switcher */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-slate-800 bg-[#131823] p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                KEY INFRASTRUCTURE DISTINCTION
              </span>
              <Gauge className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              Power Capacity vs. Actual Electricity Consumption
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Select each concept below to see how regulators distinguish a facility&rsquo;s maximum
              electrical rating (MW) from real energy drawn over time (MWh).
            </p>

            <div
              role="tablist"
              aria-label="Power capacity versus consumption views"
              className="mt-4 flex flex-wrap gap-2"
            >
              {(
                [
                  {id: 'max-rating', label: '1. Power Capacity (MW)'},
                  {id: 'it-load', label: '2. Critical IT Load (MW)'},
                  {id: 'consumption', label: '3. Actual Consumption (MWh)'},
                ] as {id: LoadScenario; label: string}[]
              ).map((tab) => {
                const active = scenario === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setScenario(tab.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                      active
                        ? 'bg-[#38BDF8] text-[#080A0F]'
                        : 'border border-slate-800 bg-[#080A0F] text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={scenario}
            className="animate-page-enter mt-5 rounded-md border border-slate-800 bg-[#080A0F] p-5 space-y-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className={`font-display text-lg font-bold ${activeExplainer.accent}`}>
                {activeExplainer.title}
              </h3>
              <span className="font-mono text-xs font-semibold text-white tabular-nums">
                {activeExplainer.metricValue}
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full origin-left bg-gradient-to-r from-[#38BDF8] via-[#FACC15] to-[#FF6B1A] transition-transform duration-300"
                style={{transform: `scaleX(${activeExplainer.barPct / 100})`}}
              />
            </div>

            <p className="text-sm leading-relaxed text-slate-200">{activeExplainer.summary}</p>
            <p className="text-xs leading-relaxed text-slate-400">
              <strong className="text-slate-200">Verified Example:</strong> {activeExplainer.example}
            </p>
          </div>
        </div>
      </div>

      {/* Row 2: Verified Megawatt Scale Benchmark Chart */}
      <div className="rounded-lg border border-slate-800 bg-[#080A0F] p-6 sm:p-8">
        <div className="flex flex-col gap-3 border-b border-slate-800 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#FACC15]">
              <Activity className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
              <span>VERIFIED GRID BENCHMARKS (MEGAWATTS)</span>
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-white">
              Comparing Proposed Facilities Against San Jose&rsquo;s Entire Grid
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Click any bar below to inspect the verified figure and primary source citation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-slate-400">
            <span className="text-[#FF6B1A]">■ City Threshold</span>
            <span className="text-[#FACC15]">■ Project Rating</span>
            <span className="text-[#38BDF8]">■ City Peak / Grid Plan</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Bar Chart */}
          <div className="lg:col-span-7 space-y-3">
            {ENERGY_BENCHMARKS.map((item) => {
              const isSelected = item.id === selectedBenchmarkId;
              const widthPct = Math.max(5, Math.min(100, (item.megawatts / 2000) * 100));
              const palette = CATEGORY_COLORS[item.category];

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedBenchmarkId(item.id)}
                  className={`w-full rounded-md border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                    isSelected
                      ? 'border-[#FF6B1A] bg-[#131823]'
                      : 'border-slate-800/80 bg-[#0D111A] hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-xs font-semibold text-white sm:text-sm">
                      {item.label}
                    </span>
                    <span className={`font-mono text-xs font-bold tabular-nums ${palette.text}`}>
                      {item.displayValue}
                    </span>
                  </div>

                  <div className="mt-2.5 h-3 w-full overflow-hidden rounded-sm bg-slate-900">
                    <div
                      className={`h-full rounded-sm bg-gradient-to-r ${palette.bar} transition-all duration-300`}
                      style={{width: `${widthPct}%`}}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail Card for Selected Benchmark */}
          <aside
            key={selectedBenchmark.id}
            className="animate-page-enter lg:col-span-5 rounded-lg border border-slate-800 bg-[#131823] p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="font-mono text-xs font-semibold text-[#FACC15]">
                {selectedBenchmark.category.toUpperCase()}
              </span>
              <span className="font-mono text-sm font-bold text-[#38BDF8] tabular-nums">
                {selectedBenchmark.displayValue}
              </span>
            </div>

            <h3 className="font-display text-xl font-bold text-white">{selectedBenchmark.label}</h3>
            <p className="text-sm leading-relaxed text-slate-300">{selectedBenchmark.note}</p>

            <div className="rounded-md border border-slate-800 bg-[#080A0F] p-3.5 text-xs text-slate-400 flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <span>
                Note: Values reflect documented ratings (engineered capacity, IT load, city peak
                demand, or utility planning targets) reported in public filings and local news
                investigations—not estimated extrapolations.
              </span>
            </div>

            <div className="pt-2">
              <a
                href={selectedBenchmark.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-[#FACC15]"
              >
                <span>Primary Source: {selectedBenchmark.sourceLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
