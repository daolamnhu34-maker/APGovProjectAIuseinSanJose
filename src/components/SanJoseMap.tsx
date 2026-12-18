import {useState} from 'react';
import {MapPin, ExternalLink, Zap, Building2} from 'lucide-react';
import {DOCUMENTED_PROJECTS, type DocumentedProject} from '../data/reportData';

type AreaFilter = 'all' | 'north' | 'central-south';

const STATUS_STYLE: Record<
  DocumentedProject['statusType'],
  {text: string; dot: string; badgeBg: string}
> = {
  'Pipeline under New Rules': {
    text: 'text-[#FF6B1A]',
    dot: 'bg-[#FF6B1A]',
    badgeBg: 'border-[#FF6B1A]/40 bg-[#FF6B1A]/10',
  },
  'Under Construction': {
    text: 'text-[#FACC15]',
    dot: 'bg-[#FACC15]',
    badgeBg: 'border-[#FACC15]/40 bg-[#FACC15]/10',
  },
  'Grid Hub': {
    text: 'text-[#38BDF8]',
    dot: 'bg-[#38BDF8]',
    badgeBg: 'border-[#38BDF8]/40 bg-[#38BDF8]/10',
  },
};

const NORTH_IDS = new Set(['google-disk-drive', 'microsoft-alviso', 'los-esteros-hub']);

export default function SanJoseMap() {
  const [selectedId, setSelectedId] = useState<string>(DOCUMENTED_PROJECTS[0].id);
  const [areaFilter, setAreaFilter] = useState<AreaFilter>('all');

  const visibleProjects = DOCUMENTED_PROJECTS.filter((project) => {
    if (areaFilter === 'north') return NORTH_IDS.has(project.id);
    if (areaFilter === 'central-south') return !NORTH_IDS.has(project.id);
    return true;
  });

  const selectedProject =
    visibleProjects.find((p) => p.id === selectedId) ??
    DOCUMENTED_PROJECTS.find((p) => p.id === selectedId) ??
    visibleProjects[0];
  const selectedStyle = STATUS_STYLE[selectedProject.statusType];

  const handleFilterChange = (nextFilter: AreaFilter) => {
    setAreaFilter(nextFilter);
    const nextVisible = DOCUMENTED_PROJECTS.filter((project) => {
      if (nextFilter === 'north') return NORTH_IDS.has(project.id);
      if (nextFilter === 'central-south') return !NORTH_IDS.has(project.id);
      return true;
    });
    if (!nextVisible.some((p) => p.id === selectedId) && nextVisible[0]) {
      setSelectedId(nextVisible[0].id);
    }
  };

  return (
    <div className="animate-page-enter mt-10 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
            Documented San Jose Data Center Sites and Grid Hubs
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-300">
            Select any documented project or substation hub below, ordered geographically from North
            San Jose and Alviso to South San Jose, to read its status, reported size, and source.
          </p>
        </div>

        {/* Simple Region Filter */}
        <div
          role="group"
          aria-label="Filter San Jose sites by area"
          className="flex flex-wrap gap-2"
        >
          {(
            [
              {id: 'all', label: 'All Sites (5)'},
              {id: 'north', label: 'North SJ and Alviso (3)'},
              {id: 'central-south', label: 'Downtown and South SJ (2)'},
            ] as {id: AreaFilter; label: string}[]
          ).map((btn) => {
            const active = areaFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => handleFilterChange(btn.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#38BDF8] text-[#080A0F]'
                    : 'border border-slate-800 bg-[#0D111A] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Simple Color Key */}
      <div className="flex flex-wrap items-center gap-5 rounded-md border border-slate-800 bg-[#0D111A] px-4 py-2.5 text-xs text-slate-300">
        <span className="font-mono text-[11px] font-semibold text-slate-400">STATUS KEY:</span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B1A]" aria-hidden="true" />
          Pipeline under Dec 8 Rules
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FACC15]" aria-hidden="true" />
          Under Construction
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
          Grid Substation Hub
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Corridor Site List */}
        <div className="lg:col-span-5 space-y-3">
          <p className="font-mono text-xs font-semibold text-slate-400">
            NORTH TO SOUTH CORRIDOR LIST (CLICK A SITE)
          </p>

          <div className="space-y-3">
            {visibleProjects.map((project, idx) => {
              const isSelected = project.id === selectedProject.id;
              const style = STATUS_STYLE[project.statusType];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  aria-pressed={isSelected}
                  className={`w-full rounded-lg border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                    isSelected
                      ? 'border-[#FF6B1A] bg-[#131823]'
                      : 'border-slate-800 bg-[#0D111A] hover:border-slate-700 hover:bg-[#131823]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-slate-400">
                      {idx + 1}. {project.neighborhood}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[11px] font-semibold ${style.badgeBg} ${style.text}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
                      {project.statusType}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold text-white">
                    {project.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#FACC15] tabular-nums">
                    {project.capacityLabel}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Site Details Card */}
        <aside
          key={selectedProject.id}
          aria-live="polite"
          className="animate-page-enter lg:col-span-7 rounded-lg border border-slate-800 bg-[#131823] p-6 sm:p-7 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <span
              className={`inline-flex items-center gap-2 rounded border px-2.5 py-1 font-mono text-xs font-semibold ${selectedStyle.badgeBg} ${selectedStyle.text}`}
            >
              <span className={`h-2 w-2 rounded-full ${selectedStyle.dot}`} aria-hidden="true" />
              {selectedProject.statusType}
            </span>
            <span className="font-mono text-xs text-slate-400">
              {selectedProject.neighborhood}
            </span>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold text-white">{selectedProject.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">{selectedProject.summary}</p>
          </div>

          <div className="grid grid-cols-1 gap-3 rounded-md border border-slate-800 bg-[#080A0F] p-4 text-sm text-slate-200">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <div>
                <span className="text-xs font-semibold text-slate-400">LOCATION: </span>
                <span>{selectedProject.address}</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
              <div>
                <span className="text-xs font-semibold text-slate-400">OPERATOR: </span>
                <span>{selectedProject.operator}</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B1A]" aria-hidden="true" />
              <div>
                <span className="text-xs font-semibold text-slate-400">REPORTED SCALE: </span>
                <span className="font-mono font-semibold text-[#FACC15] tabular-nums">
                  {selectedProject.capacityLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-mono text-xs font-semibold text-slate-400">
              WHY THIS SITE MATTERS
            </h4>
            <p className="text-sm leading-relaxed text-slate-300">
              {selectedProject.contextDetail}
            </p>
          </div>

          <div className="border-t border-slate-800 pt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-400">
              Documented from public filings and local reporting.
            </span>
            <a
              href={selectedProject.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#0D111A] px-3.5 py-2 text-xs font-semibold text-[#38BDF8] transition-colors hover:border-[#38BDF8] hover:text-white"
            >
              <span>Source: {selectedProject.sourceName}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
