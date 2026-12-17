import React, { useMemo, useState } from 'react';
import {
  Award,
  GitCompareArrows,
  Globe,
  Heart,
  Layers,
  List as ListIcon,
  MapPin,
  Plus,
  Sparkles,
  Star,
  Store,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import {
  ClassTag,
  CreatorAvatar,
  PlatformBadge,
} from '../components/PlatformGlyph';
import {
  Breadcrumbs,
  InfluencerCollection,
  PageHeader,
  RiyadhMapSVG,
} from '../components/SharedUI';
import {
  BY_ID,
  covDate,
  erText,
  fmtCompact,
  fmtNum,
  getLookalikes,
  INFLUENCERS,
  mixText,
  REPORT_INFLUENCERS,
  TOP_BY_VIEWS,
  whereText,
} from '../data/trygcData';
import { useApp } from '../context/AppContext';

// 1. SIMILAR / LOOKALIKES PAGE (/similar/:id?)
export const SimilarPage: React.FC<{ idParam?: string }> = ({ idParam }) => {
  const { navigate } = useApp();
  const initialId = idParam && BY_ID[Number(idParam)] ? Number(idParam) : TOP_BY_VIEWS[0].id;
  const [sourceId, setSourceId] = useState<number>(initialId);

  const source = BY_ID[sourceId] || TOP_BY_VIEWS[0];
  const matches = useMemo(() => getLookalikes([source.id]).slice(0, 36), [source.id]);

  return (
    <AppShell>
      <Breadcrumbs items={[{ label: 'Discover', to: '/influencers' }, { label: 'Lookalikes' }]} />
      <PageHeader
        title="Lookalike creators"
        subtitle="Find GCC creators who match a benchmark creator’s platform mix, audience tier, and city."
      />

      <div className="bg-white border border-[#E6E1F0] rounded-2xl p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <CreatorAvatar creator={source} size={52} />
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#655E7A]">
              Matching similar to
            </div>
            <div className="text-base font-extrabold text-[#1D1630] truncate">
              {source.name}{' '}
              <span className="text-xs font-semibold text-[#655E7A]">{source.handle}</span>
            </div>
            <div className="text-xs text-[#655E7A] mt-0.5 tabular-nums">
              Class {source.cls} · {fmtCompact(source.followers)} followers · {source.city}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <select
            aria-label="Choose source creator"
            value={source.id}
            onChange={(e) => {
              const id = Number(e.target.value);
              setSourceId(id);
              navigate(`/similar/${id}`);
            }}
            className="h-10 px-3 rounded-xl border border-[#E6E1F0] bg-[#FAF9FC] text-xs font-bold text-[#1D1630] focus:outline-none focus:border-[#52358C]"
          >
            {TOP_BY_VIEWS.slice(0, 30).map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({fmtCompact(c.followers)})
              </option>
            ))}
          </select>
        </div>
      </div>

      <InfluencerCollection
        creators={matches}
        label={`Lookalikes for ${source.name}`}
        note="Ranked by similarity score"
        initialLimit={12}
        cols={3}
        showDiscoverMetrics
      />
    </AppShell>
  );
};

// 2. COMPARE PAGE (/compare)
export const ComparePage: React.FC = () => {
  const { compareIds, toggleCompare, setCompareIds, openModal, navigate } = useApp();
  const creators = compareIds.map((id) => BY_ID[id]).filter(Boolean);

  const maxFol = Math.max(0, ...creators.map((c) => c.followers));
  const maxEr = Math.max(0, ...creators.map((c) => c.er));
  const maxViews = Math.max(0, ...creators.map((c) => c.avgv));
  const maxItems = Math.max(0, ...creators.map((c) => c.items.length));

  return (
    <AppShell>
      <Breadcrumbs items={[{ label: 'Discover', to: '/influencers' }, { label: 'Compare' }]} />
      <PageHeader
        title="Compare influencers"
        subtitle="Review up to 4 creators side by side before adding them to your campaign."
        actions={
          creators.length > 0 ? (
            <>
              <button
                type="button"
                onClick={() =>
                  openModal({
                    type: 'batch',
                    ids: creators.map((c) => c.id),
                    sourceLabel: 'Compared creators',
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#52358C] cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" />
                Batch analysis
              </button>
              <button
                type="button"
                onClick={() => openModal({ type: 'toCampaign', ids: creators.map((c) => c.id) })}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E8630C] hover:bg-[#C2410C] text-white text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add all to campaign
              </button>
            </>
          ) : undefined
        }
      />

      {!creators.length ? (
        <div className="bg-white border border-[#E6E1F0] rounded-2xl p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#F3EEFB] text-[#52358C] grid place-items-center mx-auto mb-3">
            <GitCompareArrows className="w-6 h-6" />
          </div>
          <h2 className="text-base font-extrabold text-[#1D1630]">No creators in compare yet</h2>
          <p className="text-xs text-[#655E7A] mt-1 max-w-md mx-auto">
            Select up to 4 creators from Discover or load our top-performing trio from Campaign
            #6707 to see how side-by-side comparison works.
          </p>
          <div className="flex items-center justify-center gap-2.5 mt-5">
            <button
              type="button"
              onClick={() => setCompareIds(TOP_BY_VIEWS.slice(0, 3).map((x) => x.id))}
              className="px-4 py-2.5 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer"
            >
              Load example comparison
            </button>
            <button
              type="button"
              onClick={() => navigate('/influencers')}
              className="px-4 py-2.5 rounded-xl border border-[#E6E1F0] bg-white text-xs font-bold text-[#1D1630] cursor-pointer"
            >
              Browse influencers
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#E6E1F0] rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(29,22,48,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-[#E6E1F0] bg-[#FAF9FC]">
                  <th className="p-4 w-44 text-xs font-bold uppercase tracking-wider text-[#655E7A]">
                    Metric
                  </th>
                  {creators.map((c) => (
                    <th key={c.id} className="p-4 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <CreatorAvatar creator={c} size={42} />
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => navigate(`/influencer/${c.id}`)}
                              className="text-sm font-extrabold text-[#1D1630] hover:text-[#52358C] block truncate cursor-pointer"
                            >
                              {c.name}
                            </button>
                            <span className="text-xs text-[#655E7A] block truncate">{c.handle}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleCompare(c.id)}
                          aria-label={`Remove ${c.name}`}
                          className="w-6 h-6 rounded-md hover:bg-[#EFEBF7] text-[#655E7A] grid place-items-center shrink-0 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEBF7] text-sm">
                <tr>
                  <td className="p-4 text-xs font-bold text-[#655E7A]">Class</td>
                  {creators.map((c) => (
                    <td key={c.id} className="p-4">
                      <ClassTag cls={c.cls} />
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-xs font-bold text-[#655E7A]">Location</td>
                  {creators.map((c) => (
                    <td key={c.id} className="p-4 text-xs font-semibold text-[#3A3350]">
                      {whereText(c)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-xs font-bold text-[#655E7A]">Platforms</td>
                  {creators.map((c) => (
                    <td key={c.id} className="p-4">
                      <div className="flex flex-wrap gap-1.5">
                        {c.plats.map(([code, cnt]) => (
                          <PlatformBadge key={code} code={code} count={cnt} size="sm" />
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-xs font-bold text-[#655E7A]">Combined followers</td>
                  {creators.map((c) => {
                    const best = c.followers === maxFol && maxFol > 0;
                    return (
                      <td
                        key={c.id}
                        className={`p-4 font-extrabold tabular-nums ${
                          best ? 'bg-[#E7F7F0]/70 text-[#158057]' : 'text-[#1D1630]'
                        }`}
                      >
                        {fmtNum(c.followers)}
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="p-4 text-xs font-bold text-[#655E7A]">Engagement rate</td>
                  {creators.map((c) => {
                    const best = c.er === maxEr && maxEr > 0;
                    return (
                      <td
                        key={c.id}
                        className={`p-4 font-extrabold tabular-nums ${
                          best ? 'bg-[#E7F7F0]/70 text-[#158057]' : 'text-[#1D1630]'
                        }`}
                      >
                        {erText(c)}
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="p-4 text-xs font-bold text-[#655E7A]">Campaign views</td>
                  {creators.map((c) => {
                    const best = c.avgv === maxViews && maxViews > 0;
                    return (
                      <td
                        key={c.id}
                        className={`p-4 font-extrabold tabular-nums ${
                          best ? 'bg-[#E7F7F0]/70 text-[#158057]' : 'text-[#1D1630]'
                        }`}
                      >
                        {c.avgv ? fmtNum(c.avgv) : '—'}
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="p-4 text-xs font-bold text-[#655E7A]">Deliverables</td>
                  {creators.map((c) => {
                    const best = c.items.length === maxItems && maxItems > 0;
                    return (
                      <td
                        key={c.id}
                        className={`p-4 tabular-nums ${
                          best ? 'bg-[#E7F7F0]/70 text-[#158057] font-extrabold' : 'text-[#3A3350]'
                        }`}
                      >
                        <div>{c.items.length || '—'}</div>
                        <div className="text-[11px] font-medium text-[#655E7A] mt-0.5">
                          {mixText(c)}
                        </div>
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="p-4 text-xs font-bold text-[#655E7A]">Last covered</td>
                  {creators.map((c) => (
                    <td key={c.id} className="p-4 text-xs text-[#655E7A]">
                      {covDate(c)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AppShell>
  );
};

// 3. LOCALIZE / MAP & RADIUS PAGE (/localize/:branchId?)
export const LocalizePage: React.FC<{ branchId?: string }> = () => {
  const { branches } = useApp();
  const [tab, setTab] = useState<'near' | 'visited' | 'region'>('near');
  const [radiusKm, setRadiusKm] = useState(50);
  const [region, setRegion] = useState('Central Region');

  const regions = useMemo(
    () => Array.from(new Set(INFLUENCERS.map((x) => x.region))).sort(),
    []
  );

  const list = useMemo(() => {
    if (tab === 'near') return INFLUENCERS.filter((x) => x.dist <= radiusKm);
    if (tab === 'visited') return REPORT_INFLUENCERS;
    return INFLUENCERS.filter((x) => x.region === region);
  }, [tab, radiusKm, region]);

  return (
    <AppShell>
      <Breadcrumbs items={[{ label: 'Discover', to: '/influencers' }, { label: 'Map & radius' }]} />
      <PageHeader
        title="Find creators near your branch"
        subtitle="Target creators within driving distance of Ar Rabi, Riyadh, or expand across GCC regions."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6 items-stretch">
        <div className="lg:col-span-5 bg-white border border-[#E6E1F0] rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="inline-flex p-1 rounded-xl bg-[#F5F3FA] border border-[#E6E1F0] w-full">
              {[
                ['near', 'Near branch'],
                ['visited', 'Already visited'],
                ['region', 'By region'],
              ].map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id as typeof tab)}
                  className={`flex-1 py-2 px-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    tab === id ? 'bg-[#52358C] text-white' : 'text-[#655E7A] hover:text-[#1D1630]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            {tab === 'near' && (
              <div className="space-y-4">
                <div className="bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl p-3.5 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#E8630C] text-white grid place-items-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-sm font-extrabold text-[#1D1630]">
                      {branches[0]?.name || 'Ar Rabi'} Branch
                    </div>
                    <div className="text-xs text-[#655E7A]">Ar Rabi, Riyadh · Saudi Arabia</div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="text-[#1D1630]">Search radius</span>
                    <span className="text-[#52358C] tabular-nums">{radiusKm} km</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={1000}
                    step={10}
                    value={radiusKm}
                    onChange={(e) => setRadiusKm(Number(e.target.value))}
                    className="w-full accent-[#52358C]"
                  />
                  <div className="flex gap-2 mt-2.5">
                    {[50, 500, 1000].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setRadiusKm(preset)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer tabular-nums ${
                          radiusKm === preset
                            ? 'bg-[#F3EEFB] border-[#52358C] text-[#52358C]'
                            : 'bg-white border-[#E6E1F0] text-[#655E7A]'
                        }`}
                      >
                        {preset} km
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === 'visited' && (
              <div className="bg-[#F5F3FA] rounded-xl p-4">
                <div className="text-sm font-extrabold text-[#1D1630]">
                  {REPORT_INFLUENCERS.length} verified branch visitors
                </div>
                <p className="text-xs text-[#655E7A] mt-1 leading-relaxed">
                  Every creator in this tab visited Ar Rabi during Campaign #6707 and published
                  verified coverage.
                </p>
              </div>
            )}

            {tab === 'region' && (
              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-1.5">
                  Select region or country
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-[#E6E1F0] bg-white text-sm font-semibold text-[#1D1630] focus:outline-none focus:border-[#52358C]"
                >
                  {regions.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#EFEBF7] flex items-center justify-between text-xs">
            <span className="text-[#655E7A]">Matching creators</span>
            <span className="font-extrabold text-[#52358C] tabular-nums">
              {fmtNum(list.length)} creators
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E6E1F0] rounded-2xl overflow-hidden min-h-[280px]">
          <RiyadhMapSVG
            radiusKm={tab === 'near' ? Math.min(100, Math.max(15, radiusKm / 6)) : undefined}
            branches={branches}
            height={310}
          />
        </div>
      </div>

      <InfluencerCollection
        creators={list}
        label={tab === 'near' ? `Within ${radiusKm} km of Ar Rabi` : tab === 'visited' ? 'Visited Ar Rabi' : region}
        initialLimit={12}
        cols={3}
        showDiscoverMetrics
      />
    </AppShell>
  );
};

// 4. SHORTLIST & LISTS PAGE (/shortlist/:listId?)
export const ShortlistPage: React.FC<{ listId?: string }> = ({ listId }) => {
  const { lists, openModal, setCompareIds, startWizard, navigate } = useApp();
  const active = lists.find((l) => l.id === listId) || lists[0];
  const creators = active ? active.ids.map((id) => BY_ID[id]).filter(Boolean) : [];

  const listIcon = (ic: string) => {
    switch (ic) {
      case 'heart':
        return <Heart className="w-4 h-4" />;
      case 'star':
        return <Star className="w-4 h-4" />;
      case 'award':
        return <Award className="w-4 h-4" />;
      case 'store':
        return <Store className="w-4 h-4" />;
      case 'globe':
        return <Globe className="w-4 h-4" />;
      default:
        return <ListIcon className="w-4 h-4" />;
    }
  };

  return (
    <AppShell>
      <PageHeader
        title="Shortlist & saved lists"
        subtitle="Organize creators into reusable collections for your upcoming campaigns."
        actions={
          <button
            type="button"
            onClick={() => openModal({ type: 'newList' })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            New list
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar of lists */}
        <aside className="lg:col-span-3 bg-white border border-[#E6E1F0] rounded-2xl p-3 space-y-1">
          {lists.map((l) => {
            const isActive = l.id === active?.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => navigate(`/shortlist/${l.id}`)}
                className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F3EEFB] text-[#52358C]'
                    : 'text-[#3A3350] hover:bg-[#FAF9FC]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span style={{ color: l.color }} className="shrink-0">
                    {listIcon(l.icon)}
                  </span>
                  <span className="text-xs font-bold truncate">{l.name}</span>
                </span>
                <span className="text-xs font-bold tabular-nums text-[#655E7A] shrink-0">
                  {l.ids.length}
                </span>
              </button>
            );
          })}
        </aside>

        {/* Active list content */}
        <div className="lg:col-span-9 space-y-5">
          {active && (
            <div className="bg-white border border-[#E6E1F0] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-extrabold text-[#1D1630]">{active.name}</h2>
                {active.note && <p className="text-xs text-[#655E7A] mt-0.5">{active.note}</p>}
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={!creators.length}
                  onClick={() => {
                    setCompareIds(creators.slice(0, 4).map((x) => x.id));
                    navigate('/compare');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#1D1630] disabled:opacity-40 cursor-pointer"
                >
                  <GitCompareArrows className="w-3.5 h-3.5 text-[#52358C]" />
                  Compare top 4
                </button>
                <button
                  type="button"
                  disabled={!creators.length}
                  onClick={() => {
                    startWizard(creators.slice(0, 24).map((x) => x.id));
                    navigate('/create/1');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E8630C] hover:bg-[#C2410C] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Use in campaign
                </button>
              </div>
            </div>
          )}

          <InfluencerCollection
            creators={creators}
            label={active?.name || 'Shortlist'}
            initialLimit={12}
            cols={3}
            showCsv
            showDiscoverMetrics
            emptyMessage="This list is empty. Add creators from Discover."
          />
        </div>
      </div>
    </AppShell>
  );
};
