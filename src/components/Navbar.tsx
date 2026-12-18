import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {PAGES, type PageId} from '../data/reportData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId, subTab?: string) => void;
}

const NAV_PAGE_IDS: PageId[] = [
  'crossroads',
  'hidden-costs',
  'community',
  'policy',
  'sources',
];

export default function Navbar({activePage, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelect = (page: PageId, subTab?: string) => {
    onNavigate(page, subTab);
    setMobileOpen(false);
  };

  const navPages = PAGES.filter((p) => NAV_PAGE_IDS.includes(p.id));
  const currentIdx = Math.max(0, PAGES.findIndex((p) => p.id === activePage));
  const pagePct = ((currentIdx + 1) / PAGES.length) * 100;

  return (
    <header className="sticky top-0 z-50 border-b border-[#C1B398] bg-[#FBEEC2]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          aria-current={activePage === 'home' ? 'page' : undefined}
          className="font-display text-base font-bold tracking-tight text-[#605951] whitespace-nowrap shrink-0 border-b-2 border-[#61A6AB] pb-0.5 hover:opacity-80 transition-opacity rounded-sm"
        >
          Powering AI
        </button>

        {/* Multi-page top navigation */}
        <nav
          aria-label="Primary pages"
          className="hidden md:flex items-center gap-5 text-sm font-semibold text-[#605951]"
        >
          {navPages.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2 whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'border-[#61A6AB] text-[#605951]'
                    : 'border-transparent text-[#605951] hover:border-[#ACCEC0]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('take-action')}
            aria-current={activePage === 'take-action' ? 'page' : undefined}
            className={`hidden sm:inline-flex items-center justify-center rounded-md border border-[#61A6AB] px-4 py-2 text-xs font-bold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 ${
              activePage === 'take-action'
                ? 'bg-[#605951] text-[#FBEEC2]'
                : 'bg-[#DEEBE5] text-[#605951] hover:bg-[#ACCEC0]'
            }`}
          >
            Take Action
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#C1B398] bg-[#DEEBE5] text-[#605951] md:hidden hover:bg-[#ACCEC0]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-[#C1B398] bg-[#FBEEC2] px-4 py-4 md:hidden">
          <nav aria-label="Mobile page navigation" className="flex flex-col gap-1">
            {PAGES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`${
                  idx > 0 ? 'border-t border-[#C1B398] ' : ''
                }py-2.5 text-left text-sm font-bold text-[#605951] ${
                  activePage === item.id
                    ? 'underline decoration-[#61A6AB] decoration-2 underline-offset-4'
                    : ''
                }`}
              >
                {item.chapterNumber}. {item.label}
              </button>
            ))}
            <div className="border-t border-[#C1B398] pt-3">
              <button
                type="button"
                onClick={() => handleSelect('take-action')}
                className="block w-full rounded-md border border-[#61A6AB] bg-[#605951] px-4 py-2.5 text-center text-xs font-bold text-[#FBEEC2]"
              >
                Take Action Now
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* Subtle chapter progress bar */}
      <div aria-hidden="true" className="h-[3px] w-full bg-[#DEEBE5]">
        <div
          className="h-full origin-left bg-[#61A6AB] transition-all duration-200 ease-out"
          style={{width: `${pagePct}%`}}
        />
      </div>
    </header>
  );
}
