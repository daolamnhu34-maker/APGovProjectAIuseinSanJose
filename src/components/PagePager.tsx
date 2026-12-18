import {ArrowLeft, ArrowRight} from 'lucide-react';
import {PAGES, type PageId} from '../data/reportData';

interface PagePagerProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export default function PagePager({activePage, onNavigate}: PagePagerProps) {
  const currentIdx = PAGES.findIndex((p) => p.id === activePage);
  const prevPage = currentIdx > 0 ? PAGES[currentIdx - 1] : null;
  const nextPage = currentIdx >= 0 && currentIdx < PAGES.length - 1 ? PAGES[currentIdx + 1] : null;

  return (
    <nav
      aria-label="Page sequence navigation"
      className="border-t border-[#C1B398] bg-[#ACCEC0] py-7"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          {prevPage ? (
            <button
              type="button"
              onClick={() => onNavigate(prevPage.id)}
              className="group inline-flex items-center gap-3 rounded-lg border border-[#C1B398] bg-[#FBEEC2] px-4 py-3 text-left transition-colors hover:border-[#61A6AB] hover:bg-[#DEEBE5]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-[#605951]" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] font-bold text-[#605951]">
                  PREVIOUS · {prevPage.chapterNumber}
                </p>
                <p className="font-display text-sm font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-2">
                  {prevPage.label}: {prevPage.subtitle}
                </p>
              </div>
            </button>
          ) : (
            <div className="text-xs font-semibold text-[#605951]">
              Page 00 · Overview Start
            </div>
          )}
        </div>

        <div>
          {nextPage && (
            <button
              type="button"
              onClick={() => onNavigate(nextPage.id)}
              className="group inline-flex items-center gap-3 rounded-lg border-2 border-[#61A6AB] bg-[#605951] px-5 py-3 text-right text-[#FBEEC2] transition-opacity hover:opacity-90"
            >
              <div>
                <p className="font-mono text-[11px] font-bold text-[#ACCEC0]">
                  NEXT PAGE · {nextPage.chapterNumber}
                </p>
                <p className="font-display text-sm font-bold text-[#FBEEC2]">
                  {nextPage.label}: {nextPage.subtitle}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#ACCEC0]" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
