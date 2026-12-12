import {ArrowLeft, ArrowRight} from 'lucide-react';
import {PAGES, type PageId} from '../data/reportData';

interface PagePagerProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export default function PagePager({activePage, onNavigate}: PagePagerProps) {
  const currentIndex = PAGES.findIndex((p) => p.id === activePage);
  if (currentIndex === -1) return null;

  const prevPage = currentIndex > 0 ? PAGES[currentIndex - 1] : null;
  const nextPage = currentIndex < PAGES.length - 1 ? PAGES[currentIndex + 1] : null;

  return (
    <div className="border-t border-slate-800/80 bg-[#080A0F] py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        {prevPage ? (
          <button
            type="button"
            onClick={() => onNavigate(prevPage.id)}
            className="group flex items-center gap-3 rounded-lg border border-slate-800 bg-[#0D111A] px-5 py-3.5 text-left transition-colors hover:border-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            <ArrowLeft
              className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-x-0.5 group-hover:text-[#FACC15]"
              aria-hidden="true"
            />
            <div>
              <p className="font-mono text-[11px] text-slate-500">
                Previous · {prevPage.chapterNumber}
              </p>
              <p className="font-display text-sm font-bold text-white group-hover:text-[#FACC15]">
                {prevPage.label}
              </p>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextPage && (
          <button
            type="button"
            onClick={() => onNavigate(nextPage.id)}
            className="group flex items-center justify-between gap-4 rounded-lg border border-[#FF6B1A]/60 bg-[#131823] px-5 py-3.5 text-left transition-colors hover:border-[#FACC15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            <div>
              <p className="font-mono text-[11px] text-[#FF6B1A]">
                Next Chapter · {nextPage.chapterNumber}
              </p>
              <p className="font-display text-sm font-bold text-white group-hover:text-[#FACC15]">
                {nextPage.label} — {nextPage.subtitle}
              </p>
            </div>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[#FACC15] transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        )}
      </div>
    </div>
  );
}
