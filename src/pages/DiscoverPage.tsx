import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckSquare,
  GitCompareArrows,
  Layers,
  ListPlus,
  MapPin,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { InfluencerCollection, PageHeader } from '../components/SharedUI';
import {
  CATEGORIES,
  CLS_RULE,
  CreatorClass,
  fmtNum,
  GEO_MAP,
  INFLUENCERS,
  PLATFORM_LIST,
  PlatformCode,
  REPORT_INFLUENCERS,
} from '../data/trygcData';
import { useApp } from '../context/AppContext';

const QUICK_CHIPS = ['Riyadh', 'tiktok 50k', 'Kuwait', 'snapchat', 'Dammam'];

export const DiscoverPage: React.FC = () => {
  const {
    filters,
    setFilters,
    resetFilters,
    selectedIds,
    selectMany,
    clearSelection,
    setCompareIds,
    navigate,
    openModal,
    toast,
  } = useApp();

  const [sortBy, setSortBy] = useState<'best' | 'followers' | 'er' | 'views'>('best');
  const [showAllFilters, setShowAllFilters] = useState(false);

  const countries = Object.keys(GEO_MAP);
  const availableCities = useMemo(() => {
    if (!filters.countries.length) {
      return Array.from(new Set(Object.values(GEO_MAP).flat()));
    }
    return Array.from(new Set(filters.countries.flatMap((c) => GEO_MAP[c] || [])));
  }, [filters.countries]);

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    const out = INFLUENCERS.filter((x) => {
      if (filters.status === 'active' && !x.active) return false;
      if (filters.status === 'inactive' && x.active) return false;
      if (filters.classes.length && !filters.classes.includes(x.cls)) return false;
      if (filters.countries.length && !filters.countries.includes(x.country)) return false;
      if (filters.cities.length && !filters.cities.includes(x.city)) return false;
      if (filters.plats.length && !filters.plats.some((p) => x.plats.some((xp) => xp[0] === p))) {
        return false;
      }
      if (filters.cats.length && !filters.cats.some((c) => x.cats.includes(c))) return false;
      if (filters.gender !== 'all' && x.gender.toLowerCase() !== filters.gender.toLowerCase()) {
        return false;
      }
      const fmin = Number(filters.fmin);
      const fmax = Number(filters.fmax);
      if (filters.fmin && !isNaN(fmin) && x.followers < fmin) return false;
      if (filters.fmax && !isNaN(fmax) && x.followers > fmax) return false;
      if (filters.ermin > 0 && x.er < filters.ermin) return false;

      if (tokens.length) {
        const hay = `${x.name} ${x.handle} ${x.city} ${x.country} ${x.cats.join(' ')} ${x.plats
          .map((p) =>
            p[0] === 'ig'
              ? 'instagram ig'
              : p[0] === 'tt'
                ? 'tiktok tt'
                : p[0] === 'sc'
                  ? 'snapchat sc'
                  : p[0]
          )
          .join(' ')}`.toLowerCase();

        for (const tok of tokens) {
          const m = tok.match(/^(\d+(?:\.\d+)?)([km])$/);
          if (m) {
            const thresh = parseFloat(m[1]) * (m[2] === 'm' ? 1e6 : 1e3);
            if (x.followers < thresh) return false;
          } else if (!hay.includes(tok)) {
            return false;
          }
        }
      }
      return true;
    });

    const sorted = [...out];
    if (sortBy === 'followers') {
      sorted.sort((a, b) => b.followers - a.followers);
    } else if (sortBy === 'er') {
      sorted.sort((a, b) => b.er - a.er || b.followers - a.followers);
    } else if (sortBy === 'views') {
      sorted.sort((a, b) => b.avgv - a.avgv || b.followers - a.followers);
    } else {
      sorted.sort((a, b) => b.avgv - a.avgv || b.followers - a.followers);
    }
    return sorted;
  }, [filters, sortBy]);

  const classCounts = useMemo(
    () => ({
      A: INFLUENCERS.filter((x) => x.cls === 'A').length,
      B: INFLUENCERS.filter((x) => x.cls === 'B').length,
      C: INFLUENCERS.filter((x) => x.cls === 'C').length,
    }),
    []
  );

  const toggleClass = (cls: CreatorClass) => {
    setFilters((f) => ({
      ...f,
      classes: f.classes.includes(cls) ? f.classes.filter((c) => c !== cls) : [...f.classes, cls],
    }));
  };

  const togglePlatform = (code: PlatformCode) => {
    setFilters((f) => ({
      ...f,
      plats: f.plats.includes(code) ? f.plats.filter((p) => p !== code) : [...f.plats, code],
    }));
  };

  const activeChips: { label: string; clear: () => void }[] = [];
  if (filters.q.trim()) {
    activeChips.push({
      label: `Search: "${filters.q.trim()}"`,
      clear: () => setFilters((f) => ({ ...f, q: '' })),
    });
  }
  filters.classes.forEach((c) =>
    activeChips.push({
      label: `Class ${c}`,
      clear: () => setFilters((f) => ({ ...f, classes: f.classes.filter((x) => x !== c) })),
    })
  );
  filters.countries.forEach((c) =>
    activeChips.push({
      label: c,
      clear: () => setFilters((f) => ({ ...f, countries: f.countries.filter((x) => x !== c) })),
    })
  );
  filters.cities.forEach((c) =>
    activeChips.push({
      label: c,
      clear: () => setFilters((f) => ({ ...f, cities: f.cities.filter((x) => x !== c) })),
    })
  );
  filters.plats.forEach((p) =>
    activeChips.push({
      label: PLATFORM_LIST.find((x) => x[0] === p)?.[1] || p,
      clear: () => setFilters((f) => ({ ...f, plats: f.plats.filter((x) => x !== p) })),
    })
  );
  if (filters.fmin || filters.fmax) {
    activeChips.push({
      label: `Followers ${filters.fmin || '0'} – ${filters.fmax || 'Any'}`,
      clear: () => setFilters((f) => ({ ...f, fmin: '', fmax: '' })),
    });
  }
  if (filters.ermin > 0) {
    activeChips.push({
      label: `Eng. ≥ ${filters.ermin}%`,
      clear: () => setFilters((f) => ({ ...f, ermin: 0 })),
    });
  }
  if (filters.gender !== 'all') {
    activeChips.push({
      label: `Gender: ${filters.gender}`,
      clear: () => setFilters((f) => ({ ...f, gender: 'all' })),
    });
  }
  filters.cats.forEach((cat) =>
    activeChips.push({
      label: cat,
      clear: () => setFilters((f) => ({ ...f, cats: f.cats.filter((x) => x !== cat) })),
    })
  );

  return (
    <AppShell>
      <PageHeader
        title="Discover influencers"
        subtitle={`${INFLUENCERS.length} verified GCC creators · ${REPORT_INFLUENCERS.length} from your Social Pizzeria campaign + ${INFLUENCERS.length - REPORT_INFLUENCERS.length} new on TryGC.`}
        actions={
          <>
            <button
              type="button"
              onClick={() => openModal({ type: 'savedSearches' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#1D1630] transition-colors cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#52358C]" />
              Saved searches
            </button>
            <button
              type="button"
              onClick={() => navigate('/localize')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#1D1630] transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#E8630C]" />
              Map &amp; radius
            </button>
            <button
              type="button"
              onClick={() => navigate('/shortlist')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <ListPlus className="w-3.5 h-3.5" />
              Shortlist
            </button>
          </>
        }
      />

      {/* Search & Structured Filter Bar */}
      <section className="bg-white border border-[#E6E1F0] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] mb-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#655E7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={filters.q}
              onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
              placeholder='Search by name, @handle, city, platform, or "tiktok 50k"...'
              className="w-full h-11 pl-10 pr-9 rounded-xl border border-[#E6E1F0] bg-[#FAF9FC] focus:bg-white text-sm text-[#1D1630] placeholder:text-[#8E86A3] focus:outline-none focus:border-[#52358C]"
            />
            {filters.q && (
              <button
                type="button"
                onClick={() => setFilters((f) => ({ ...f, q: '' }))}
                aria-label="Clear search"
                className="w-7 h-7 rounded-lg hover:bg-[#F3EEFB] text-[#655E7A] grid place-items-center absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Class A/B/C */}
            <div className="inline-flex items-center p-1 rounded-xl bg-[#F5F3FA] border border-[#E6E1F0]" title={CLS_RULE}>
              {(['A', 'B', 'C'] as CreatorClass[]).map((c) => {
                const active = filters.classes.includes(c);
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleClass(c)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#52358C] text-white'
                        : 'text-[#655E7A] hover:text-[#1D1630]'
                    }`}
                  >
                    Class {c}
                  </button>
                );
              })}
            </div>

            {/* Country */}
            <select
              aria-label="Filter by country"
              value={filters.countries[0] || ''}
              onChange={(e) =>
                setFilters((f) => ({
                  ...f,
                  countries: e.target.value ? [e.target.value] : [],
                  cities: [],
                }))
              }
              className="h-10 px-3 rounded-xl border border-[#E6E1F0] bg-white text-xs font-semibold text-[#1D1630] focus:outline-none focus:border-[#52358C]"
            >
              <option value="">All countries</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* City */}
            <select
              aria-label="Filter by city"
              value={filters.cities[0] || ''}
              onChange={(e) =>
                setFilters((f) => ({
                  ...f,
                  cities: e.target.value ? [e.target.value] : [],
                }))
              }
              className="h-10 px-3 rounded-xl border border-[#E6E1F0] bg-white text-xs font-semibold text-[#1D1630] focus:outline-none focus:border-[#52358C]"
            >
              <option value="">All cities</option>
              {availableCities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* Platform */}
            <select
              aria-label="Filter by platform"
              value={filters.plats[0] || ''}
              onChange={(e) =>
                setFilters((f) => ({
                  ...f,
                  plats: e.target.value ? [e.target.value as PlatformCode] : [],
                }))
              }
              className="h-10 px-3 rounded-xl border border-[#E6E1F0] bg-white text-xs font-semibold text-[#1D1630] focus:outline-none focus:border-[#52358C]"
            >
              <option value="">All platforms</option>
              {PLATFORM_LIST.slice(0, 3).map(([code, label]) => (
                <option key={code} value={code}>
                  {label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowAllFilters(true)}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] hover:bg-[#F3EEFB] text-xs font-bold text-[#52358C] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              All filters
            </button>
          </div>
        </div>

        {/* Quick suggestions & pool summary */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[#EFEBF7]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#655E7A] mr-1">
              Try:
            </span>
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setFilters((f) => ({ ...f, q: chip }))}
                className="px-2.5 py-1 rounded-lg bg-[#F5F3FA] hover:bg-[#EDE6FB] text-xs font-semibold text-[#52358C] transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#655E7A] tabular-nums">
            <span>
              <strong className="text-[#1D1630]">Class A:</strong> {classCounts.A}
            </span>
            <span>
              <strong className="text-[#1D1630]">Class B:</strong> {classCounts.B}
            </span>
            <span>
              <strong className="text-[#1D1630]">Class C:</strong> {classCounts.C}
            </span>
          </div>
        </div>

        {/* Active filter chips */}
        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EFEBF7]">
            {activeChips.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={chip.clear}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F3EEFB] border border-[#DCD2F2] text-xs font-bold text-[#52358C] hover:bg-[#E8DFF8] cursor-pointer"
              >
                <span>{chip.label}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-bold text-[#E8630C] hover:underline ml-1 cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}
      </section>

      {/* Collection with Sort & Selection controls */}
      <InfluencerCollection
        creators={filtered}
        label="Discover results"
        note={activeChips.length ? 'Filtered pool' : 'All real creators'}
        initialLimit={24}
        cols={3}
        showCsv
        showDiscoverMetrics
        emptyMessage="No creators match those filters. Try widening your search or clearing filters."
        extraControls={
          <>
            <select
              aria-label="Sort influencers"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-9 px-3 rounded-xl border border-[#E6E1F0] bg-white text-xs font-bold text-[#1D1630] focus:outline-none focus:border-[#52358C]"
            >
              <option value="best">Best match (campaign views)</option>
              <option value="followers">Most followers</option>
              <option value="er">Highest engagement</option>
              <option value="views">Most views</option>
            </select>

            <button
              type="button"
              onClick={() => {
                if (selectedIds.length) {
                  clearSelection();
                  toast('Selection cleared.', 'info');
                } else {
                  selectMany(filtered.slice(0, 24).map((x) => x.id));
                  toast(`Selected ${Math.min(24, filtered.length)} creators on this page.`);
                }
              }}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#1D1630] cursor-pointer"
            >
              <CheckSquare className="w-3.5 h-3.5 text-[#52358C]" />
              {selectedIds.length ? `Clear (${selectedIds.length})` : 'Select page'}
            </button>
          </>
        }
      />

      {/* Floating Bulk Selection Tray */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-16 lg:bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-3xl bg-[#1D1630] text-white rounded-2xl px-4 py-3 shadow-2xl border border-white/15 flex flex-wrap items-center justify-between gap-3 animate-gc-pop">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-lg bg-[#E8630C] text-xs font-extrabold tabular-nums">
              {selectedIds.length} selected
            </span>
            <button
              type="button"
              onClick={clearSelection}
              className="text-xs font-semibold text-white/75 hover:text-white cursor-pointer"
            >
              Clear
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCompareIds(selectedIds.slice(0, 4));
                navigate('/compare');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors cursor-pointer"
            >
              <GitCompareArrows className="w-3.5 h-3.5" />
              Compare
            </button>
            <button
              type="button"
              onClick={() =>
                openModal({
                  type: 'batch',
                  ids: selectedIds,
                  sourceLabel: `${selectedIds.length} selected creators`,
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              Batch analysis
            </button>
            <button
              type="button"
              onClick={() => openModal({ type: 'similar', srcIds: selectedIds })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Similar
            </button>
            <button
              type="button"
              onClick={() => openModal({ type: 'toList', ids: selectedIds })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors cursor-pointer"
            >
              <ListPlus className="w-3.5 h-3.5" />
              Shortlist
            </button>
            <button
              type="button"
              onClick={() => openModal({ type: 'toCampaign', ids: selectedIds })}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#E8630C] hover:bg-[#C2410C] text-xs font-bold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add to campaign
            </button>
          </div>
        </div>
      )}

      {/* All Filters Modal */}
      {showAllFilters && (
        <div
          className="fixed inset-0 z-50 bg-[#1D1630]/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowAllFilters(false)}
        >
          <div
            className="w-full max-w-xl bg-white border border-[#E6E1F0] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh] animate-gc-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#EFEBF7] flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-[#1D1630]">All filters</h2>
                <p className="text-xs text-[#655E7A] mt-0.5">{CLS_RULE}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllFilters(false)}
                aria-label="Close filters"
                className="w-8 h-8 rounded-lg hover:bg-[#F5F3FA] text-[#655E7A] grid place-items-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              {/* Platforms */}
              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-2">Platforms</label>
                <div className="flex flex-wrap gap-2">
                  {PLATFORM_LIST.slice(0, 3).map(([code, name]) => {
                    const active = filters.plats.includes(code);
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => togglePlatform(code)}
                        className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#52358C] border-[#52358C] text-white'
                            : 'bg-white border-[#E6E1F0] text-[#3A3350] hover:border-[#9C85D6]'
                        }`}
                      >
                        {name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Followers range */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1D1630] mb-1.5">
                    Min followers
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={filters.fmin}
                    onChange={(e) => setFilters((f) => ({ ...f, fmin: e.target.value }))}
                    placeholder="e.g. 50000"
                    className="w-full h-10 px-3 rounded-xl border border-[#E6E1F0] text-sm tabular-nums focus:outline-none focus:border-[#52358C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1D1630] mb-1.5">
                    Max followers
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={filters.fmax}
                    onChange={(e) => setFilters((f) => ({ ...f, fmax: e.target.value }))}
                    placeholder="e.g. 500000"
                    className="w-full h-10 px-3 rounded-xl border border-[#E6E1F0] text-sm tabular-nums focus:outline-none focus:border-[#52358C]"
                  />
                </div>
              </div>

              {/* Min Engagement slider */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-[#1D1630]">Minimum engagement rate</span>
                  <span className="text-[#52358C] tabular-nums">{filters.ermin}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={0.5}
                  value={filters.ermin}
                  onChange={(e) => setFilters((f) => ({ ...f, ermin: Number(e.target.value) }))}
                  className="w-full accent-[#52358C]"
                />
              </div>

              {/* Categories */}
              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-2">Source &amp; category</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => {
                    const active = filters.cats.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() =>
                          setFilters((f) => ({
                            ...f,
                            cats: active ? f.cats.filter((c) => c !== cat) : [...f.cats, cat],
                          }))
                        }
                        className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#52358C] border-[#52358C] text-white'
                            : 'bg-white border-[#E6E1F0] text-[#3A3350] hover:border-[#9C85D6]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Gender */}
              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-2">Gender</label>
                <div className="inline-flex p-1 rounded-xl bg-[#F5F3FA] border border-[#E6E1F0]">
                  {[
                    ['all', 'All'],
                    ['Male', 'Male'],
                    ['Female', 'Female'],
                  ].map(([val, lbl]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setFilters((f) => ({ ...f, gender: val }))}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        filters.gender === val ? 'bg-[#52358C] text-white' : 'text-[#655E7A]'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#EFEBF7] bg-[#FAF9FC] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold text-[#655E7A] hover:text-[#1D1630] cursor-pointer"
              >
                Reset all
              </button>
              <button
                type="button"
                onClick={() => setShowAllFilters(false)}
                className="px-5 py-2.5 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold tabular-nums transition-colors cursor-pointer"
              >
                Show {fmtNum(filtered.length)} influencers
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
};
