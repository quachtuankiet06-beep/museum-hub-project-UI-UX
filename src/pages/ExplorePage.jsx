import React, { useState, useEffect, useCallback } from 'react';
import { useMuseum } from '../context/MuseumContext';
import EventsStage from '../components/explore/EventsStage';
import ExploreDock from '../components/explore/ExploreDock';
import DiscoverPanel from '../components/explore/DiscoverPanel';
import CollectionsContent from '../components/explore/CollectionsContent';
import OnboardingCoachmark from '../components/explore/OnboardingCoachmark';
import {
  EXPLORE_MUSEUMS,
  MATERIAL_GROUPS,
  PERIOD_GROUPS,
  TRENDING_SEARCH_TAGS,
  EXPLORE_I18N,
} from '../data/exploreData';
import { Landmark, Clock, Palette, Search, X } from 'lucide-react';

export default function ExplorePage({ filterMode = 'all', navigate }) {
  const { artifacts, favorites } = useMuseum();
  const [lang, setLang] = useState('VI');
  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;

  // Helper to parse query parameters from window.location.hash
  const parseHashParams = useCallback(() => {
    const hash = window.location.hash;
    const queryIdx = hash.indexOf('?');
    if (queryIdx === -1) {
      return {
        panel: filterMode === 'favorites' ? 'collections' : null,
        lens: filterMode === 'favorites' ? 'saved' : 'museum',
        q: '',
        museum: '',
        period: null,
        material: null,
        saved: filterMode === 'favorites',
      };
    }
    const searchParams = new URLSearchParams(hash.slice(queryIdx + 1));
    return {
      panel: searchParams.get('panel') || null,
      lens: searchParams.get('lens') || 'museum',
      q: searchParams.get('q') || '',
      museum: searchParams.get('museum') || '',
      period: searchParams.get('period') || null,
      material: searchParams.get('material') || null,
      saved: searchParams.get('saved') === '1' || searchParams.get('saved') === 'true' || filterMode === 'favorites',
    };
  }, [filterMode]);

  const initialParams = parseHashParams();
  const [activePanel, setActivePanel] = useState(initialParams.panel);
  const [activeLens, setActiveLens] = useState(initialParams.lens);
  const [queryParam, setQueryParam] = useState(initialParams.q);
  const [savedFilterParam, setSavedFilterParam] = useState(initialParams.saved);
  const [museumFilterParam, setMuseumFilterParam] = useState(initialParams.museum);
  const [periodFilterParam, setPeriodFilterParam] = useState(initialParams.period);
  const [materialFilterParam, setMaterialFilterParam] = useState(initialParams.material);

  useEffect(() => {
    const handleHashChange = () => {
      const params = parseHashParams();
      setActivePanel(params.panel);
      if (params.lens) setActiveLens(params.lens);
      setQueryParam(params.q);
      setSavedFilterParam(params.saved);
      setMuseumFilterParam(params.museum);
      setPeriodFilterParam(params.period);
      setMaterialFilterParam(params.material);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [parseHashParams]);

  const updateUrl = (panel, options = {}) => {
    if (!panel) {
      window.location.hash = '#/explore';
      return;
    }
    const params = new URLSearchParams();
    params.set('panel', panel);

    const merged = {
      lens: options.lens !== undefined ? options.lens : activeLens,
      q: options.q !== undefined ? options.q : queryParam,
      saved: options.saved !== undefined ? (options.saved ? '1' : '') : (savedFilterParam ? '1' : ''),
      museum: options.museum !== undefined ? options.museum : museumFilterParam,
      period: options.period !== undefined ? options.period : periodFilterParam,
      material: options.material !== undefined ? options.material : materialFilterParam,
    };

    Object.entries(merged).forEach(([k, v]) => {
      if (v) params.set(k, String(v));
    });

    window.location.hash = `#/explore?${params.toString()}`;
  };

  const handleOpenLens = (lensId) => {
    setActivePanel('collections');
    setActiveLens(lensId);

    const options = { lens: lensId };
    if (lensId === 'saved') {
      options.saved = true;
      setSavedFilterParam(true);
    } else {
      options.saved = false;
      setSavedFilterParam(false);
    }

    updateUrl('collections', options);
  };

  const handleClosePanel = () => {
    setActivePanel(null);
    updateUrl(null);
  };

  const isPanelOpen = activePanel !== null;

  // =========================================================================
  // TẦNG 1: THIẾT KẾ CARD THU GỌN VỀ CHIỀU CAO (h-[76px]) KHÔNG LÀM CHẬM TẦM NHÌN
  // =========================================================================
  const renderVisualIllustrativeCards = () => {
    // 1. Theo Bảo tàng
    if (activeLens === 'museum') {
      return (
        <div className="flex items-center gap-2.5 py-0.5">
          {/* Nút Toàn bộ bảo tàng */}
          <button
            onClick={() => {
              setMuseumFilterParam('');
              updateUrl('collections', { museum: '' });
            }}
            className={`min-w-[110px] sm:min-w-[125px] h-[72px] p-2.5 rounded-xl flex flex-col justify-between text-left transition-all duration-250 backdrop-blur-md shrink-0 border ${museumFilterParam === ''
              ? 'bg-white/30 border-white text-white shadow-md ring-1 ring-white/50'
              : 'bg-white/10 hover:bg-white/15 border-white/20 text-white/80'
              }`}
          >
            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white">
              <Landmark className="w-3 h-3" />
            </div>
            <div>
              <span className="font-serif font-bold text-xs text-white block leading-tight">
                Tất cả bảo tàng
              </span>
            </div>
          </button>

          {/* Các bảo tàng */}
          {EXPLORE_MUSEUMS.map((m) => {
            const isSelected = museumFilterParam === m.id;

            return (
              <button
                key={m.id}
                onClick={() => {
                  const newVal = isSelected ? '' : m.id;
                  setMuseumFilterParam(newVal);
                  updateUrl('collections', { museum: newVal });
                }}
                className={`min-w-[170px] sm:min-w-[190px] h-[72px] p-2.5 rounded-xl flex flex-col justify-between text-left transition-all duration-200 backdrop-blur-md shrink-0 relative overflow-hidden border ${isSelected
                  ? 'bg-white/30 border-white text-white shadow-md ring-1 ring-white/50'
                  : 'bg-white/10 hover:bg-white/15 border-white/20 text-white/80'
                  }`}
              >
                <img
                  src={m.coverImage}
                  alt={m.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-20 -z-10"
                />
                <div className="flex items-center justify-between text-[9px] font-mono text-white/80">
                  <span className="uppercase tracking-wider font-bold">{m.regionLabel}</span>
                  <span className="text-white/60">📍 {m.city}</span>
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xs text-white line-clamp-1 leading-snug">
                    {lang === 'VI' ? m.name : m.nameEn}
                  </h4>
                </div>
              </button>
            );
          })}
        </div>
      );
    }

    // 2. Theo Thời kỳ
    if (activeLens === 'period') {
      return (
        <div className="flex items-center gap-2.5 py-0.5">
          <button
            onClick={() => {
              setPeriodFilterParam(null);
              updateUrl('collections', { period: '' });
            }}
            className={`min-w-[110px] sm:min-w-[125px] h-[72px] p-2.5 rounded-xl flex flex-col justify-between text-left transition-all duration-200 backdrop-blur-md shrink-0 border ${periodFilterParam === null
              ? 'bg-white/30 border-white text-white shadow-md ring-1 ring-white/50'
              : 'bg-white/10 hover:bg-white/15 border-white/20 text-white/80'
              }`}
          >
            <span className="text-[9px] font-mono uppercase tracking-widest text-amber-300 font-bold">
              TOÀN NIÊN ĐẠI
            </span>
            <span className="font-serif font-bold text-xs text-white block leading-tight">
              Mọi thời kỳ
            </span>
          </button>

          {PERIOD_GROUPS.map((item) => {
            const isSelected = periodFilterParam === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  const newVal = isSelected ? null : item.id;
                  setPeriodFilterParam(newVal);
                  updateUrl('collections', { period: newVal });
                }}
                className={`min-w-[145px] sm:min-w-[160px] h-[72px] p-2.5 rounded-xl flex flex-col justify-between text-left transition-all duration-200 backdrop-blur-md shrink-0 border ${isSelected
                  ? 'bg-white/30 border-white text-white shadow-md ring-1 ring-white/50'
                  : 'bg-white/10 hover:bg-white/15 border-white/20 text-white/80'
                  }`}
              >
                <div className="text-[9px] font-mono text-amber-300 font-bold">
                  KỶ NGUYÊN {item.code}
                </div>
                <div>
                  <span className="font-serif font-bold text-sm text-white block leading-tight">
                    {item.bigTypography}
                  </span>
                  <span className="text-[9px] font-sans text-white/70 block truncate">
                    {lang === 'VI' ? item.title : item.titleEn}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      );
    }

    // 3. Theo Chất liệu
    if (activeLens === 'material') {
      return (
        <div className="flex items-center gap-2.5 py-0.5">
          <button
            onClick={() => {
              setMaterialFilterParam(null);
              updateUrl('collections', { material: '' });
            }}
            className={`min-w-[100px] sm:min-w-[115px] h-[72px] p-2 rounded-xl flex flex-col items-center justify-between text-center transition-all duration-200 backdrop-blur-md shrink-0 border ${materialFilterParam === null
              ? 'bg-white/30 border-white text-white shadow-md ring-1 ring-white/50'
              : 'bg-white/10 hover:bg-white/15 border-white/20 text-white/80'
              }`}
          >
            <div className="w-6 h-6 rounded-full border border-white/40 flex items-center justify-center text-white text-[10px] font-bold">
              ✦
            </div>
            <span className="font-serif font-bold text-xs text-white block leading-tight">
              Tất cả
            </span>
          </button>

          {MATERIAL_GROUPS.map((item) => {
            const isSelected = materialFilterParam === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  const newVal = isSelected ? null : item.id;
                  setMaterialFilterParam(newVal);
                  updateUrl('collections', { material: newVal });
                }}
                className={`min-w-[115px] sm:min-w-[130px] h-[72px] p-2 rounded-xl flex flex-col items-center justify-between text-center transition-all duration-200 backdrop-blur-md shrink-0 border ${isSelected
                  ? 'bg-white/30 border-white text-white shadow-md ring-1 ring-white/50'
                  : 'bg-white/10 hover:bg-white/15 border-white/20 text-white/80'
                  }`}
              >
                <div
                  className="w-6 h-6 rounded-full shadow-xs ring-1 ring-white/50 flex items-center justify-center"
                  style={{ background: item.pattern }}
                >
                  {isSelected && <span className="text-white text-[9px] font-bold">✓</span>}
                </div>
                <span className="font-serif font-medium text-xs text-white block leading-tight truncate max-w-[110px]">
                  {lang === 'VI' ? item.label : item.labelEn}
                </span>
              </button>
            );
          })}
        </div>
      );
    }

    // 4. Theo Tìm kiếm
    if (activeLens === 'keyword') {
      return (
        <div className="space-y-1.5 max-w-xl py-0.5">
          <div className="relative flex items-center">
            <Search className="w-3.5 h-3.5 text-white/70 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={queryParam}
              onChange={(e) => {
                setQueryParam(e.target.value);
                updateUrl('collections', { q: e.target.value });
              }}
              placeholder="Nhập tên bảo vật, tác giả, niên đại..."
              className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-white/15 border border-white/30 text-xs font-sans text-white placeholder-white/50 outline-none focus:bg-white/25 transition-all shadow-inner"
            />
            {queryParam && (
              <button
                onClick={() => {
                  setQueryParam('');
                  updateUrl('collections', { q: '' });
                }}
                className="absolute right-2 text-white/70 hover:text-white"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] text-white/70 font-sans font-medium">Gợi ý:</span>
            {TRENDING_SEARCH_TAGS.map((item) => (
              <button
                key={item.tag}
                onClick={() => {
                  setQueryParam(item.tag);
                  updateUrl('collections', { q: item.tag });
                }}
                className={`px-2 py-0.5 rounded-full text-[10px] font-sans transition-all ${queryParam.toLowerCase() === item.tag.toLowerCase()
                  ? 'bg-white text-[#1C2024] font-bold shadow-xs'
                  : 'bg-white/10 hover:bg-white/20 text-white/90 border border-white/20'
                  }`}
              >
                #{lang === 'VI' ? item.tag : item.tagEn}
              </button>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#FAF8F5] font-sans selection:bg-[#1C2024] selection:text-white">

      {/* 1. EVENTS STAGE */}
      <div
        className={`w-full h-full transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${isPanelOpen ? 'scale-[0.96] origin-top' : 'scale-100'
          }`}
      >
        <EventsStage
          navigate={navigate}
          lang={lang}
          isPanelOpen={isPanelOpen}
          onOpenPanel={(panel, opts) => {
            setActivePanel('collections');
            const targetLens = opts?.lens || (opts?.museum ? 'museum' : 'museum');
            setActiveLens(targetLens);

            const options = { lens: targetLens };
            if (opts?.museum !== undefined) {
              setMuseumFilterParam(opts.museum);
              options.museum = opts.museum;
            }
            if (opts?.period !== undefined) {
              setPeriodFilterParam(opts.period);
              options.period = opts.period;
            }
            if (opts?.material !== undefined) {
              setMaterialFilterParam(opts.material);
              options.material = opts.material;
            }
            if (opts?.q !== undefined) {
              setQueryParam(opts.q);
              options.q = opts.q;
            }
            if (opts?.saved !== undefined) {
              setSavedFilterParam(opts.saved);
              options.saved = opts.saved;
            }

            updateUrl('collections', options);
          }}
        />
      </div>

      {/* TẦNG 0: EXPLORE DOCK NGOÀI MÀN HÌNH */}
      {!isPanelOpen && (
        <ExploreDock
          onOpenLens={handleOpenLens}
          activeLens={activeLens}
          favoritesCount={favorites.length}
          lang={lang}
        />
      )}

      {/* Onboarding Coachmark */}
      <OnboardingCoachmark
        isPanelOpen={isPanelOpen}
        lang={lang}
      />

      {/* DISCOVER PANEL */}
      <DiscoverPanel
        isOpen={isPanelOpen}
        onClose={handleClosePanel}
        title={
          activeLens === 'museum'
            ? (lang === 'VI' ? 'Cổ vật bảo tàng' : 'By Museum')
            : activeLens === 'period'
            ? (lang === 'VI' ? 'Thời kỳ' : 'Period')
            : activeLens === 'material'
            ? (lang === 'VI' ? 'Chất liệu' : 'Material')
            : activeLens === 'keyword'
            ? (lang === 'VI' ? 'Tìm kiếm' : 'Search')
            : activeLens === 'saved'
            ? (lang === 'VI' ? 'Đã lưu' : 'Saved')
            : (lang === 'VI' ? 'Khám phá theo' : 'Discover By')
        }
        tabs={renderVisualIllustrativeCards()}
        lang={lang}
      >
        {/* TẦNG 2 & BỘ SƯU TẬP HIỆN VẬT */}
        <CollectionsContent
          activeLens={activeLens}
          initialQuery={queryParam}
          initialSaved={savedFilterParam}
          initialMuseumFilter={museumFilterParam}
          initialPeriodFilter={periodFilterParam}
          initialMaterialFilter={materialFilterParam}
          onClearAll={() => {
            setMuseumFilterParam('');
            setPeriodFilterParam(null);
            setMaterialFilterParam(null);
            setQueryParam('');
            setSavedFilterParam(false);
            updateUrl('collections', { museum: '', period: '', material: '', q: '', saved: '' });
          }}
          lang={lang}
        />
      </DiscoverPanel>

    </div>
  );
}
