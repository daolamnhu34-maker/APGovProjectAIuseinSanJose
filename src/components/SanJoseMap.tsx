import {useState} from 'react';
import {MapPin, ExternalLink, Zap, Building2} from 'lucide-react';
import {DOCUMENTED_PROJECTS, type DocumentedProject} from '../data/reportData';

type AreaFilter = 'all' | 'north' | 'central-south';

const STATUS_DOT: Record<DocumentedProject['statusType'], string> = {
  'Pipeline under New Rules': 'bg-[#605951]',
  'Under Construction': 'bg-[#61A6AB]',
  'Grid Hub': 'bg-[#ACCEC0] border border-[#605951]',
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
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#605951] sm:text-3xl">
            Documented San Jose Data Center Sites and Grid Hubs
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-[#605951]">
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

      {/* Simple Color Key */}
      <div className="flex flex-wrap items-center gap-5 rounded-md border border-[#C1B398] bg-[#DEEBE5] px-4 py-2.5 text-xs font-medium text-[#605951]">
        <span className="font-mono text-[11px] font-bold">STATUS KEY:</span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#605951]" aria-hidden="true" />
          Pipeline under Dec 8 Rules
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#61A6AB]" aria-hidden="true" />
          Under Construction
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full border border-[#605951] bg-[#ACCEC0]"
            aria-hidden="true"
          />
          Grid Substation Hub
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Corridor Site List */}
        <div className="lg:col-span-5 space-y-3">
          <p className="font-mono text-xs font-bold text-[#605951]">
            NORTH TO SOUTH CORRIDOR LIST (CLICK A SITE)
          </p>

          <div className="space-y-3">
            {visibleProjects.map((project, idx) => {
              const isSelected = project.id === selectedProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  aria-pressed={isSelected}
                  className={`w-full rounded-lg border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-2 border-[#61A6AB] bg-[#605951] text-[#FBEEC2]'
                      : 'border-[#C1B398] bg-[#DEEBE5] text-[#605951] hover:bg-[#ACCEC0]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold">
                      {idx + 1}. {project.neighborhood}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected ? 'bg-[#FBEEC2]' : STATUS_DOT[project.statusType]
                        }`}
                        aria-hidden="true"
                      />
                      {project.statusType}
                    </span>
                  </div>

                  <h4
                    className={`mt-2 font-display text-base font-bold ${
                      isSelected ? 'text-[#FBEEC2]' : 'text-[#605951]'
                    }`}
                  >
                    {project.name}
                  </h4>
                  <p className="mt-1 font-mono text-xs font-semibold tabular-nums">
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
          className="lg:col-span-7 rounded-lg border-2 border-[#61A6AB] bg-[#DEEBE5] p-6 sm:p-7 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C1B398] pb-4 text-xs font-bold text-[#605951]">
            <span className="inline-flex items-center gap-2 font-mono">
              <span
                className={`h-2.5 w-2.5 rounded-full ${STATUS_DOT[selectedProject.statusType]}`}
                aria-hidden="true"
              />
              {selectedProject.statusType}
            </span>
            <span className="font-mono">{selectedProject.neighborhood}</span>
          </div>

          <div>
            <h4 className="font-display text-2xl font-bold text-[#605951]">
              {selectedProject.name}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#605951]">
              {selectedProject.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 rounded-md border border-[#C1B398] bg-[#FBEEC2] p-4 text-sm text-[#605951]">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#605951]" aria-hidden="true" />
              <div>
                <span className="text-xs font-bold">LOCATION: </span>
                <span>{selectedProject.address}</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#605951]" aria-hidden="true" />
              <div>
                <span className="text-xs font-bold">OPERATOR: </span>
                <span>{selectedProject.operator}</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[#605951]" aria-hidden="true" />
              <div>
                <span className="text-xs font-bold">REPORTED SCALE: </span>
                <span className="font-mono font-bold tabular-nums">
                  {selectedProject.capacityLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h5 className="font-mono text-xs font-bold text-[#605951]">WHY THIS SITE MATTERS</h5>
            <p className="text-sm leading-relaxed text-[#605951]">
              {selectedProject.contextDetail}
            </p>
          </div>

          <div className="border-t border-[#C1B398] pt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#605951]">
              Documented from public filings and local reporting.
            </span>
            <a
              href={selectedProject.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#61A6AB] bg-[#FBEEC2] px-3.5 py-2 text-xs font-bold text-[#605951] transition-colors hover:bg-[#ACCEC0]"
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
