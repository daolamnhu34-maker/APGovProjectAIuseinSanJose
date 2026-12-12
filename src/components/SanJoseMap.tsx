import {useState} from 'react';
import {MapPin, ExternalLink, Zap, Building2, Radio} from 'lucide-react';
import {DOCUMENTED_PROJECTS, type DocumentedProject} from '../data/reportData';

const STATUS_STYLE: Record<
  DocumentedProject['statusType'],
  {text: string; dot: string; border: string}
> = {
  'Paused / Under Review': {
    text: 'text-[#FF6B1A]',
    dot: 'bg-[#FF6B1A]',
    border: 'border-[#FF6B1A]',
  },
  'Under Construction': {
    text: 'text-[#FACC15]',
    dot: 'bg-[#FACC15]',
    border: 'border-[#FACC15]',
  },
  'Planning Review': {
    text: 'text-[#FF6B1A]',
    dot: 'bg-[#FF6B1A]',
    border: 'border-[#FF6B1A]',
  },
  'Grid Hub': {
    text: 'text-[#38BDF8]',
    dot: 'bg-[#38BDF8]',
    border: 'border-[#38BDF8]',
  },
};

export default function SanJoseMap() {
  const [selectedId, setSelectedId] = useState<string>(DOCUMENTED_PROJECTS[0].id);

  const selectedProject =
    DOCUMENTED_PROJECTS.find((p) => p.id === selectedId) ?? DOCUMENTED_PROJECTS[0];
  const selectedStyle = STATUS_STYLE[selectedProject.statusType];

  return (
    <div className="animate-page-enter mt-10 space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
            Documented San Jose Data Center Sites &amp; Grid Hubs
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">
            Click any mapped marker or project row below to inspect verified location, capacity,
            permitting status, and primary reporting. Only documented San Jose projects and
            infrastructure hubs are plotted.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B1A]" aria-hidden="true" />
            Paused / Planning
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FACC15]" aria-hidden="true" />
            Under Construction
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
            Grid Substation Hub
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Interactive Vector Map Canvas */}
        <div className="lg:col-span-7 relative overflow-hidden rounded-lg border border-slate-800 bg-[#0D111A] p-4 sm:p-5">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 text-[11px] font-mono text-slate-400">
            <span>SAN JOSE CORRIDOR · NORTH BAYLANDS TO SANTA TERESA</span>
            <span className="text-[#38BDF8] tabular-nums">5 DOCUMENTED SITES</span>
          </div>

          <div className="relative mt-4 aspect-[16/11] w-full overflow-hidden rounded-md border border-slate-800/90 bg-[#080A0F]">
            {/* Schematic Geographic Context of San Jose */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Subtle grid */}
              <defs>
                <pattern id="sjMapGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path
                    d="M 10 0 L 0 0 0 10"
                    fill="none"
                    stroke="rgba(148, 163, 184, 0.08)"
                    strokeWidth="0.3"
                  />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#sjMapGrid)" />

              {/* South San Francisco Bay / Alviso Slough */}
              <path
                d="M 0 0 L 72 0 C 66 10, 56 12, 46 15 C 34 18, 22 14, 12 20 L 0 24 Z"
                fill="rgba(56, 189, 248, 0.14)"
                stroke="rgba(56, 189, 248, 0.4)"
                strokeWidth="0.4"
              />
              <text x="16" y="10" fill="#38BDF8" fontSize="2.7" fontFamily="monospace" opacity="0.85">
                SOUTH SF BAY · ALVISO BAYLANDS
              </text>

              {/* City Boundary / Valley Footprint Silhouette */}
              <path
                d="M 18 22 L 74 20 L 82 48 L 76 92 L 36 90 L 22 62 Z"
                fill="rgba(19, 24, 35, 0.65)"
                stroke="rgba(148, 163, 184, 0.18)"
                strokeWidth="0.4"
                strokeDasharray="1.5 1.5"
              />

              {/* Major Corridors: SR-237, US-101, I-280 / SR-87 */}
              <path
                d="M 14 25 Q 48 23 88 28"
                fill="none"
                stroke="rgba(56, 189, 248, 0.32)"
                strokeWidth="0.65"
              />
              <text x="76" y="25.5" fill="#64748B" fontSize="2.4" fontFamily="monospace">
                SR-237
              </text>

              <path
                d="M 28 16 Q 48 45 69 94"
                fill="none"
                stroke="rgba(250, 204, 21, 0.25)"
                strokeWidth="0.65"
              />
              <text x="64" y="69" fill="#64748B" fontSize="2.4" fontFamily="monospace">
                US-101
              </text>

              <path
                d="M 16 58 Q 52 54 88 50"
                fill="none"
                stroke="rgba(148, 163, 184, 0.22)"
                strokeWidth="0.55"
              />
              <text x="77" y="48.5" fill="#64748B" fontSize="2.4" fontFamily="monospace">
                I-280
              </text>

              <path
                d="M 48 24 L 51 54 L 58 84"
                fill="none"
                stroke="rgba(255, 107, 26, 0.28)"
                strokeWidth="0.5"
                strokeDasharray="1.2 1.2"
                className="animate-grid-flow"
              />

              {/* Neighborhood labels */}
              <text x="20" y="34" fill="#94A3B8" fontSize="2.6" fontFamily="sans-serif">
                NORTH SAN JOSE
              </text>
              <text x="34" y="59" fill="#94A3B8" fontSize="2.6" fontFamily="sans-serif">
                DOWNTOWN SAN JOSE
              </text>
              <text x="35" y="84" fill="#94A3B8" fontSize="2.6" fontFamily="sans-serif">
                SOUTH SAN JOSE
              </text>
            </svg>

            {/* Interactive Project Markers */}
            {DOCUMENTED_PROJECTS.map((project, index) => {
              const isSelected = project.id === selectedId;
              const style = STATUS_STYLE[project.statusType];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  aria-pressed={isSelected}
                  style={{left: `${project.mapX}%`, top: `${project.mapY}%`}}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
                >
                  <span className="relative flex items-center justify-center">
                    {isSelected && (
                      <span
                        className={`absolute h-9 w-9 rounded-full border ${style.border} opacity-60`}
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#080A0F] font-mono text-[10px] font-bold text-[#080A0F] shadow-md transition-transform ${
                        style.dot
                      } ${isSelected ? 'scale-125 ring-2 ring-white' : 'group-hover:scale-110'}`}
                    >
                      {index + 1}
                    </span>
                  </span>
                  <span
                    className={`mt-1 hidden sm:inline-block rounded bg-[#080A0F]/90 px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap border ${
                      isSelected
                        ? `${style.border} text-white`
                        : 'border-slate-800 text-slate-300'
                    }`}
                  >
                    {project.name.split(' (')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Project List Strip below map for single-tap selection on all devices */}
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {DOCUMENTED_PROJECTS.map((project, idx) => {
              const active = project.id === selectedId;
              const style = STATUS_STYLE[project.statusType];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className={`flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                    active
                      ? 'border-[#FF6B1A] bg-[#131823] text-white'
                      : 'border-slate-800 bg-[#080A0F]/70 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span
                      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold text-[#080A0F] ${style.dot}`}
                    >
                      {idx + 1}
                    </span>
                    <span className="truncate font-medium">{project.name}</span>
                  </span>
                  <span className={`shrink-0 font-mono text-[10px] ${style.text}`}>
                    {project.statusType.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Location Inspector Card */}
        <aside
          key={selectedProject.id}
          aria-live="polite"
          className="animate-page-enter lg:col-span-5 flex flex-col justify-between rounded-lg border border-slate-800 bg-[#131823] p-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <span className={`font-mono text-xs font-semibold uppercase ${selectedStyle.text}`}>
                {selectedProject.statusType}
              </span>
              <span className="font-mono text-xs text-slate-400">
                {selectedProject.neighborhood}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-white">
              {selectedProject.name}
            </h3>

            <div className="mt-4 space-y-2.5 text-xs text-slate-300 border-b border-slate-800 pb-5">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                <span>
                  <strong className="text-slate-400">Location:</strong> {selectedProject.address}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FACC15]" aria-hidden="true" />
                <span>
                  <strong className="text-slate-400">Operator / Entity:</strong>{' '}
                  {selectedProject.operator}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6B1A]" aria-hidden="true" />
                <span>
                  <strong className="text-slate-400">Reported Scale:</strong>{' '}
                  <span className="font-mono text-[#FACC15] tabular-nums">
                    {selectedProject.capacityLabel}
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <p className="text-sm leading-relaxed text-slate-200">{selectedProject.summary}</p>
              <p className="text-xs leading-relaxed text-slate-400">
                {selectedProject.contextDetail}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-800 pt-4 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
              <Radio className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              Verified public record
            </span>
            <a
              href={selectedProject.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#0D111A] px-3 py-2 text-xs font-semibold text-[#38BDF8] transition-colors hover:border-[#38BDF8] hover:text-white"
            >
              <span>Source: {selectedProject.sourceName}</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
