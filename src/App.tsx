/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {PAGES, type PageId} from './data/reportData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CrossroadsSection from './components/CrossroadsSection';
import HiddenCostsSection from './components/HiddenCostsSection';
import CommunitySection from './components/CommunitySection';
import GovernmentPolicySection from './components/GovernmentPolicySection';
import CivicEngagementSection from './components/CivicEngagementSection';
import PagePager from './components/PagePager';
import SourcesFooter from './components/SourcesFooter';

const VALID_PAGES = new Set<PageId>(PAGES.map((p) => p.id));

function parseHash(): {page: PageId; subTab?: string} {
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw) return {page: 'home'};
  const [pagePart, subPart] = raw.split('/');
  if (VALID_PAGES.has(pagePart as PageId)) {
    return {page: pagePart as PageId, subTab: subPart || undefined};
  }
  return {page: 'home'};
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [crossroadsTab, setCrossroadsTab] = useState<string>('brief');
  const [hiddenCostsTab, setHiddenCostsTab] = useState<string>('energy-dashboard');
  const [communityTab, setCommunityTab] = useState<string>('perspectives');
  const [policyTab, setPolicyTab] = useState<string>('standards');
  const [takeActionTab, setTakeActionTab] = useState<string>('outreach');

  const applySubTab = (page: PageId, subTab?: string) => {
    if (!subTab) return;
    if (page === 'crossroads') setCrossroadsTab(subTab);
    if (page === 'hidden-costs') setHiddenCostsTab(subTab);
    if (page === 'community') setCommunityTab(subTab);
    if (page === 'policy') setPolicyTab(subTab);
    if (page === 'take-action') setTakeActionTab(subTab);
  };

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseHash();
      setActivePage(parsed.page);
      applySubTab(parsed.page, parsed.subTab);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleNavigate = (page: PageId, subTab?: string) => {
    setActivePage(page);
    applySubTab(page, subTab);
    const nextHash = subTab ? `#${page}/${subTab}` : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSubTabChange = (page: PageId, nextTab: string) => {
    applySubTab(page, nextTab);
    const nextHash = `#${page}/${nextTab}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#DEEBE5] text-[#605951]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {activePage === 'home' && <HeroSection onNavigate={handleNavigate} />}

        {activePage === 'crossroads' && (
          <CrossroadsSection
            activeTab={crossroadsTab}
            onTabChange={(tab) => handleSubTabChange('crossroads', tab)}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'hidden-costs' && (
          <HiddenCostsSection
            activeTab={hiddenCostsTab}
            onTabChange={(tab) => handleSubTabChange('hidden-costs', tab)}
          />
        )}

        {activePage === 'community' && (
          <CommunitySection
            activeTab={communityTab}
            onTabChange={(tab) => handleSubTabChange('community', tab)}
          />
        )}

        {activePage === 'policy' && (
          <GovernmentPolicySection
            activeTab={policyTab}
            onTabChange={(tab) => handleSubTabChange('policy', tab)}
          />
        )}

        {activePage === 'take-action' && (
          <CivicEngagementSection
            activeTab={takeActionTab}
            onTabChange={(tab) => handleSubTabChange('take-action', tab)}
          />
        )}

        {activePage === 'sources' && (
          <SourcesFooter showFullSources={true} onNavigate={handleNavigate} />
        )}
      </main>

      <PagePager activePage={activePage} onNavigate={(page) => handleNavigate(page)} />

      {activePage !== 'sources' && (
        <SourcesFooter showFullSources={false} onNavigate={handleNavigate} />
      )}
    </div>
  );
}
