import {ExternalLink, FileText} from 'lucide-react';
import {SOURCES, type PageId} from '../data/reportData';

interface SourcesFooterProps {
  showFullSources?: boolean;
  onNavigate?: (page: PageId, subTab?: string) => void;
}

export default function SourcesFooter({
  showFullSources = true,
  onNavigate,
}: SourcesFooterProps) {
  return (
    <footer
      id="sources"
      className={`${
        showFullSources ? 'animate-page-enter py-14 ' : 'py-8 '
      }border-t border-[#C1B398] bg-[#DEEBE5] text-[#605951]`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {showFullSources && (
          <>
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-wider text-[#605951]">
                <span className="border-b-2 border-[#61A6AB] pb-0.5">
                  06. Sources and Citations
                </span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Public Record and News</span>
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#605951] sm:text-4xl lg:text-5xl">
                SOURCES AND FURTHER READING
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#605951]">
                All factual claims in this AP Government project come from news reporting, official
                City of San Jose and California Energy Commission records, and local campus
                reporting. Documentary photos are from Wikimedia Commons under open Creative Commons
                or CC0 licenses.
              </p>
            </div>

            <div className="mt-10 mb-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {SOURCES.map((source) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-lg border border-[#C1B398] bg-[#FBEEC2] p-6 transition-colors duration-150 hover:border-[#61A6AB] hover:bg-[#ACCEC0]/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#605951]">
                      <span>
                        <strong className="font-bold border-b-2 border-[#61A6AB] pb-0.5">
                          {source.category}
                        </strong>{' '}
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{source.outlet}</span>
                      </span>
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-[#605951]"
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="mt-3 font-display text-base font-bold text-[#605951] group-hover:underline decoration-[#61A6AB] decoration-2 underline-offset-2">
                      {source.title}
                    </h2>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#605951]">
                      {source.description}
                    </p>
                  </div>

                  <p className="mt-5 truncate font-mono text-[11px] text-[#605951]/80">
                    {source.url}
                  </p>
                </a>
              ))}
            </div>
          </>
        )}

        {/* Footer Info Bar */}
        <div className="flex flex-col gap-6 rounded-xl border border-[#C1B398] bg-[#FBEEC2] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#605951]" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-bold text-[#605951]">
                POWERING AI, AT WHAT COST?
              </p>
              <p className="mt-1 text-xs text-[#605951]">
                AP Government Civic Engagement Project · San Jose Data Centers and City Council
                Standards · Updated Dec 2026
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-[#605951]"
          >
            <button
              type="button"
              onClick={() => onNavigate?.('home')}
              className="underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0]"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('crossroads')}
              className="underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0]"
            >
              Crossroads
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('hidden-costs')}
              className="underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0]"
            >
              Hidden Costs
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('community')}
              className="underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0]"
            >
              Community
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('community', 'student-take')}
              className="underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0]"
            >
              My Opinion
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('policy')}
              className="underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0]"
            >
              Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('take-action')}
              className="underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0]"
            >
              Take Action
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('sources')}
              className="underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0]"
            >
              Sources
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
