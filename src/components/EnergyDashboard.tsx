import {useState} from 'react';
import {Zap, ExternalLink, Info} from 'lucide-react';
import {ENERGY_BENCHMARKS, type EnergyBenchmark} from '../data/reportData';

type BenchmarkFilter = 'all' | 'projects' | 'grid';

const BAR_CLASS: Record<EnergyBenchmark['category'], string> = {
  Threshold: 'bg-[#605951]',
  'Single Project': 'bg-[#61A6AB]',
  'City Baseline': 'bg-[#C1B398]',
  'Pipeline and Grid Plan': 'bg-[#ACCEC0]',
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
    <div className="mt-10 space-y-8">
      {/* Row 1: Two Clear Explainer Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Card 1: What Is a Megawatt? */}
        <div className="rounded-lg border border-[#C1B398] bg-[#FBEEC2] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5">
              Quick Guide
            </span>
            <Zap className="h-4 w-4 text-[#605951]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-2xl font-bold text-[#605951]">
            What Is a Megawatt (MW)?
          </h2>

          <p className="text-sm leading-relaxed text-[#605951]">
            One <strong>megawatt (MW)</strong> is{' '}
            <span className="font-mono font-bold tabular-nums underline decoration-[#61A6AB] decoration-2 underline-offset-4">
              1,000 kilowatts
            </span>
            . It measures how much electricity flows at one moment.
          </p>

          <p className="text-sm leading-relaxed text-[#605951]">
            A single project like the <span className="font-mono font-bold tabular-nums">250 MW</span>{' '}
            Disk Drive proposal asks for about as much power at once as{' '}
            <strong className="tabular-nums">250,000 homes</strong>{' '}
            <a
              href="https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2"
            >
              [San José Spotlight]
            </a>
            .
          </p>

          <div className="rounded-md border border-[#C1B398] bg-[#DEEBE5] p-4 space-y-2">
            <p className="font-mono text-[11px] font-bold text-[#605951]">
              Compare That to the Whole City
            </p>
            <p className="text-xs leading-relaxed text-[#605951]">
              All of San Jose usually peaks around{' '}
              <span className="font-mono font-bold tabular-nums">1,000 to 1,200 MW</span>. PG&amp;E
              has talked about adding up to{' '}
              <span className="font-mono font-bold tabular-nums">2,000 MW</span> in the South Bay
              just to feed data center growth.
            </p>
            <a
              href="https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-2"
            >
              <span>Source: The Santa Clara</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Card 2: Capacity vs Actual Consumption */}
        <div className="rounded-lg border border-[#C1B398] bg-[#FBEEC2] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5">
              Three Terms to Know
            </span>
            <Info className="h-4 w-4 text-[#605951]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-2xl font-bold text-[#605951]">
            Max Capacity vs. Real Power Use
          </h2>

          <div className="space-y-3">
            <div className="rounded-md border border-[#C1B398] bg-[#DEEBE5] p-3.5">
              <p className="font-mono text-xs font-bold text-[#605951]">
                1. Max Site Capacity (MW)
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#605951]">
                The top amount of power a building’s substation and cooling gear can handle, like
                Microsoft Alviso’s <strong>99 MW</strong> ceiling.
              </p>
            </div>

            <div className="rounded-md border border-[#C1B398] bg-[#DEEBE5] p-3.5">
              <p className="font-mono text-xs font-bold text-[#605951]">
                2. Server Load (MW)
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#605951]">
                The power that goes straight to computer racks before cooling. Microsoft Alviso
                plans <strong>48 MW</strong> for servers at first and around 77 MW in normal use.
              </p>
            </div>

            <div className="rounded-md border border-[#C1B398] bg-[#DEEBE5] p-3.5">
              <p className="font-mono text-xs font-bold text-[#605951]">
                3. Total Power Over Time (MWh)
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#605951]">
                Total electricity used across hours and months. Homes spike in the evening, while AI
                data centers pull steady power 24/7.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Megawatt Comparison Cards */}
      <div className="rounded-lg border border-[#C1B398] bg-[#FBEEC2] p-6 sm:p-7 space-y-6">
        <div className="flex flex-col gap-4 border-b border-[#C1B398] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5 inline-block">
              Scale Comparison (Out of 2,000 MW)
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#605951]">
              How Individual Sites Compare to San Jose’s Whole Grid
            </h2>
            <p className="mt-1 text-sm text-[#605951]">
              Each card shows a reported number, a size bar, what it means, and the source.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                {id: 'all', label: 'All (6)'},
                {id: 'projects', label: 'Projects and Cutoff'},
                {id: 'grid', label: 'City and Grid Plans'},
              ] as {id: BenchmarkFilter; label: string}[]
            ).map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-bold transition-colors ${
                    active
                      ? 'border border-[#61A6AB] bg-[#605951] text-[#FBEEC2] shadow-[inset_0_-3px_0_#61A6AB]'
                      : 'border border-[#C1B398] bg-[#DEEBE5] text-[#605951] hover:bg-[#ACCEC0]'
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
            const barClass = BAR_CLASS[item.category];

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-5 space-y-3"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[11px] font-bold text-[#605951]">
                      {item.category}
                    </span>
                    <span className="font-mono text-base font-bold tabular-nums text-[#605951]">
                      {item.displayValue}
                    </span>
                  </div>

                  <h3 className="mt-1 font-display text-lg font-bold text-[#605951]">
                    {item.label}
                  </h3>

                  <div
                    className="mt-3 h-3 w-full overflow-hidden rounded-sm border border-[#C1B398] bg-[#FBEEC2]"
                    aria-hidden="true"
                  >
                    <div
                      className={`h-full rounded-sm ${barClass}`}
                      style={{width: `${widthPct}%`}}
                    />
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#605951]">{item.note}</p>
                </div>

                <div className="border-t border-[#C1B398] pt-2.5">
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                  >
                    <span>Source: {item.sourceLabel}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-xs leading-relaxed text-[#605951]">
          These numbers come from public filings and news reports. They show capacity limits, city
          peak use, and utility grid plans.
        </p>
      </div>
    </div>
  );
}
