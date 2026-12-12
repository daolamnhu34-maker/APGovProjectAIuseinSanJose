import {ExternalLink, FileText} from 'lucide-react';
import {SOURCES, type PageId} from '../data/reportData';

interface SourcesFooterProps {
  showFullSources?: boolean;
  onNavigate?: (page: PageId) => void;
}

export default function SourcesFooter({
  showFullSources = true,
  onNavigate,
}: SourcesFooterProps) {
  return (
    <footer id="sources" className={`${showFullSources ? 'animate-page-enter ' : ''}bg-[#06080C] pt-14 pb-14`}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {showFullSources && (
          <>
            <div className="max-w-3xl">
              <p className="text-xs font-medium tracking-wider text-[#FF6B1A]">
                06. Verification &amp; Citations{' '}
                <span aria-hidden="true" className="mx-2 text-slate-600">/</span>{' '}
                <span className="text-slate-400">Evidence &amp; Public Record</span>
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                SOURCES &amp; FURTHER READING
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                All factual claims in this investigation are drawn from verified news reporting,
                official City of San Jose government records, and community coverage. Real-life
                documentary photographs are sourced from Wikimedia Commons under open Creative
                Commons / CC0 licenses.
              </p>
            </div>

            <div className="mt-10 mb-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {SOURCES.map((source) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-hover-sheen group flex flex-col justify-between rounded-lg border border-slate-800 bg-[#0D111A] p-6 transition-colors duration-150 hover:border-[#FF6B1A]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span>
                        <strong className="font-semibold text-[#FACC15]">{source.category}</strong>{' '}
                        <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                        <span>{source.outlet}</span>
                      </span>
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-[#FF6B1A]"
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="mt-3 font-display text-base font-bold text-white group-hover:text-[#FACC15] transition-colors">
                      {source.title}
                    </h2>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                      {source.description}
                    </p>
                  </div>

                  <p className="mt-5 truncate font-mono text-[11px] text-slate-500 group-hover:text-slate-300">
                    {source.url}
                  </p>
                </a>
              ))}
            </div>
          </>
        )}

        {/* Publication Colophon / Global Footer */}
        <div
          className={`flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between ${
            showFullSources ? 'border-t border-slate-800/80 pt-8' : ''
          }`}
        >
          <div className="flex items-start gap-3">
            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B1A]" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-bold text-white">
                POWERING AI, AT WHAT COST?
              </p>
              <p className="mt-1 text-xs text-slate-400">
                AP Government Civic Engagement Investigation · San Jose Data Center Moratorium &amp;
                Power Grid Strain · Verified December 2026
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-xs text-slate-400">
            <button
              type="button"
              onClick={() => onNavigate?.('home')}
              className="hover:text-white transition-colors"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('crossroads')}
              className="hover:text-white transition-colors"
            >
              Crossroads
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('hidden-costs')}
              className="hover:text-white transition-colors"
            >
              Hidden Costs
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('community')}
              className="hover:text-white transition-colors"
            >
              Community
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('policy')}
              className="hover:text-white transition-colors"
            >
              Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('take-action')}
              className="hover:text-white transition-colors"
            >
              Take Action
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('sources')}
              className="hover:text-white transition-colors"
            >
              Sources
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
