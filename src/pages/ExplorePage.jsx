import React, { useState, useEffect, useCallback } from 'react';
import { useMuseum } from '../context/MuseumContext';
import EventsStage from '../components/explore/EventsStage';
import ExploreDock from '../components/explore/ExploreDock';
import DiscoverPanel from '../components/explore/DiscoverPanel';
import CollectionsContent from '../components/explore/CollectionsContent';
import MuseumsContent from '../components/explore/MuseumsContent';
import OnboardingCoachmark from '../components/explore/OnboardingCoachmark';
import { EXPLORE_I18N } from '../data/exploreData';

export default function ExplorePage({ filterMode = 'all', navigate }) {
  const { favorites } = useMuseum();
  const [lang, setLang] = useState('VI');
  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;

  // Helper to parse query parameters from window.location.hash
  const parseHashParams = useCallback(() => {
    const hash = window.location.hash;
    const queryIdx = hash.indexOf('?');
    if (queryIdx === -1) {
      return {
        panel: filterMode === 'favorites' ? 'collections' : null,
        lens: 'theme',
        region: 'all',
        q: '',
        museum: '',
        saved: filterMode === 'favorites',
      };
    }
    const searchParams = new URLSearchParams(hash.slice(queryIdx + 1));
    return {
      panel: searchParams.get('panel') || null,
      lens: searchParams.get('lens') || 'theme',
      region: searchParams.get('region') || 'all',
      q: searchParams.get('q') || '',
      museum: searchParams.get('museum') || '',
      saved: searchParams.get('saved') === '1' || searchParams.get('saved') === 'true' || filterMode === 'favorites',
    };
  }, [filterMode]);

  // Initial State from URL
  const initialParams = parseHashParams();
  const [activePanel, setActivePanel] = useState(initialParams.panel);
  const [activeLens, setActiveLens] = useState(initialParams.lens);
  const [activeRegion, setActiveRegion] = useState(initialParams.region);
  const [queryParam, setQueryParam] = useState(initialParams.q);
  const [savedFilterParam, setSavedFilterParam] = useState(initialParams.saved);
  const [museumFilterParam, setMuseumFilterParam] = useState(initialParams.museum);

  // Sync state with URL hash change (e.g. Browser Back/Forward buttons)
  useEffect(() => {
    const handleHashChange = () => {
      const params = parseHashParams();
      setActivePanel(params.panel);
      if (params.lens) setActiveLens(params.lens);
      if (params.region) setActiveRegion(params.region);
      setQueryParam(params.q);
      setSavedFilterParam(params.saved);
      setMuseumFilterParam(params.museum);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [parseHashParams]);

  // Update hash when panel or sub-options change
  const updateUrl = (panel, options = {}) => {
    if (!panel) {
      window.location.hash = '#/explore';
      return;
    }
    const params = new URLSearchParams();
    params.set('panel', panel);

    const merged = {
      lens: options.lens || activeLens,
      region: options.region || activeRegion,
      q: options.q !== undefined ? options.q : queryParam,
      saved: options.saved !== undefined ? (options.saved ? '1' : '') : (savedFilterParam ? '1' : ''),
      museum: options.museum !== undefined ? options.museum : museumFilterParam,
    };

    Object.entries(merged).forEach(([k, v]) => {
      if (v) params.set(k, String(v));
    });

    window.location.hash = `#/explore?${params.toString()}`;
  };

  // Open panel from dock
  const handleOpenPanel = (panelName, options = {}) => {
    setActivePanel(panelName);
    if (options.lens) setActiveLens(options.lens);
    if (options.region) setActiveRegion(options.region);
    if (options.saved !== undefined) setSavedFilterParam(options.saved);
    if (options.museum !== undefined) setMuseumFilterParam(options.museum);
    updateUrl(panelName, options);
  };

  // Close panel
  const handleClosePanel = () => {
    setActivePanel(null);
    updateUrl(null);
  };

  // Switch to Collections panel with pre-applied museum filter
  const handleSelectMuseumArtifacts = (museumId) => {
    setMuseumFilterParam(museumId);
    setActivePanel('collections');
    updateUrl('collections', { museum: museumId });
  };

  // Panel Tabs configuration
  const collectionTabs = [
    { id: 'theme', label: t.lensTheme },
    { id: 'period', label: t.lensPeriod },
    { id: 'material', label: t.lensMaterial },
    { id: 'curated', label: t.lensCurated },
    { id: 'keyword', label: t.lensKeyword },
  ];

  const museumTabs = [
    { id: 'all', label: lang === 'VI' ? 'Tất cả' : 'All' },
    { id: 'north', label: lang === 'VI' ? 'Miền Bắc' : 'Northern' },
    { id: 'south', label: lang === 'VI' ? 'Miền Nam' : 'Southern' },
  ];

  const isPanelOpen = activePanel !== null;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#FAF8F5] font-sans selection:bg-[#1C2024] selection:text-white">
      
      {/* 1. EVENTS STAGE (Scales to 0.96 and pauses ambient fx when panel opens) */}
      <div
        className={`w-full h-full transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          isPanelOpen ? 'scale-[0.96] origin-top' : 'scale-100'
        }`}
      >
        <EventsStage
          navigate={navigate}
          lang={lang}
          isPanelOpen={isPanelOpen}
          onOpenPanel={handleOpenPanel}
        />
      </div>

      {/* 3. FLOATING DOCK (Hidden when panel is open to avoid visual clutter) */}
      {!isPanelOpen && (
        <ExploreDock
          onOpenPanel={handleOpenPanel}
          activePanel={activePanel}
          favoritesCount={favorites.length}
          lang={lang}
        />
      )}

      {/* 4. ONBOARDING COACHMARK (Hidden when panel is open) */}
      <OnboardingCoachmark
        isPanelOpen={isPanelOpen}
        lang={lang}
      />

      {/* 5. DISCOVER PANEL (SHARED SHELL: 24vh PEEK ZONE + 12PX STRIPE + CONTENT ZONE) */}
      <DiscoverPanel
        isOpen={isPanelOpen}
        onClose={handleClosePanel}
        title={activePanel === 'museums' ? t.exploreMuseumsTitle : t.exploreTitle}
        tabs={activePanel === 'museums' ? museumTabs : collectionTabs}
        activeTab={activePanel === 'museums' ? activeRegion : activeLens}
        onTabChange={(newTab) => {
          if (activePanel === 'museums') {
            setActiveRegion(newTab);
            updateUrl('museums', { region: newTab });
          } else {
            setActiveLens(newTab);
            updateUrl('collections', { lens: newTab });
          }
        }}
        lang={lang}
      >
        {activePanel === 'collections' && (
          <CollectionsContent
            activeLens={activeLens}
            onLensChange={(lens) => {
              setActiveLens(lens);
              updateUrl('collections', { lens });
            }}
            initialQuery={queryParam}
            initialSaved={savedFilterParam}
            initialMuseumFilter={museumFilterParam}
            lang={lang}
          />
        )}

        {activePanel === 'museums' && (
          <MuseumsContent
            activeRegion={activeRegion}
            onRegionChange={(reg) => {
              setActiveRegion(reg);
              updateUrl('museums', { region: reg });
            }}
            onSelectMuseumArtifacts={handleSelectMuseumArtifacts}
            navigate={navigate}
            lang={lang}
          />
        )}
      </DiscoverPanel>

    </div>
  );
}
