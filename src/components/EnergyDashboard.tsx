import {useState} from 'react';
import {Zap, ExternalLink, Info} from 'lucide-react';
import {ENERGY_BENCHMARKS, type EnergyBenchmark} from '../data/reportData';

type BenchmarkFilter = 'all' | 'projects' | 'grid';

const CATEGORY_STYLE: Record<EnergyBenchmark['category'], {bar: string; text: string}> = {
  Threshold: {
    bar: 'bg-[#FF6B1A]',
    text: 'text-[#FF6B1A]',
  },
  'Single Project': {
    bar: 'bg-[#FACC15]',
    text: 'text-[#FACC15]',
  },
  'City Baseline': {
    bar: 'bg-[#38BDF8]',
    text: 'text-[#38BDF8]',
  },
  'Pipeline and Grid Plan': {
    bar: 'bg-[#38BDF8]',
    text: 'text-[#38BDF8]',
  },
};

export default function EnergyDashboard() {
  const [filter, setFilter] = useState<BenchmarkFilter>('all');

  const visibleBenchmarks = ENERGY_BENCHMARKS.filter((item) => {
    if (filter === 'projects') {
      return item.category === 'Threshold' || item.category === 'Single Project';
    }
    if (filter === 'grid') {
      return item.category === 'City Baseline' || item.category === 'Pipeline and Grid Plan';
    }
    return true;
  });

  return (
    <div className="animate-page-enter mt-10 space-y-8">
      {/* Row 1: Two Clear Explainer Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Card 1: What Is a Megawatt? */}
        <div className="rounded-lg border border-slate-800 bg-[#080A0F] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-[#FACC15]">
              PLAIN LANGUAGE GUIDE
            </span>
            <Zap className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-2xl font-bold text-white">
            What Is a Megawatt (MW)?
          </h2>

          <p className="text-sm leading-relaxed text-slate-200">
            A <strong className="text-white">megawatt (MW)</strong> equals{' '}
            <span className="font-mono font-semibold text-[#FACC15] tabular-nums">
              1,000 kilowatts
            </span>
            , measuring how much electricity is flowing at a single instant.
          </p>

          <p className="text-sm leading-relaxed text-slate-300">
            A single large project like the{' '}
            <span className="font-mono font-semibold text-[#FF6B1A] tabular-nums">250 MW</span>{' '}
            Disk Drive proposal requests roughly as much instantaneous power as{' '}
            <strong className="text-white tabular-nums">250,000 households</strong>{' '}
            <a
              href="https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#38BDF8] hover:underline"
            >
              [San José Spotlight]
            </a>
            .
          </p>

          <div className="rounded-md border border-slate-800 bg-[#131823] p-4 space-y-2">
            <p className="font-mono text-[11px] font-semibold text-[#38BDF8]">
              HOW THAT COMPARES TO ALL OF SAN JOSE
            </p>
            <p className="text-xs leading-relaxed text-slate-300">
              Typical peak electricity demand for the{' '}
              <strong className="text-white">entire City of San Jose</strong> is{' '}
              <span className="font-mono text-[#38BDF8] tabular-nums">1,000 to 1,200 MW</span>.
              PG&amp;E plans for expanding San Jose and South Bay data center transmission capacity
              reach up to <span className="font-mono text-[#FACC15] tabular-nums">2,000 MW</span>.
            </p>
            <a
              href="https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-[#38BDF8] hover:underline"
            >
              <span>Source: The Santa Clara</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Card 2: Capacity vs Actual Consumption */}
        <div className="rounded-lg border border-slate-800 bg-[#131823] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-[#38BDF8]">
              KEY GRID CONCEPTS
            </span>
            <Info className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-2xl font-bold text-white">
            Power Capacity vs. Actual Consumption
          </h2>

          <div className="space-y-3">
            <div className="rounded-md border border-slate-800 bg-[#080A0F] p-3.5">
              <p className="font-mono text-xs font-bold text-[#FF6B1A]">
                1. Power Capacity (Maximum Rating in MW)
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                The maximum electrical ceiling a facility&rsquo;s substation and cooling gear are
                built to handle, such as Microsoft Alviso&rsquo;s{' '}
                <strong className="text-white">99 MW</strong> maximum electrical capacity filing.
              </p>
            </div>

            <div className="rounded-md border border-slate-800 bg-[#080A0F] p-3.5">
              <p className="font-mono text-xs font-bold text-[#FACC15]">
                2. Critical IT Load (Server Racks in MW)
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Power going strictly to computers and servers before cooling equipment. Microsoft
                Alviso plans an initial <strong className="text-white">48 MW</strong> of critical
                capacity and an estimated operational load near 77 MW.
              </p>
            </div>

            <div className="rounded-md border border-slate-800 bg-[#080A0F] p-3.5">
              <p className="font-mono text-xs font-bold text-[#38BDF8]">
                3. Actual Electricity Consumption (Over Time in MWh)
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                How much total energy is used over hours and months. Unlike homes that peak in late
                afternoon, AI data centers pull steady baseload electricity 24/7.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Simple Megawatt Comparison Cards */}
      <div className="rounded-lg border border-slate-800 bg-[#080A0F] p-6 sm:p-7 space-y-6">
        <div className="flex flex-col gap-4 border-b border-slate-800 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold text-[#FACC15]">
              VERIFIED SCALE COMPARISON (OUT OF 2,000 MW)
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Proposed Facilities Compared to San Jose&rsquo;s Entire Grid
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Each card shows the verified megawatt figure, a simple size bar, explanation, and
              source link.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                {id: 'all', label: 'All (6)'},
                {id: 'projects', label: 'Projects and Threshold'},
                {id: 'grid', label: 'City and Utility Grid'},
              ] as {id: BenchmarkFilter; label: string}[]
            ).map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#FF6B1A] text-[#080A0F]'
                      : 'border border-slate-800 bg-[#131823] text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleBenchmarks.map((item) => {
            const widthPct = Math.max(4, Math.min(100, (item.megawatts / 2000) * 100));
            const palette = CATEGORY_STYLE[item.category];

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-slate-800 bg-[#131823] p-5 space-y-3"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[11px] font-semibold uppercase text-slate-400">
                      {item.category}
                    </span>
                    <span className={`font-mono text-base font-bold tabular-nums ${palette.text}`}>
                      {item.displayValue}
                    </span>
                  </div>

                  <h3 className="mt-1 font-display text-lg font-bold text-white">{item.label}</h3>

                  {/* Simple solid scale bar relative to 2,000 MW */}
                  <div
                    className="mt-3 h-2.5 w-full overflow-hidden rounded-sm bg-[#080A0F]"
                    aria-hidden="true"
                  >
                    <div
                      className={`h-full rounded-sm ${palette.bar}`}
                      style={{width: `${widthPct}%`}}
                    />
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-300">{item.note}</p>
                </div>

                <div className="border-t border-slate-800 pt-2.5">
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#38BDF8] hover:underline"
                  >
                    <span>Source: {item.sourceLabel}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-xs leading-relaxed text-slate-400">
          Note: Numbers reflect documented ratings (engineered electrical capacity, critical IT load,
          typical city peak demand, or utility planning discussions) reported in public filings and
          local news rather than estimates.
        </p>
      </div>
    </div>
  );
}
