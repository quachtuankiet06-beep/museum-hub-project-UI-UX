import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Sparkles,
  Heart,
  Search,
  X,
  SlidersHorizontal,
  ChevronDown,
  Layers,
  Clock,
  Palette,
  Award,
  ChevronUp,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMuseum } from '../../context/MuseumContext';
import ArtifactCard from '../ArtifactCard';
import {
  MATERIAL_GROUPS,
  PERIOD_GROUPS,
  CURATED_ALLIANCES,
  TRENDING_SEARCH_TAGS,
  EXPLORE_I18N,
  getMaterialGroupOfArtifact,
  getPeriodGroupOfArtifact,
} from '../../data/exploreData';

export default function CollectionsContent({
  activeLens = 'theme',
  onLensChange,
  initialQuery = '',
  initialSaved = false,
  initialMuseumFilter = '',
  lang = 'VI',
}) {
  const { artifacts, favorites, setSelectedArtifact } = useMuseum();
  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;

  // Filter states
  const [selectedTheme, setSelectedTheme] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [selectedAlliance, setSelectedAlliance] = useState(null);
  const [keyword, setKeyword] = useState(initialQuery || '');
  const [onlyTreasure, setOnlyTreasure] = useState(false);
  const [onlySaved, setOnlySaved] = useState(initialSaved);
  const [museumFilter, setMuseumFilter] = useState(initialMuseumFilter || '');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'oldest' | 'name'
  const [isTilesExpanded, setIsTilesExpanded] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const searchInputRef = useRef(null);

  // Sync initial props
  useEffect(() => {
    if (initialSaved) setOnlySaved(true);
  }, [initialSaved]);

  useEffect(() => {
    if (initialMuseumFilter) setMuseumFilter(initialMuseumFilter);
  }, [initialMuseumFilter]);

  // Autofocus when switching to keyword lens
  useEffect(() => {
    if (activeLens === 'keyword') {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [activeLens]);

  // Simulate subtle skeleton loading on filter change
  const triggerLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 200);
  };

  // 1. THEMATIC PORTALS DATA (Pictograms)
  const themePortals = [
    {
      id: 'all',
      title: 'Toàn cảnh di sản',
      titleEn: 'All Heritage',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12 stroke-current fill-none stroke-[1.4]">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      ),
      matcher: () => true,
    },
    {
      id: 'war',
      title: 'Chiến tranh & Hòa bình',
      titleEn: 'War & Peace',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12 stroke-current fill-none stroke-[1.4]">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      matcher: (a) =>
        a.museumId === 'chung-tich-chien-tranh' ||
        a.category === 'weapon' ||
        a.category === 'vehicle' ||
        a.topicBranch === 'campaign',
    },
    {
      id: 'art',
      title: 'Mỹ thuật & Điêu khắc',
      titleEn: 'Fine Arts & Sculpture',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12 stroke-current fill-none stroke-[1.4]">
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.563-2.512 5.563-5.563C22 6.5 17.5 2 12 2z" />
        </svg>
      ),
      matcher: (a) =>
        a.museumId === 'my-thuat-viet-nam' ||
        a.category === 'painting' ||
        a.category === 'sculpture' ||
        a.topicBranch === 'art_theme',
    },
    {
      id: 'history',
      title: 'Lịch sử & Cổ vật',
      titleEn: 'History & Relics',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12 stroke-current fill-none stroke-[1.4]">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
      matcher: (a) =>
        a.museumId === 'bao-tang-ho-chi-minh' ||
        a.museumId === 'phu-nu-nam-bo' ||
        a.category === 'ceramic' ||
        a.category === 'relic' ||
        a.category === 'document',
    },
  ];

  // Dynamic filter logic with combined AND logic
  const filteredArtifacts = useMemo(() => {
    return artifacts.filter((art) => {
      // 1. National Treasure toggle
      if (onlyTreasure && !art.isNationalTreasure) return false;

      // 2. Favorites toggle
      if (onlySaved && !favorites.includes(art.id)) return false;

      // 3. Museum filter (from museum card CTA)
      if (museumFilter && art.museumId !== museumFilter) return false;

      // 4. Lens: Theme
      if (selectedTheme !== 'all') {
        const themeDef = themePortals.find((t) => t.id === selectedTheme);
        if (themeDef && !themeDef.matcher(art)) return false;
      }

      // 5. Lens: Period
      if (selectedPeriod) {
        const artPeriodGroup = getPeriodGroupOfArtifact(art);
        if (artPeriodGroup !== selectedPeriod) return false;
      }

      // 6. Lens: Material
      if (selectedMaterial) {
        const artMatGroup = getMaterialGroupOfArtifact(art);
        if (artMatGroup !== selectedMaterial) return false;
      }

      // 7. Lens: Alliance Curated
      if (selectedAlliance) {
        if (selectedAlliance === 'col-kien-cuong') {
          const isKienCuong =
            art.museumId === 'chung-tich-chien-tranh' ||
            (art.museumId === 'lich-su-thanh-pho-ho-chi-minh' && (art.category === 'weapon' || art.category === 'vehicle')) ||
            art.category === 'weapon' ||
            art.category === 'vehicle';
          if (!isKienCuong) return false;
        } else if (selectedAlliance === 'col-my-thuat') {
          const isMyThuat =
            art.museumId === 'my-thuat-viet-nam' ||
            art.category === 'painting' ||
            art.category === 'sculpture';
          if (!isMyThuat) return false;
        } else if (selectedAlliance === 'col-sai-gon') {
          const isSaiGon =
            art.museumId === 'thanh-pho-ho-chi-minh' ||
            art.museumId === 'lich-su-thanh-pho-ho-chi-minh';
          if (!isSaiGon) return false;
        }
      }

      // 8. Lens: Keyword query
      if (keyword.trim()) {
        const q = keyword.trim().toLowerCase();
        const match =
          (art.name && art.name.toLowerCase().includes(q)) ||
          (art.nameEn && art.nameEn.toLowerCase().includes(q)) ||
          (art.material && art.material.toLowerCase().includes(q)) ||
          (art.period && art.period.toLowerCase().includes(q)) ||
          (art.origin && art.origin.toLowerCase().includes(q)) ||
          (art.description && art.description.toLowerCase().includes(q));
        if (!match) return false;
      }

      return true;
    });
  }, [
    artifacts,
    onlyTreasure,
    onlySaved,
    museumFilter,
    selectedTheme,
    selectedPeriod,
    selectedMaterial,
    selectedAlliance,
    keyword,
    favorites,
  ]);

  // Sort artifacts
  const sortedArtifacts = useMemo(() => {
    const list = [...filteredArtifacts];
    if (sortBy === 'name') {
      return list.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'vi'));
    }
    if (sortBy === 'oldest') {
      return list.sort((a, b) => {
        const pA = a.periodYear || a.period || '';
        const pB = b.periodYear || b.period || '';
        return pA.localeCompare(pB);
      });
    }
    return list;
  }, [filteredArtifacts, sortBy]);

  // Check if any filter is active
  const hasActiveFilter =
    selectedTheme !== 'all' ||
    selectedPeriod !== null ||
    selectedMaterial !== null ||
    selectedAlliance !== null ||
    keyword.trim() !== '' ||
    onlyTreasure ||
    onlySaved ||
    museumFilter !== '';

  const clearAllFilters = () => {
    setSelectedTheme('all');
    setSelectedPeriod(null);
    setSelectedMaterial(null);
    setSelectedAlliance(null);
    setKeyword('');
    setOnlyTreasure(false);
    setOnlySaved(false);
    setMuseumFilter('');
    setIsTilesExpanded(true);
    triggerLoading();
  };

  // Requirement 4: Helper count for each filter tile
  const getThemeCount = (themeId) => {
    if (themeId === 'all') return artifacts.length;
    const themeDef = themePortals.find((t) => t.id === themeId);
    return artifacts.filter((a) => themeDef?.matcher(a)).length;
  };

  const getPeriodCount = (periodId) => {
    return artifacts.filter((a) => getPeriodGroupOfArtifact(a) === periodId).length;
  };

  const getMaterialCount = (materialId) => {
    return artifacts.filter((a) => getMaterialGroupOfArtifact(a) === materialId).length;
  };

  const getAllianceCount = (allianceId) => {
    if (allianceId === 'col-kien-cuong') {
      return artifacts.filter(
        (a) =>
          a.museumId === 'chung-tich-chien-tranh' ||
          (a.museumId === 'lich-su-thanh-pho-ho-chi-minh' && (a.category === 'weapon' || a.category === 'vehicle')) ||
          a.category === 'weapon' ||
          a.category === 'vehicle'
      ).length;
    }
    if (allianceId === 'col-my-thuat') {
      return artifacts.filter(
        (a) =>
          a.museumId === 'my-thuat-viet-nam' ||
          a.category === 'painting' ||
          a.category === 'sculpture'
      ).length;
    }
    if (allianceId === 'col-sai-gon') {
      return artifacts.filter(
        (a) =>
          a.museumId === 'thanh-pho-ho-chi-minh' ||
          a.museumId === 'lich-su-thanh-pho-ho-chi-minh'
      ).length;
    }
    return 0;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

      {/* ========================================================================= */}
      {/* 1. FILTER TILES AREA (COLLAPSIBLE INTO SINGLE ROW OF CHIPS UPON SELECTION) */}
      {/* ========================================================================= */}
      <div className="space-y-4">

        {/* LENS: CHỦ ĐỀ (THEME - PICTOGRAMS) */}
        {activeLens === 'theme' && (
          <div>
            {isTilesExpanded ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {themePortals.map((item) => {
                  const isSelected = selectedTheme === item.id;
                  const count = getThemeCount(item.id);
                  const isDisabled = count === 0;

                  return (
                    <button
                      key={item.id}
                      disabled={isDisabled}
                      onClick={() => {
                        setSelectedTheme(isSelected && item.id !== 'all' ? 'all' : item.id);
                        setIsTilesExpanded(false); // Requirement 6: Thu hàng tile thành hàng chip sau khi chọn
                        triggerLoading();
                      }}
                      className={`p-5 rounded-2xl flex flex-col items-center justify-between text-center transition-all duration-300 min-h-[140px] ${isDisabled
                          ? 'opacity-40 cursor-not-allowed bg-stone-100 border border-[#E2DED5]'
                          : isSelected
                            ? 'bg-[#EFECE6] border-2 border-[#1C2024] shadow-sm ring-1 ring-[#1C2024]/30'
                            : 'bg-white hover:bg-[#FAF8F5] border border-[#E2DED5] hover:border-[#1C2024]/40 shadow-xs hover:shadow-sm'
                        }`}
                    >
                      <div className={`p-2 rounded-full ${isSelected ? 'text-[#1C2024]' : 'text-[#353535]'}`}>
                        {item.iconSvg}
                      </div>

                      <div className="mt-2">
                        <span className="font-serif font-medium text-xs sm:text-sm text-[#242424] block leading-tight">
                          {lang === 'VI' ? item.title : item.titleEn}
                        </span>
                        <span className="text-[10px] font-mono text-[#6F6B64] block mt-1">
                          {count} {t.artifactsCount}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Collapsed Chip Row */
              <div className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-white border border-[#E2DED5]">
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
                  <span className="text-xs font-semibold text-[#6F6B64] uppercase tracking-wider pl-2">
                    {t.lensTheme}:
                  </span>
                  {themePortals.map((item) => {
                    const isSelected = selectedTheme === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setSelectedTheme(item.id);
                          triggerLoading();
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-sans whitespace-nowrap transition-all ${isSelected
                            ? 'bg-[#1C2024] text-white font-semibold shadow-xs'
                            : 'bg-[#FAF8F5] text-[#353535] border border-[#E2DED5] hover:bg-[#EFECE6]'
                          }`}
                      >
                        {lang === 'VI' ? item.title : item.titleEn}
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setIsTilesExpanded(true)}
                  className="p-1.5 rounded-lg hover:bg-[#FAF8F5] text-[#6F6B64] text-xs flex items-center gap-1 shrink-0"
                  title="Mở rộng khung chọn"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Mở rộng</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* LENS: THỜI KỲ (PERIOD - TYPOGRAPHIC TILES) */}
        {activeLens === 'period' && (
          <div>
            {isTilesExpanded ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                {PERIOD_GROUPS.map((item) => {
                  const isSelected = selectedPeriod === item.id;
                  const count = getPeriodCount(item.id);
                  const isDisabled = count === 0;

                  return (
                    <button
                      key={item.id}
                      disabled={isDisabled}
                      onClick={() => {
                        setSelectedPeriod(isSelected ? null : item.id);
                        setIsTilesExpanded(false);
                        triggerLoading();
                      }}
                      className={`p-4 rounded-2xl flex flex-col justify-between text-left transition-all duration-300 min-h-[140px] relative overflow-hidden ${isDisabled
                          ? 'opacity-40 cursor-not-allowed bg-stone-100 border border-[#E2DED5]'
                          : isSelected
                            ? 'bg-[#EFECE6] border-2 border-[#1C2024] shadow-sm ring-1 ring-[#1C2024]/30'
                            : 'bg-white hover:bg-[#FAF8F5] border border-[#E2DED5] hover:border-[#1C2024]/40 shadow-xs'
                        }`}
                    >
                      <span className="font-mono text-xs text-[#1C2024] font-bold tracking-widest block">
                        KỶ NGUYÊN {item.code}
                      </span>

                      {/* Large Typographic Year */}
                      <div className="my-2">
                        <span className="font-serif font-bold text-lg sm:text-xl text-[#242424] block leading-tight">
                          {item.bigTypography}
                        </span>
                        <span className="text-[11px] font-sans text-[#6F6B64] line-clamp-1 mt-0.5">
                          {lang === 'VI' ? item.title : item.titleEn}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-[#6F6B64] font-mono pt-2 border-t border-[#E2DED5]">
                        <span>{count} {t.artifactsCount}</span>
                        {isSelected && <span className="text-[#1C2024] font-bold">✓ Đang chọn</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Collapsed Period Chip Row */
              <div className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-white border border-[#E2DED5]">
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
                  <span className="text-xs font-semibold text-[#6F6B64] uppercase tracking-wider pl-2">
                    {t.lensPeriod}:
                  </span>
                  <button
                    onClick={() => {
                      setSelectedPeriod(null);
                      triggerLoading();
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-sans whitespace-nowrap ${selectedPeriod === null ? 'bg-[#1C2024] text-white font-semibold' : 'bg-[#FAF8F5] text-[#353535] border border-[#E2DED5]'
                      }`}
                  >
                    Tất cả niên đại
                  </button>
                  {PERIOD_GROUPS.map((item) => {
                    const isSelected = selectedPeriod === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setSelectedPeriod(item.id);
                          triggerLoading();
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-sans whitespace-nowrap transition-all ${isSelected
                            ? 'bg-[#1C2024] text-white font-semibold shadow-xs'
                            : 'bg-[#FAF8F5] text-[#353535] border border-[#E2DED5] hover:bg-[#EFECE6]'
                          }`}
                      >
                        {item.bigTypography}
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setIsTilesExpanded(true)}
                  className="p-1.5 rounded-lg hover:bg-[#FAF8F5] text-[#6F6B64] text-xs flex items-center gap-1 shrink-0"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Mở rộng</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* LENS: CHẤT LIỆU (MATERIAL - ROUND COLOR/TEXTURE SWATCHES) */}
        {activeLens === 'material' && (
          <div>
            {isTilesExpanded ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
                {MATERIAL_GROUPS.map((item) => {
                  const isSelected = selectedMaterial === item.id;
                  const count = getMaterialCount(item.id);
                  const isDisabled = count === 0;

                  return (
                    <button
                      key={item.id}
                      disabled={isDisabled}
                      onClick={() => {
                        setSelectedMaterial(isSelected ? null : item.id);
                        setIsTilesExpanded(false);
                        triggerLoading();
                      }}
                      className={`p-4 rounded-2xl flex flex-col items-center justify-between text-center transition-all duration-300 min-h-[140px] ${isDisabled
                          ? 'opacity-40 cursor-not-allowed bg-stone-100 border border-[#E2DED5]'
                          : isSelected
                            ? 'bg-[#EFECE6] border-2 border-[#1C2024] shadow-sm ring-1 ring-[#1C2024]/30'
                            : 'bg-white hover:bg-[#FAF8F5] border border-[#E2DED5] hover:border-[#1C2024]/40 shadow-xs'
                        }`}
                    >
                      {/* Round Color / Texture Swatch */}
                      <div
                        className="w-12 h-12 rounded-full shadow-inner ring-2 ring-white/80 transition-transform group-hover:scale-110 flex items-center justify-center"
                        style={{
                          background: item.pattern,
                          boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                        }}
                      >
                        {isSelected && <span className="text-white text-xs font-bold drop-shadow">✓</span>}
                      </div>

                      <div className="mt-2">
                        <span className="font-serif font-medium text-xs sm:text-sm text-[#242424] block leading-tight">
                          {lang === 'VI' ? item.label : item.labelEn}
                        </span>
                        <span className="text-[10px] font-mono text-[#6F6B64] block mt-1">
                          {count} {t.artifactsCount}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Collapsed Material Chip Row */
              <div className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-white border border-[#E2DED5]">
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
                  <span className="text-xs font-semibold text-[#6F6B64] uppercase tracking-wider pl-2">
                    {t.lensMaterial}:
                  </span>
                  <button
                    onClick={() => {
                      setSelectedMaterial(null);
                      triggerLoading();
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-sans whitespace-nowrap ${selectedMaterial === null ? 'bg-[#1C2024] text-white font-semibold' : 'bg-[#FAF8F5] text-[#353535] border border-[#E2DED5]'
                      }`}
                  >
                    Tất cả chất liệu
                  </button>
                  {MATERIAL_GROUPS.map((item) => {
                    const isSelected = selectedMaterial === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setSelectedMaterial(item.id);
                          triggerLoading();
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans whitespace-nowrap transition-all ${isSelected
                            ? 'bg-[#1C2024] text-white font-semibold shadow-xs'
                            : 'bg-[#FAF8F5] text-[#353535] border border-[#E2DED5] hover:bg-[#EFECE6]'
                          }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: item.pattern }} />
                        <span>{lang === 'VI' ? item.label : item.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setIsTilesExpanded(true)}
                  className="p-1.5 rounded-lg hover:bg-[#FAF8F5] text-[#6F6B64] text-xs flex items-center gap-1 shrink-0"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Mở rộng</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* LENS: TUYỂN CHỌN (CURATED ALLIANCES - 3 REAL IMAGE TILES) */}
        {activeLens === 'curated' && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CURATED_ALLIANCES.map((item) => {
                const isSelected = selectedAlliance === item.id;
                const count = getAllianceCount(item.id);
                const isDisabled = count === 0;

                return (
                  <button
                    key={item.id}
                    disabled={isDisabled}
                    onClick={() => {
                      setSelectedAlliance(isSelected ? null : item.id);
                      triggerLoading();
                    }}
                    className={`aspect-[16/10] rounded-2xl overflow-hidden relative text-left group transition-all duration-300 shadow-md ${isDisabled
                        ? 'opacity-40 cursor-not-allowed'
                        : isSelected
                          ? 'ring-4 ring-[#1C2024] ring-offset-2 scale-102 shadow-xl'
                          : 'hover:scale-[1.02] hover:shadow-lg'
                      }`}
                  >
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                    <div className="absolute inset-0 p-5 flex flex-col justify-between text-white z-10">
                      <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-[#D8D5CD] uppercase font-bold">
                        <span>LIÊN MINH #{item.allianceCode}</span>
                        <span>{count} {t.artifactsCount}</span>
                      </div>

                      <div>
                        <div className="text-[10px] font-sans font-medium text-[#D8D5CD] line-clamp-1 mb-1">
                          {item.museumPartnership}
                        </div>
                        <h4 className="font-serif font-bold text-xl sm:text-2xl text-white">
                          {lang === 'VI' ? item.title : item.titleEn}
                        </h4>
                        <p className="text-[11px] font-sans font-light text-stone-200 line-clamp-1 mt-1">
                          {lang === 'VI' ? item.subtitle : item.subtitleEn}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* LENS: TỪ KHÓA (KEYWORD - AUTOFOCUS SEARCH & 6 VERIFIED TRENDING TAGS) */}
        {activeLens === 'keyword' && (
          <div className="p-6 rounded-2xl bg-white border border-[#E2DED5] shadow-xs space-y-4">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-[#6F6B64] absolute left-4 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={keyword}
                onChange={(e) => {
                  setKeyword(e.target.value);
                  triggerLoading();
                }}
                placeholder={t.searchPlaceholder}
                className="w-full pl-12 pr-10 py-3.5 rounded-xl bg-[#FAF8F5] border border-[#E2DED5] focus:border-[#1C2024] focus:bg-white text-sm font-sans tracking-wide text-[#242424] placeholder:text-[#8C8880] outline-none transition-all"
              />
              {keyword && (
                <button
                  onClick={() => setKeyword('')}
                  className="absolute right-3.5 p-1 text-[#6F6B64] hover:text-[#242424]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* 6 Verified Trending Search Tags (Requirement 14) */}
            <div className="flex items-center gap-2 flex-wrap pt-1">
              <span className="text-xs text-[#6F6B64] font-sans font-medium">
                {t.trendingSearchTitle}
              </span>
              {TRENDING_SEARCH_TAGS.map((item) => (
                <button
                  key={item.tag}
                  onClick={() => {
                    setKeyword(item.tag);
                    triggerLoading();
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-sans transition-all ${keyword.toLowerCase() === item.tag.toLowerCase()
                      ? 'bg-[#1C2024] text-white font-semibold shadow-xs'
                      : 'bg-[#FAF8F5] hover:bg-[#EFECE6] text-[#353535] border border-[#E2DED5]'
                    }`}
                >
                  #{lang === 'VI' ? item.tag : item.tagEn}
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* ========================================================================= */}
      {/* 2. STICKY RESULTS HEADER (Requirement 6: Sticky when scrolling internally) */}
      {/* ========================================================================= */}
      <div className="sticky top-0 z-30 backdrop-blur-md bg-[#FAF8F5]/95 py-3 border-y border-[#E2DED5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">

        {/* Count & Active Filter Chips */}
        <div className="flex items-center gap-2 flex-wrap text-xs font-sans">
          <span className="font-serif font-bold text-sm sm:text-base text-[#1C2024]">
            {sortedArtifacts.length} {t.artifactsCount}
          </span>

          {/* Active Chips */}
          {selectedTheme !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EFECE6] text-[#1C2024] text-[11px] font-medium border border-[#D8D5CD]">
              <span>{themePortals.find((t) => t.id === selectedTheme)?.title}</span>
              <button onClick={() => setSelectedTheme('all')}><X className="w-3 h-3" /></button>
            </span>
          )}

          {selectedPeriod && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EFECE6] text-[#1C2024] text-[11px] font-medium border border-[#D8D5CD]">
              <span>{PERIOD_GROUPS.find((p) => p.id === selectedPeriod)?.bigTypography}</span>
              <button onClick={() => setSelectedPeriod(null)}><X className="w-3 h-3" /></button>
            </span>
          )}

          {selectedMaterial && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EFECE6] text-[#1C2024] text-[11px] font-medium border border-[#D8D5CD]">
              <span>{MATERIAL_GROUPS.find((m) => m.id === selectedMaterial)?.label}</span>
              <button onClick={() => setSelectedMaterial(null)}><X className="w-3 h-3" /></button>
            </span>
          )}

          {selectedAlliance && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EFECE6] text-[#1C2024] text-[11px] font-medium border border-[#D8D5CD]">
              <span>{CURATED_ALLIANCES.find((c) => c.id === selectedAlliance)?.title}</span>
              <button onClick={() => setSelectedAlliance(null)}><X className="w-3 h-3" /></button>
            </span>
          )}

          {keyword && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-stone-200 text-stone-800 text-[11px] font-medium border border-stone-300">
              <span>"{keyword}"</span>
              <button onClick={() => setKeyword('')}><X className="w-3 h-3" /></button>
            </span>
          )}

          {museumFilter && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EFECE6] text-[#1C2024] text-[11px] font-medium border border-[#D8D5CD]">
              <span>Bảo tàng: {museumFilter}</span>
              <button onClick={() => setMuseumFilter('')}><X className="w-3 h-3" /></button>
            </span>
          )}

          {hasActiveFilter && (
            <button
              onClick={clearAllFilters}
              className="text-[#6F6B64] hover:text-[#1C2024] underline text-[11px] pl-1 font-medium"
            >
              {t.clearAllFilters}
            </button>
          )}
        </div>

        {/* Right Controls: National Treasure Toggle + Saved Toggle + Sort Dropdown */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* National Treasure Toggle (Requirement 3) */}
          <button
            onClick={() => {
              setOnlyTreasure(!onlyTreasure);
              triggerLoading();
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium tracking-wide border transition-all ${onlyTreasure
                ? 'bg-[#1C2024] border-[#1C2024] text-white shadow-xs'
                : 'bg-white border-[#E2DED5] text-[#353535] hover:bg-[#FAF8F5]'
              }`}
          >
            <Sparkles className={`w-3.5 h-3.5 ${onlyTreasure ? 'text-[#D8D5CD]' : 'text-[#6F6B64]'}`} />
            <span>{t.nationalTreasureBadge}</span>
          </button>

          {/* Saved Toggle */}
          <button
            onClick={() => {
              setOnlySaved(!onlySaved);
              triggerLoading();
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium tracking-wide border transition-all ${onlySaved
                ? 'bg-rose-50 border-rose-300 text-rose-700 ring-1 ring-rose-200 shadow-xs'
                : 'bg-white border-[#E2DED5] text-[#353535] hover:bg-[#FAF8F5]'
              }`}
          >
            <Heart className={`w-3.5 h-3.5 ${onlySaved ? 'fill-rose-500 text-rose-500' : 'text-[#6F6B64]'}`} />
            <span>{t.savedOnly} ({favorites.length})</span>
          </button>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 rounded-full bg-white border border-[#E2DED5] text-xs font-sans text-[#353535] outline-none cursor-pointer hover:border-[#1C2024]"
          >
            <option value="default">Sắp xếp: Mặc định</option>
            <option value="name">Tên (A – Z)</option>
            <option value="oldest">Niên đại cổ nhất</option>
          </select>
        </div>

      </div>

      {/* Alliance Banner if selected */}
      {selectedAlliance && (
        <div className="p-4 rounded-2xl bg-[#EFECE6] border border-[#D8D5CD] text-[#1C2024] flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#1C2024] font-bold block mb-0.5">
              CHUYÊN ĐỀ LIÊN MINH BẢO TÀNG
            </span>
            <h4 className="font-serif font-bold text-lg text-[#1C2024]">
              {CURATED_ALLIANCES.find((c) => c.id === selectedAlliance)?.title}
            </h4>
            <p className="text-xs text-[#6F6B64] mt-0.5">
              {CURATED_ALLIANCES.find((c) => c.id === selectedAlliance)?.subtitle}
            </p>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-white border border-[#D8D5CD] font-semibold shrink-0 text-[#1C2024]">
            {CURATED_ALLIANCES.find((c) => c.id === selectedAlliance)?.museumPartnership}
          </span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. ARTIFACTS GRID / SKELETON LOADERS / EMPTY STATE                         */}
      {/* ========================================================================= */}
      {isLoading ? (
        /* Skeleton Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3 animate-pulse">
              <div className="aspect-[3/4] rounded-2xl bg-stone-200/70" />
              <div className="h-4 bg-stone-200 rounded w-3/4" />
              <div className="h-3 bg-stone-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : sortedArtifacts.length === 0 ? (
        /* Empty State */
        <div className="text-center py-16 px-6 rounded-3xl bg-white border border-stone-200/80 max-w-md mx-auto space-y-4 my-8">
          <div className="text-4xl">{onlySaved ? '❤️' : '🏺'}</div>
          <h3 className="font-serif font-normal text-xl text-stone-900">
            {hasActiveFilter ? t.noMatchingArtifacts : t.emptySelectPrompt}
          </h3>
          <p className="text-xs text-stone-500 leading-relaxed">
            Hãy thử xóa bớt bộ lọc hoặc chọn từ khóa khác để khám phá kho di sản.
          </p>
          <button
            onClick={clearAllFilters}
            className="px-6 py-2.5 rounded-full bg-stone-900 text-stone-100 text-xs font-sans font-medium tracking-wide hover:bg-stone-800 transition-colors shadow-sm"
          >
            {t.viewAllArtifactsBtn}
          </button>
        </div>
      ) : (
        /* Compact Responsive Cards Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {sortedArtifacts.map((artifact, idx) => (
            <div key={artifact.id} className="w-full">
              <ArtifactCard
                artifact={artifact}
                index={idx}
                onClick={(art) => setSelectedArtifact(art)}
              />
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Sparkles,
  Heart,
  Search,
  X,
  SlidersHorizontal,
  ChevronDown,
  Layers,
  Clock,
  Palette,
  Award,
  ChevronUp,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMuseum } from '../../context/MuseumContext';
import ArtifactCard from '../ArtifactCard';
import {
  EXPLORE_MUSEUMS,
  MATERIAL_GROUPS,
  PERIOD_GROUPS,
  CURATED_ALLIANCES,
  TRENDING_SEARCH_TAGS,
  EXPLORE_I18N,
  getMaterialGroupOfArtifact,
  getPeriodGroupOfArtifact,
} from '../../data/exploreData';

export default function CollectionsContent({
  activeLens = 'theme',
  onLensChange,
  initialQuery = '',
  initialSaved = false,
  initialMuseumFilter = '',
  lang = 'VI',
}) {
  const { artifacts, favorites, setSelectedArtifact } = useMuseum();
  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;

  // Filter states
  const [selectedTheme, setSelectedTheme] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [selectedAlliance, setSelectedAlliance] = useState(null);
  const [keyword, setKeyword] = useState(initialQuery || '');
  const [onlyTreasure, setOnlyTreasure] = useState(false);
  const [onlySaved, setOnlySaved] = useState(initialSaved);
  const [museumFilter, setMuseumFilter] = useState(initialMuseumFilter || '');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'oldest' | 'name'
  const [isTilesExpanded, setIsTilesExpanded] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const searchInputRef = useRef(null);

  // Sync initial props
  useEffect(() => {
    if (initialSaved) setOnlySaved(true);
  }, [initialSaved]);

  useEffect(() => {
    if (initialMuseumFilter) setMuseumFilter(initialMuseumFilter);
  }, [initialMuseumFilter]);

  // Autofocus when switching to keyword lens
  useEffect(() => {
    if (activeLens === 'keyword') {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [activeLens]);

  // Simulate subtle skeleton loading on filter change
  const triggerLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 200);
  };

  // 1. THEMATIC PORTALS DATA (Pictograms)
  const themePortals = [
    {
      id: 'all',
      title: 'Toàn cảnh di sản',
      titleEn: 'All Heritage',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12 stroke-current fill-none stroke-[1.4]">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      ),
      matcher: () => true,
    },
    {
      id: 'war',
      title: 'Chiến tranh & Hòa bình',
      titleEn: 'War & Peace',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12 stroke-current fill-none stroke-[1.4]">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      matcher: (a) =>
        a.museumId === 'chung-tich-chien-tranh' ||
        a.category === 'weapon' ||
        a.category === 'vehicle' ||
        a.topicBranch === 'campaign',
    },
    {
      id: 'art',
      title: 'Mỹ thuật & Điêu khắc',
      titleEn: 'Fine Arts & Sculpture',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12 stroke-current fill-none stroke-[1.4]">
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.563-2.512 5.563-5.563C22 6.5 17.5 2 12 2z" />
        </svg>
      ),
      matcher: (a) =>
        a.museumId === 'my-thuat-viet-nam' ||
        a.category === 'painting' ||
        a.category === 'sculpture' ||
        a.topicBranch === 'art_theme',
    },
    {
      id: 'history',
      title: 'Lịch sử & Cổ vật',
      titleEn: 'History & Relics',
      iconSvg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12 stroke-current fill-none stroke-[1.4]">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
      matcher: (a) =>
        a.museumId === 'bao-tang-ho-chi-minh' ||
        a.museumId === 'phu-nu-nam-bo' ||
        a.category === 'ceramic' ||
        a.category === 'relic' ||
        a.category === 'document',
    },
  ];

  // Dynamic filter logic with combined AND logic
  const filteredArtifacts = useMemo(() => {
    return artifacts.filter((art) => {
      // 1. National Treasure toggle
      if (onlyTreasure && !art.isNationalTreasure) return false;

      // 2. Favorites toggle
      if (onlySaved && !favorites.includes(art.id)) return false;

      // 3. Museum filter (from museum card CTA)
      if (museumFilter && art.museumId !== museumFilter) return false;

      // 4. Lens: Theme
      if (selectedTheme !== 'all') {
        const themeDef = themePortals.find((t) => t.id === selectedTheme);
        if (themeDef && !themeDef.matcher(art)) return false;
      }

      // 5. Lens: Period
      if (selectedPeriod) {
        const artPeriodGroup = getPeriodGroupOfArtifact(art);
        if (artPeriodGroup !== selectedPeriod) return false;
      }

      // 6. Lens: Material
      if (selectedMaterial) {
        const artMatGroup = getMaterialGroupOfArtifact(art);
        if (artMatGroup !== selectedMaterial) return false;
      }

      // 7. Lens: Alliance Curated
      if (selectedAlliance) {
        if (selectedAlliance === 'col-kien-cuong') {
          const isKienCuong =
            art.museumId === 'chung-tich-chien-tranh' ||
            (art.museumId === 'lich-su-thanh-pho-ho-chi-minh' && (art.category === 'weapon' || art.category === 'vehicle')) ||
            art.category === 'weapon' ||
            art.category === 'vehicle';
          if (!isKienCuong) return false;
        } else if (selectedAlliance === 'col-my-thuat') {
          const isMyThuat =
            art.museumId === 'my-thuat-viet-nam' ||
            art.category === 'painting' ||
            art.category === 'sculpture';
          if (!isMyThuat) return false;
        } else if (selectedAlliance === 'col-sai-gon') {
          const isSaiGon =
            art.museumId === 'thanh-pho-ho-chi-minh' ||
            art.museumId === 'lich-su-thanh-pho-ho-chi-minh';
          if (!isSaiGon) return false;
        }
      }

      // 8. Lens: Keyword query
      if (keyword.trim()) {
        const q = keyword.trim().toLowerCase();
        const match =
          (art.name && art.name.toLowerCase().includes(q)) ||
          (art.nameEn && art.nameEn.toLowerCase().includes(q)) ||
          (art.material && art.material.toLowerCase().includes(q)) ||
          (art.period && art.period.toLowerCase().includes(q)) ||
          (art.origin && art.origin.toLowerCase().includes(q)) ||
          (art.description && art.description.toLowerCase().includes(q));
        if (!match) return false;
      }

      return true;
    });
  }, [
    artifacts,
    onlyTreasure,
    onlySaved,
    museumFilter,
    selectedTheme,
    selectedPeriod,
    selectedMaterial,
    selectedAlliance,
    keyword,
    favorites,
  ]);

  // Sort artifacts
  const sortedArtifacts = useMemo(() => {
    const list = [...filteredArtifacts];
    if (sortBy === 'name') {
      return list.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'vi'));
    }
    if (sortBy === 'oldest') {
      return list.sort((a, b) => {
        const pA = a.periodYear || a.period || '';
        const pB = b.periodYear || b.period || '';
        return pA.localeCompare(pB);
      });
    }
    return list;
  }, [filteredArtifacts, sortBy]);

  // Check if any filter is active
  const hasActiveFilter =
    selectedTheme !== 'all' ||
    selectedPeriod !== null ||
    selectedMaterial !== null ||
    selectedAlliance !== null ||
    keyword.trim() !== '' ||
    onlyTreasure ||
    onlySaved ||
    museumFilter !== '';

  const clearAllFilters = () => {
    setSelectedTheme('all');
    setSelectedPeriod(null);
    setSelectedMaterial(null);
    setSelectedAlliance(null);
    setKeyword('');
    setOnlyTreasure(false);
    setOnlySaved(false);
    setMuseumFilter('');
    setIsTilesExpanded(true);
    triggerLoading();
  };

  // Requirement 4: Helper count for each filter tile
  const getThemeCount = (themeId) => {
    if (themeId === 'all') return artifacts.length;
    const themeDef = themePortals.find((t) => t.id === themeId);
    return artifacts.filter((a) => themeDef?.matcher(a)).length;
  };

  const getPeriodCount = (periodId) => {
    return artifacts.filter((a) => getPeriodGroupOfArtifact(a) === periodId).length;
  };

  const getMaterialCount = (materialId) => {
    return artifacts.filter((a) => getMaterialGroupOfArtifact(a) === materialId).length;
  };

  const getAllianceCount = (allianceId) => {
    if (allianceId === 'col-kien-cuong') {
      return artifacts.filter(
        (a) =>
          a.museumId === 'chung-tich-chien-tranh' ||
          (a.museumId === 'lich-su-thanh-pho-ho-chi-minh' && (a.category === 'weapon' || a.category === 'vehicle')) ||
          a.category === 'weapon' ||
          a.category === 'vehicle'
      ).length;
    }
    if (allianceId === 'col-my-thuat') {
      return artifacts.filter(
        (a) =>
          a.museumId === 'my-thuat-viet-nam' ||
          a.category === 'painting' ||
          a.category === 'sculpture'
      ).length;
    }
    if (allianceId === 'col-sai-gon') {
      return artifacts.filter(
        (a) =>
          a.museumId === 'thanh-pho-ho-chi-minh' ||
          a.museumId === 'lich-su-thanh-pho-ho-chi-minh'
      ).length;
    }
    return 0;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

      {/* ========================================================================= */}
      {/* 1. FILTER TILES AREA (COLLAPSIBLE INTO SINGLE ROW OF CHIPS UPON SELECTION) */}
      {/* ========================================================================= */}
      <div className="space-y-4">

        {/* LENS: CHỦ ĐỀ (THEME - PICTOGRAMS) */}
        {activeLens === 'theme' && (
          <div>
            {isTilesExpanded ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {themePortals.map((item) => {
                  const isSelected = selectedTheme === item.id;
                  const count = getThemeCount(item.id);
                  const isDisabled = count === 0;

                  return (
                    <button
                      key={item.id}
                      disabled={isDisabled}
                      onClick={() => {
                        setSelectedTheme(isSelected && item.id !== 'all' ? 'all' : item.id);
                        setIsTilesExpanded(false); // Requirement 6: Thu hàng tile thành hàng chip sau khi chọn
                        triggerLoading();
                      }}
                      className={`p-5 rounded-2xl flex flex-col items-center justify-between text-center transition-all duration-300 min-h-[140px] ${isDisabled
                          ? 'opacity-40 cursor-not-allowed bg-stone-100 border border-[#E2DED5]'
                          : isSelected
                            ? 'bg-[#EBF3F8] border-2 border-[#034A7F] shadow-sm ring-1 ring-[#034A7F]/30'
                            : 'bg-white hover:bg-[#FAF8F5] border border-[#E2DED5] hover:border-[#034A7F]/40 shadow-xs hover:shadow-sm'
                        }`}
                    >
                      <div className={`p-2 rounded-full ${isSelected ? 'text-[#034A7F]' : 'text-[#353535]'}`}>
                        {item.iconSvg}
                      </div>

                      <div className="mt-2">
                        <span className="font-serif font-medium text-xs sm:text-sm text-[#242424] block leading-tight">
                          {lang === 'VI' ? item.title : item.titleEn}
                        </span>
                        <span className="text-[10px] font-mono text-[#6F6B64] block mt-1">
                          {count} {t.artifactsCount}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Collapsed Chip Row */
              <div className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-white border border-[#E2DED5]">
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
                  <span className="text-xs font-semibold text-[#6F6B64] uppercase tracking-wider pl-2">
                    {t.lensTheme}:
                  </span>
                  {themePortals.map((item) => {
                    const isSelected = selectedTheme === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setSelectedTheme(item.id);
                          triggerLoading();
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-sans whitespace-nowrap transition-all ${isSelected
                            ? 'bg-[#034A7F] text-white font-semibold shadow-xs'
                            : 'bg-[#FAF8F5] text-[#353535] border border-[#E2DED5] hover:bg-[#EBF3F8]'
                          }`}
                      >
                        {lang === 'VI' ? item.title : item.titleEn}
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setIsTilesExpanded(true)}
                  className="p-1.5 rounded-lg hover:bg-[#FAF8F5] text-[#6F6B64] text-xs flex items-center gap-1 shrink-0"
                  title="Mở rộng khung chọn"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Mở rộng</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* LENS: THỜI KỲ (PERIOD - TYPOGRAPHIC TILES) */}
        {activeLens === 'period' && (
          <div>
            {isTilesExpanded ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                {PERIOD_GROUPS.map((item) => {
                  const isSelected = selectedPeriod === item.id;
                  const count = getPeriodCount(item.id);
                  const isDisabled = count === 0;

                  return (
                    <button
                      key={item.id}
                      disabled={isDisabled}
                      onClick={() => {
                        setSelectedPeriod(isSelected ? null : item.id);
                        setIsTilesExpanded(false);
                        triggerLoading();
                      }}
                      className={`p-4 rounded-2xl flex flex-col justify-between text-left transition-all duration-300 min-h-[140px] relative overflow-hidden ${isDisabled
                          ? 'opacity-40 cursor-not-allowed bg-stone-100 border border-[#E2DED5]'
                          : isSelected
                            ? 'bg-[#EBF3F8] border-2 border-[#034A7F] shadow-sm ring-1 ring-[#034A7F]/30'
                            : 'bg-white hover:bg-[#FAF8F5] border border-[#E2DED5] hover:border-[#034A7F]/40 shadow-xs'
                        }`}
                    >
                      <span className="font-mono text-xs text-[#034A7F] font-bold tracking-widest block">
                        KỶ NGUYÊN {item.code}
                      </span>

                      {/* Large Typographic Year */}
                      <div className="my-2">
                        <span className="font-serif font-bold text-lg sm:text-xl text-[#242424] block leading-tight">
                          {item.bigTypography}
                        </span>
                        <span className="text-[11px] font-sans text-[#6F6B64] line-clamp-1 mt-0.5">
                          {lang === 'VI' ? item.title : item.titleEn}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-[#6F6B64] font-mono pt-2 border-t border-[#E2DED5]">
                        <span>{count} {t.artifactsCount}</span>
                        {isSelected && <span className="text-[#034A7F] font-bold">✓ Đang chọn</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Collapsed Period Chip Row */
              <div className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-white border border-[#E2DED5]">
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
                  <span className="text-xs font-semibold text-[#6F6B64] uppercase tracking-wider pl-2">
                    {t.lensPeriod}:
                  </span>
                  <button
                    onClick={() => {
                      setSelectedPeriod(null);
                      triggerLoading();
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-sans whitespace-nowrap ${selectedPeriod === null ? 'bg-[#034A7F] text-white font-semibold' : 'bg-[#FAF8F5] text-[#353535] border border-[#E2DED5]'
                      }`}
                  >
                    Tất cả niên đại
                  </button>
                  {PERIOD_GROUPS.map((item) => {
                    const isSelected = selectedPeriod === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setSelectedPeriod(item.id);
                          triggerLoading();
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-sans whitespace-nowrap transition-all ${isSelected
                            ? 'bg-[#034A7F] text-white font-semibold shadow-xs'
                            : 'bg-[#FAF8F5] text-[#353535] border border-[#E2DED5] hover:bg-[#EBF3F8]'
                          }`}
                      >
                        {item.bigTypography}
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setIsTilesExpanded(true)}
                  className="p-1.5 rounded-lg hover:bg-[#FAF8F5] text-[#6F6B64] text-xs flex items-center gap-1 shrink-0"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Mở rộng</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* LENS: CHẤT LIỆU (MATERIAL - ROUND COLOR/TEXTURE SWATCHES) */}
        {activeLens === 'material' && (
          <div>
            {isTilesExpanded ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
                {MATERIAL_GROUPS.map((item) => {
                  const isSelected = selectedMaterial === item.id;
                  const count = getMaterialCount(item.id);
                  const isDisabled = count === 0;

                  return (
                    <button
                      key={item.id}
                      disabled={isDisabled}
                      onClick={() => {
                        setSelectedMaterial(isSelected ? null : item.id);
                        setIsTilesExpanded(false);
                        triggerLoading();
                      }}
                      className={`p-4 rounded-2xl flex flex-col items-center justify-between text-center transition-all duration-300 min-h-[140px] ${isDisabled
                          ? 'opacity-40 cursor-not-allowed bg-stone-100 border border-[#E2DED5]'
                          : isSelected
                            ? 'bg-[#EBF3F8] border-2 border-[#034A7F] shadow-sm ring-1 ring-[#034A7F]/30'
                            : 'bg-white hover:bg-[#FAF8F5] border border-[#E2DED5] hover:border-[#034A7F]/40 shadow-xs'
                        }`}
                    >
                      {/* Round Color / Texture Swatch */}
                      <div
                        className="w-12 h-12 rounded-full shadow-inner ring-2 ring-white/80 transition-transform group-hover:scale-110 flex items-center justify-center"
                        style={{
                          background: item.pattern,
                          boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                        }}
                      >
                        {isSelected && <span className="text-white text-xs font-bold drop-shadow">✓</span>}
                      </div>

                      <div className="mt-2">
                        <span className="font-serif font-medium text-xs sm:text-sm text-[#242424] block leading-tight">
                          {lang === 'VI' ? item.label : item.labelEn}
                        </span>
                        <span className="text-[10px] font-mono text-[#6F6B64] block mt-1">
                          {count} {t.artifactsCount}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Collapsed Material Chip Row */
              <div className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-white border border-[#E2DED5]">
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
                  <span className="text-xs font-semibold text-[#6F6B64] uppercase tracking-wider pl-2">
                    {t.lensMaterial}:
                  </span>
                  <button
                    onClick={() => {
                      setSelectedMaterial(null);
                      triggerLoading();
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-sans whitespace-nowrap ${selectedMaterial === null ? 'bg-[#034A7F] text-white font-semibold' : 'bg-[#FAF8F5] text-[#353535] border border-[#E2DED5]'
                      }`}
                  >
                    Tất cả chất liệu
                  </button>
                  {MATERIAL_GROUPS.map((item) => {
                    const isSelected = selectedMaterial === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setSelectedMaterial(item.id);
                          triggerLoading();
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans whitespace-nowrap transition-all ${isSelected
                            ? 'bg-[#034A7F] text-white font-semibold shadow-xs'
                            : 'bg-[#FAF8F5] text-[#353535] border border-[#E2DED5] hover:bg-[#EBF3F8]'
                          }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: item.pattern }} />
                        <span>{lang === 'VI' ? item.label : item.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setIsTilesExpanded(true)}
                  className="p-1.5 rounded-lg hover:bg-[#FAF8F5] text-[#6F6B64] text-xs flex items-center gap-1 shrink-0"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Mở rộng</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* LENS: TUYỂN CHỌN (CURATED ALLIANCES - 3 REAL IMAGE TILES) */}
        {activeLens === 'curated' && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CURATED_ALLIANCES.map((item) => {
                const isSelected = selectedAlliance === item.id;
                const count = getAllianceCount(item.id);
                const isDisabled = count === 0;

                return (
                  <button
                    key={item.id}
                    disabled={isDisabled}
                    onClick={() => {
                      setSelectedAlliance(isSelected ? null : item.id);
                      triggerLoading();
                    }}
                    className={`aspect-[16/10] rounded-2xl overflow-hidden relative text-left group transition-all duration-300 shadow-md ${isDisabled
                        ? 'opacity-40 cursor-not-allowed'
                        : isSelected
                          ? 'ring-4 ring-[#034A7F] ring-offset-2 scale-102 shadow-xl'
                          : 'hover:scale-[1.02] hover:shadow-lg'
                      }`}
                  >
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#021f38] via-[#022846]/60 to-transparent" />

                    <div className="absolute inset-0 p-5 flex flex-col justify-between text-white z-10">
                      <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-[#AED2E8] uppercase font-bold">
                        <span>LIÊN MINH #{item.allianceCode}</span>
                        <span>{count} {t.artifactsCount}</span>
                      </div>

                      <div>
                        <div className="text-[10px] font-sans font-medium text-[#AED2E8] line-clamp-1 mb-1">
                          {item.museumPartnership}
                        </div>
                        <h4 className="font-serif font-bold text-xl sm:text-2xl text-white">
                          {lang === 'VI' ? item.title : item.titleEn}
                        </h4>
                        <p className="text-[11px] font-sans font-light text-stone-200 line-clamp-1 mt-1">
                          {lang === 'VI' ? item.subtitle : item.subtitleEn}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* LENS: TỪ KHÓA (KEYWORD - AUTOFOCUS SEARCH & 6 VERIFIED TRENDING TAGS) */}
        {activeLens === 'keyword' && (
          <div className="p-6 rounded-2xl bg-white border border-[#E2DED5] shadow-xs space-y-4">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-[#6F6B64] absolute left-4 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={keyword}
                onChange={(e) => {
                  setKeyword(e.target.value);
                  triggerLoading();
                }}
                placeholder={t.searchPlaceholder}
                className="w-full pl-12 pr-10 py-3.5 rounded-xl bg-[#FAF8F5] border border-[#E2DED5] focus:border-[#034A7F] focus:bg-white text-sm font-sans tracking-wide text-[#242424] placeholder:text-[#8C8880] outline-none transition-all"
              />
              {keyword && (
                <button
                  onClick={() => setKeyword('')}
                  className="absolute right-3.5 p-1 text-[#6F6B64] hover:text-[#242424]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* 6 Verified Trending Search Tags (Requirement 14) */}
            <div className="flex items-center gap-2 flex-wrap pt-1">
              <span className="text-xs text-[#6F6B64] font-sans font-medium">
                {t.trendingSearchTitle}
              </span>
              {TRENDING_SEARCH_TAGS.map((item) => (
                <button
                  key={item.tag}
                  onClick={() => {
                    setKeyword(item.tag);
                    triggerLoading();
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-sans transition-all ${keyword.toLowerCase() === item.tag.toLowerCase()
                      ? 'bg-[#034A7F] text-white font-semibold shadow-xs'
                      : 'bg-[#FAF8F5] hover:bg-[#EBF3F8] text-[#353535] border border-[#E2DED5]'
                    }`}
                >
                  #{lang === 'VI' ? item.tag : item.tagEn}
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* ========================================================================= */}
      {/* 2. STICKY RESULTS HEADER (Requirement 6: Sticky when scrolling internally) */}
      {/* ========================================================================= */}
      <div className="sticky top-0 z-30 backdrop-blur-md bg-[#FAF8F5]/95 py-3 border-y border-[#E2DED5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">

        {/* Count & Active Filter Chips */}
        <div className="flex items-center gap-2 flex-wrap text-xs font-sans">
          <span className="font-serif font-bold text-sm sm:text-base text-[#034A7F]">
            {sortedArtifacts.length} {t.artifactsCount}
          </span>

          {/* Filter Groups: By Museum and By Topic */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* By Museum Selector */}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-sans font-medium text-[#6F6B64] uppercase tracking-wider">
                Bảo tàng:
              </span>
              <select
                value={museumFilter}
                onChange={(e) => {
                  setMuseumFilter(e.target.value);
                  triggerLoading();
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-sans font-medium outline-none cursor-pointer transition-all border ${museumFilter
                    ? 'bg-[#034A7F] text-white border-[#034A7F] font-semibold shadow-xs'
                    : 'bg-white border-[#E2DED5] text-[#353535] hover:border-[#034A7F]'
                  }`}
              >
                <option value="" className="bg-white text-[#353535]">Tất cả bảo tàng</option>
                {EXPLORE_MUSEUMS.map((m) => (
                  <option key={m.id} value={m.id} className="bg-white text-[#353535]">
                    {lang === 'VI' ? m.name : m.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {/* By Topic Selector (War, Fine Arts, History) */}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-sans font-medium text-[#6F6B64] uppercase tracking-wider">
                Chủ đề:
              </span>
              <select
                value={selectedTheme}
                onChange={(e) => {
                  setSelectedTheme(e.target.value);
                  triggerLoading();
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-sans font-medium outline-none cursor-pointer transition-all border ${selectedTheme !== 'all'
                    ? 'bg-[#034A7F] text-white border-[#034A7F] font-semibold shadow-xs'
                    : 'bg-white border-[#E2DED5] text-[#353535] hover:border-[#034A7F]'
                  }`}
              >
                <option value="all" className="bg-white text-[#353535]">Tất cả chủ đề</option>
                <option value="war" className="bg-white text-[#353535]">Chiến tranh (War)</option>
                <option value="art" className="bg-white text-[#353535]">Mỹ thuật (Fine Arts)</option>
                <option value="history" className="bg-white text-[#353535]">Lịch sử (History)</option>
              </select>
            </div>
          </div>

          {/* Active Chips (High Visibility Solid Fill) */}
          {selectedTheme !== 'all' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#034A7F] text-white text-[11px] font-semibold shadow-xs">
              <span>Chủ đề: {themePortals.find((t) => t.id === selectedTheme)?.title}</span>
              <button onClick={() => setSelectedTheme('all')} className="hover:opacity-80"><X className="w-3.5 h-3.5" /></button>
            </span>
          )}

          {selectedPeriod && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#034A7F] text-white text-[11px] font-semibold shadow-xs">
              <span>{PERIOD_GROUPS.find((p) => p.id === selectedPeriod)?.bigTypography}</span>
              <button onClick={() => setSelectedPeriod(null)} className="hover:opacity-80"><X className="w-3.5 h-3.5" /></button>
            </span>
          )}

          {selectedMaterial && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#034A7F] text-white text-[11px] font-semibold shadow-xs">
              <span>{MATERIAL_GROUPS.find((m) => m.id === selectedMaterial)?.label}</span>
              <button onClick={() => setSelectedMaterial(null)} className="hover:opacity-80"><X className="w-3.5 h-3.5" /></button>
            </span>
          )}

          {selectedAlliance && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#034A7F] text-white text-[11px] font-semibold shadow-xs">
              <span>{CURATED_ALLIANCES.find((c) => c.id === selectedAlliance)?.title}</span>
              <button onClick={() => setSelectedAlliance(null)} className="hover:opacity-80"><X className="w-3.5 h-3.5" /></button>
            </span>
          )}

          {keyword && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-900 text-stone-100 text-[11px] font-semibold shadow-xs">
              <span>"{keyword}"</span>
              <button onClick={() => setKeyword('')} className="hover:opacity-80"><X className="w-3.5 h-3.5" /></button>
            </span>
          )}

          {museumFilter && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#034A7F] text-white text-[11px] font-semibold shadow-xs">
              <span>Bảo tàng: {EXPLORE_MUSEUMS.find(m => m.id === museumFilter)?.name || museumFilter}</span>
              <button onClick={() => setMuseumFilter('')} className="hover:opacity-80"><X className="w-3.5 h-3.5" /></button>
            </span>
          )}

          {hasActiveFilter && (
            <button
              onClick={clearAllFilters}
              className="text-[#034A7F] hover:underline text-xs pl-1 font-semibold"
            >
              {t.clearAllFilters}
            </button>
          )}
        </div>

        {/* Right Controls: National Treasure Toggle + Saved Toggle + Sort Dropdown */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* National Treasure Toggle (Requirement 3) */}
          <button
            onClick={() => {
              setOnlyTreasure(!onlyTreasure);
              triggerLoading();
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium tracking-wide border transition-all ${onlyTreasure
                ? 'bg-[#034A7F] border-[#034A7F] text-white shadow-xs'
                : 'bg-white border-[#E2DED5] text-[#353535] hover:bg-[#FAF8F5]'
              }`}
          >
            <Sparkles className={`w-3.5 h-3.5 ${onlyTreasure ? 'text-[#AED2E8]' : 'text-[#6F6B64]'}`} />
            <span>{t.nationalTreasureBadge}</span>
          </button>

          {/* Saved Toggle */}
          <button
            onClick={() => {
              setOnlySaved(!onlySaved);
              triggerLoading();
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium tracking-wide border transition-all ${onlySaved
                ? 'bg-rose-50 border-rose-300 text-rose-700 ring-1 ring-rose-200 shadow-xs'
                : 'bg-white border-[#E2DED5] text-[#353535] hover:bg-[#FAF8F5]'
              }`}
          >
            <Heart className={`w-3.5 h-3.5 ${onlySaved ? 'fill-rose-500 text-rose-500' : 'text-[#6F6B64]'}`} />
            <span>{t.savedOnly} ({favorites.length})</span>
          </button>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 rounded-full bg-white border border-[#E2DED5] text-xs font-sans text-[#353535] outline-none cursor-pointer hover:border-[#034A7F]"
          >
            <option value="default">Sắp xếp: Mặc định</option>
            <option value="name">Tên (A – Z)</option>
            <option value="oldest">Niên đại cổ nhất</option>
          </select>
        </div>

      </div>

      {/* Alliance Banner if selected */}
      {selectedAlliance && (
        <div className="p-4 rounded-2xl bg-[#EBF3F8] border border-[#AED2E8] text-[#034A7F] flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#034A7F] font-bold block mb-0.5">
              CHUYÊN ĐỀ LIÊN MINH BẢO TÀNG
            </span>
            <h4 className="font-serif font-bold text-lg text-[#034A7F]">
              {CURATED_ALLIANCES.find((c) => c.id === selectedAlliance)?.title}
            </h4>
            <p className="text-xs text-[#6F6B64] mt-0.5">
              {CURATED_ALLIANCES.find((c) => c.id === selectedAlliance)?.subtitle}
            </p>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-white border border-[#AED2E8] font-semibold shrink-0 text-[#034A7F]">
            {CURATED_ALLIANCES.find((c) => c.id === selectedAlliance)?.museumPartnership}
          </span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. ARTIFACTS GRID / SKELETON LOADERS / EMPTY STATE                         */}
      {/* ========================================================================= */}
      {isLoading ? (
        /* Skeleton Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3 animate-pulse">
              <div className="aspect-[3/4] rounded-2xl bg-stone-200/70" />
              <div className="h-4 bg-stone-200 rounded w-3/4" />
              <div className="h-3 bg-stone-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : sortedArtifacts.length === 0 ? (
        /* Empty State */
        <div className="text-center py-16 px-6 rounded-3xl bg-white border border-stone-200/80 max-w-md mx-auto space-y-4 my-8">
          <div className="text-4xl">{onlySaved ? '❤️' : '🏺'}</div>
          <h3 className="font-serif font-normal text-xl text-stone-900">
            {hasActiveFilter ? t.noMatchingArtifacts : t.emptySelectPrompt}
          </h3>
          <p className="text-xs text-stone-500 leading-relaxed">
            Hãy thử xóa bớt bộ lọc hoặc chọn từ khóa khác để khám phá kho di sản.
          </p>
          <button
            onClick={clearAllFilters}
            className="px-6 py-2.5 rounded-full bg-stone-900 text-stone-100 text-xs font-sans font-medium tracking-wide hover:bg-stone-800 transition-colors shadow-sm"
          >
            {t.viewAllArtifactsBtn}
          </button>
        </div>
      ) : (
        /* Compact Responsive Cards Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {sortedArtifacts.map((artifact, idx) => (
            <div key={artifact.id} className="w-full">
              <ArtifactCard
                artifact={artifact}
                index={idx}
                onClick={(art) => setSelectedArtifact(art)}
              />
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
