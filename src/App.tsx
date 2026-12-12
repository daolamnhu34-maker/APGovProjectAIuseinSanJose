/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CrossroadsSection from './components/CrossroadsSection';
import HiddenCostsSection from './components/HiddenCostsSection';
import CommunitySection from './components/CommunitySection';
import GovernmentPolicySection from './components/GovernmentPolicySection';
import CivicEngagementSection from './components/CivicEngagementSection';
import SourcesFooter from './components/SourcesFooter';
import PagePager from './components/PagePager';
import {PAGES, type PageId} from './data/reportData';

const DEFAULT_SUB_TABS: Partial<Record<PageId, string>> = {
  crossroads: 'brief',
  'hidden-costs': 'energy-dashboard',
  community: 'perspectives',
  policy: 'standards',
  'take-action': 'outreach',
};

function parseHash(): {page: PageId; subTab: string} {
  const raw = window.location.hash.replace(/^#/, '');
  const [pagePart, subPart] = raw.split('/');
  const page = PAGES.some((p) => p.id === pagePart) ? (pagePart as PageId) : 'home';
  const meta = PAGES.find((p) => p.id === page);
  const validSub =
    subPart && meta?.subSections?.some((s) => s.id === subPart)
      ? subPart
      : DEFAULT_SUB_TABS[page] ?? '';
  return {page, subTab: validSub};
}

export default function App() {
  const [route, setRoute] = useState<{page: PageId; subTab: string}>(() =>
    typeof window !== 'undefined' ? parseHash() : {page: 'home', subTab: ''},
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId, subTab?: string) => {
    const resolvedSub = subTab ?? DEFAULT_SUB_TABS[page] ?? '';
    setRoute({page, subTab: resolvedSub});

    const nextHash = resolvedSub ? `#${page}/${resolvedSub}` : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#080A0F] text-slate-100">
      <Navbar activePage={route.page} activeSubTab={route.subTab} onNavigate={navigateTo} />

      <main className="flex-1">
        {route.page === 'home' && <HeroSection onNavigate={navigateTo} />}

        {route.page === 'crossroads' && (
          <CrossroadsSection
            activeTab={route.subTab || 'brief'}
            onTabChange={(tab) => navigateTo('crossroads', tab)}
          />
        )}

        {route.page === 'hidden-costs' && (
          <HiddenCostsSection
            activeTab={route.subTab || 'energy-dashboard'}
            onTabChange={(tab) => navigateTo('hidden-costs', tab)}
          />
        )}

        {route.page === 'community' && (
          <CommunitySection
            activeTab={route.subTab || 'perspectives'}
            onTabChange={(tab) => navigateTo('community', tab)}
          />
        )}

        {route.page === 'policy' && (
          <GovernmentPolicySection
            activeTab={route.subTab || 'standards'}
            onTabChange={(tab) => navigateTo('policy', tab)}
          />
        )}

        {route.page === 'take-action' && (
          <CivicEngagementSection
            activeTab={route.subTab || 'outreach'}
            onTabChange={(tab) => navigateTo('take-action', tab)}
          />
        )}

        {route.page === 'sources' && (
          <SourcesFooter showFullSources={true} onNavigate={navigateTo} />
        )}

        {route.page !== 'sources' && (
          <PagePager activePage={route.page} onNavigate={navigateTo} />
        )}
      </main>

      {route.page !== 'sources' && (
        <SourcesFooter showFullSources={false} onNavigate={navigateTo} />
      )}
    </div>
  );
}
