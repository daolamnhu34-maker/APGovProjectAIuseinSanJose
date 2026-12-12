import {useEffect, useRef, useState} from 'react';
import {ChevronDown, Menu, X} from 'lucide-react';
import {PAGES, type PageId} from '../data/reportData';

interface NavbarProps {
  activePage: PageId;
  activeSubTab: string;
  onNavigate: (page: PageId, subTab?: string) => void;
}

const NAV_PAGE_IDS: PageId[] = ['crossroads', 'hidden-costs', 'community', 'policy', 'sources'];

export default function Navbar({activePage, activeSubTab, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<PageId | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const navLinks = PAGES.filter((page) => NAV_PAGE_IDS.includes(page.id));
  const takeActionMeta = PAGES.find((page) => page.id === 'take-action');

  const currentIndex = Math.max(
    0,
    PAGES.findIndex((page) => page.id === activePage),
  );
  const progressPercent = ((currentIndex + 1) / PAGES.length) * 100;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelect = (pageId: PageId, subTab?: string) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    onNavigate(pageId, subTab);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#080A0F]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-base font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0 hover:text-[#FACC15] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] rounded-sm"
        >
          Powering AI
        </button>

        {/* Desktop Nav Links with Dropdown Section Menus */}
        <nav
          aria-label="Primary dashboard navigation"
          className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-300"
        >
          {navLinks.map((item) => {
            const isActive = activePage === item.id;
            const hasSub = Boolean(item.subSections && item.subSections.length > 0);
            const isDropOpen = openDropdown === item.id;

            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => hasSub && setOpenDropdown(item.id)}
                onMouseLeave={() => hasSub && setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (hasSub) {
                      setOpenDropdown((curr) => (curr === item.id ? null : item.id));
                    } else {
                      handleSelect(item.id);
                    }
                  }}
                  aria-expanded={hasSub ? isDropOpen : undefined}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] rounded-sm ${
                    isActive ? 'text-[#FACC15]' : 'text-slate-300 hover:text-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {hasSub && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isDropOpen ? 'rotate-180 text-[#FACC15]' : 'text-slate-500'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>

                {hasSub && isDropOpen && (
                  <div
                    role="menu"
                    className="animate-page-enter absolute left-0 top-full w-64 rounded-lg border border-slate-800 bg-[#0D111A] p-1.5 shadow-xl"
                  >
                    {item.subSections!.map((sub) => {
                      const subSelected = isActive && activeSubTab === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          role="menuitem"
                          onClick={() => handleSelect(item.id, sub.id)}
                          className={`block w-full rounded-md px-3 py-2 text-left text-xs font-medium transition-colors ${
                            subSelected
                              ? 'bg-[#131823] text-[#FACC15]'
                              : 'text-slate-300 hover:bg-[#131823] hover:text-white'
                          }`}
                        >
                          {sub.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Take Action Dropdown CTA */}
        <div
          className="relative flex items-center gap-3 shrink-0"
          onMouseEnter={() => setOpenDropdown('take-action')}
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <button
            type="button"
            onClick={() =>
              setOpenDropdown((curr) => (curr === 'take-action' ? null : 'take-action'))
            }
            aria-expanded={openDropdown === 'take-action'}
            aria-current={activePage === 'take-action' ? 'page' : undefined}
            className={`hidden sm:inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
              activePage === 'take-action'
                ? 'bg-[#FACC15] text-[#080A0F]'
                : 'bg-[#FF6B1A] text-[#080A0F] hover:bg-[#FACC15]'
            }`}
          >
            <span>Take Action</span>
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {openDropdown === 'take-action' && takeActionMeta?.subSections && (
            <div
              role="menu"
              className="animate-page-enter absolute right-0 top-full mt-0.5 w-64 rounded-lg border border-slate-800 bg-[#0D111A] p-1.5 shadow-xl"
            >
              {takeActionMeta.subSections.map((sub) => {
                const subSelected = activePage === 'take-action' && activeSubTab === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    role="menuitem"
                    onClick={() => handleSelect('take-action', sub.id)}
                    className={`block w-full rounded-md px-3 py-2 text-left text-xs font-medium transition-colors ${
                      subSelected
                        ? 'bg-[#131823] text-[#FACC15]'
                        : 'text-slate-300 hover:bg-[#131823] hover:text-white'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-800 text-slate-300 md:hidden hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with Separated Section Shortcuts */}
      {mobileOpen && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-slate-800 bg-[#0D111A] px-4 py-4 md:hidden">
          <nav aria-label="Mobile dashboard navigation" className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleSelect('home')}
              className={`py-1.5 text-left text-sm font-semibold ${
                activePage === 'home' ? 'text-[#FACC15]' : 'text-slate-200'
              }`}
            >
              Overview
            </button>
            {navLinks.map((item) => (
              <div key={item.id} className="border-t border-slate-800/80 pt-2.5">
                <button
                  type="button"
                  onClick={() => handleSelect(item.id, item.subSections?.[0]?.id)}
                  className={`text-left text-sm font-semibold ${
                    activePage === item.id ? 'text-[#FACC15]' : 'text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
                {item.subSections && (
                  <div className="mt-1.5 flex flex-col gap-1 pl-3">
                    {item.subSections.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => handleSelect(item.id, sub.id)}
                        className="py-1 text-left text-xs text-slate-400 hover:text-[#FACC15]"
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="border-t border-slate-800/80 pt-2.5">
              <button
                type="button"
                onClick={() => handleSelect('take-action', 'outreach')}
                className="w-full rounded-md bg-[#FF6B1A] px-4 py-2.5 text-xs font-semibold text-[#080A0F]"
              >
                Take Action Now
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* Chapter progress bar */}
      <div aria-hidden="true" className="h-[2px] w-full bg-slate-900">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#FF6B1A] via-[#FACC15] to-[#38BDF8] transition-transform duration-300 ease-out"
          style={{transform: `scaleX(${progressPercent / 100})`}}
        />
      </div>
    </header>
  );
}
