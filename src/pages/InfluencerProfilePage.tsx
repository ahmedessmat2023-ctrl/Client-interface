import React, { useState } from 'react';
import {
  Award,
  Check,
  ChevronDown,
  ChevronUp,
  GitCompareArrows,
  Heart,
  MapPin,
  Plus,
  Sparkles,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import {
  ClassTag,
  CreatorAvatar,
  platformBgClass,
  PlatformIcon,
  StatusLabel,
} from '../components/PlatformGlyph';
import { Breadcrumbs, ContentTile, InfluencerCard } from '../components/SharedUI';
import {
  avatarUrlOf,
  BY_ID,
  campTitle,
  covDate,
  erText,
  fmtCompact,
  fmtDateLong,
  fmtNum,
  getLookalikes,
  GRADIENTS,
  handleFor,
  heroUrlOf,
  isNewOnTryGC,
  isTopPerformer,
  LC,
  mixText,
  PLATFORM_NAMES,
  TOP_BY_VIEWS,
  whereText,
} from '../data/trygcData';
import { useApp } from '../context/AppContext';

export const InfluencerProfilePage: React.FC<{ idParam?: string; tabParam?: string }> = ({
  idParam,
  tabParam,
}) => {
  const {
    selectedIds,
    toggleSelect,
    favIds,
    toggleFav,
    compareIds,
    toggleCompare,
    navigate,
    openModal,
  } = useApp();

  const creator = (idParam && BY_ID[Number(idParam)]) || TOP_BY_VIEWS[0];
  const tab: 'overview' | 'content' | 'history' =
    tabParam === 'content' || tabParam === 'history' ? tabParam : 'overview';

  const [showVisDrawer, setShowVisDrawer] = useState(false);

  const isSelected = selectedIds.includes(creator.id);
  const isFav = favIds.includes(creator.id);
  const isComparing = compareIds.includes(creator.id);
  const hero = heroUrlOf(creator);
  const avatar = avatarUrlOf(creator);
  const g = GRADIENTS[creator.gi % GRADIENTS.length];
  const lookalikes = getLookalikes([creator.id]).slice(0, 3);

  return (
    <AppShell>
      <Breadcrumbs
        items={[
          { label: 'Discover', to: '/influencers' },
          { label: creator.name },
        ]}
      />

      {/* Profile Hero */}
      <section className="bg-white border border-[#E6E1F0] rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(29,22,48,0.04)] mb-6">
        <div className="relative h-44 sm:h-52 bg-[#2A1A4D] overflow-hidden">
          {hero ? (
            <img
              src={hero}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover blur-sm scale-105 opacity-75"
            />
          ) : avatar ? (
            <img
              src={avatar}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover blur-lg scale-110 opacity-75"
            />
          ) : (
            <div
              className="w-full h-full"
              style={{ background: `linear-gradient(135deg, ${g[0]}, ${g[1]})` }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D1630]/85 via-[#1D1630]/35 to-transparent" />
        </div>

        <div className="px-6 pb-6 -mt-14 relative">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <CreatorAvatar creator={creator} size={104} className="ring-4 ring-white shadow-lg" />
              <div className="pb-1">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <ClassTag cls={creator.cls} />
                  {creator.active && <StatusLabel status="Open" />}
                  {isTopPerformer(creator) && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF4EC] text-[#E8630C] text-[11px] font-bold">
                      <Award className="w-3 h-3" />
                      Top performer
                    </span>
                  )}
                  {isNewOnTryGC(creator) && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F3EEFB] text-[#52358C] text-[11px] font-bold">
                      <Sparkles className="w-3 h-3" />
                      New on TryGC
                    </span>
                  )}
                </div>
                <h1 className="text-2xl font-extrabold text-[#1D1630] leading-tight">
                  {creator.name}
                </h1>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#655E7A] mt-1">
                  <span className="font-semibold text-[#3A3350]">{creator.handle}</span>
                  {creator.gender && <span>· {creator.gender}</span>}
                  <span className="inline-flex items-center gap-1 text-[#52358C] font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#E8630C]" />
                    {whereText(creator)}
                  </span>
                </div>
              </div>
            </div>

            {/* Action bar */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => openModal({ type: 'toCampaign', ids: [creator.id] })}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E8630C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add to campaign
              </button>
              <button
                type="button"
                onClick={() => toggleSelect(creator.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#52358C] border-[#52358C] text-white'
                    : 'bg-white border-[#E6E1F0] text-[#1D1630] hover:border-[#9C85D6]'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                {isSelected ? 'Selected' : 'Select'}
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(creator.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                  isComparing
                    ? 'bg-[#F3EEFB] border-[#9C85D6] text-[#52358C]'
                    : 'bg-white border-[#E6E1F0] text-[#1D1630] hover:border-[#9C85D6]'
                }`}
              >
                <GitCompareArrows className="w-3.5 h-3.5" />
                {isComparing ? 'Comparing' : 'Compare'}
              </button>
              <button
                type="button"
                onClick={() => navigate(`/similar/${creator.id}`)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#1D1630] transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#52358C]" />
                Similar
              </button>
              <button
                type="button"
                onClick={() => toggleFav(creator.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                  isFav
                    ? 'bg-[#FFF4EC] border-[#FFD9BF] text-[#E8630C]'
                    : 'bg-white border-[#E6E1F0] text-[#1D1630] hover:border-[#FFD9BF]'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-[#E8630C]' : ''}`} />
                {isFav ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>

          {/* 5 KPI Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6 pt-5 border-t border-[#EFEBF7]">
            {[
              ['Total followers', fmtCompact(creator.followers), `${fmtNum(creator.followers)} across channels`],
              ['Platforms', String(creator.plats.length), creator.plats.map((p) => PLATFORM_NAMES[p[0]]).join(', ')],
              ['Campaign coverages', String(creator.items.length || '—'), mixText(creator)],
              ['Last covered', covDate(creator), creator.src === 'report' ? 'Ar Rabi branch' : 'No visit yet'],
              ['Engagement rate', erText(creator), creator.avgv ? `${fmtCompact(creator.avgv)} tracked views` : 'Stories-only / pending'],
            ].map(([label, val, sub]) => (
              <div key={label} className="bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl p-3.5">
                <div className="text-[11px] font-semibold text-[#655E7A]">{label}</div>
                <div className="text-lg font-extrabold text-[#1D1630] tabular-nums mt-1">{val}</div>
                <div className="text-[11px] text-[#655E7A] truncate mt-0.5">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-[#E6E1F0] mb-6">
        {[
          { id: 'overview', label: 'Overview', to: `/influencer/${creator.id}` },
          {
            id: 'content',
            label: `Content (${creator.items.length})`,
            to: `/influencer/${creator.id}/content`,
          },
          {
            id: 'history',
            label: `Campaign history (${creator.uses})`,
            to: `/influencer/${creator.id}/history`,
          },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => navigate(t.to)}
            className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
              tab === t.id
                ? 'border-[#52358C] text-[#52358C]'
                : 'border-transparent text-[#655E7A] hover:text-[#1D1630]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'overview' && (
        <div className="space-y-6">
          {/* Platform Cards */}
          <section>
            <h2 className="text-base font-extrabold text-[#1D1630] mb-3">Connected platforms</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {creator.plats.map(([code, count]) => (
                <div
                  key={code}
                  className="bg-white border border-[#E6E1F0] rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${platformBgClass(code)}`}
                    >
                      <PlatformIcon code={code} className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-[#1D1630]">
                        {PLATFORM_NAMES[code]}
                      </div>
                      <div className="text-xs text-[#655E7A] truncate">
                        @{handleFor(creator, code)}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-base font-extrabold text-[#1D1630] tabular-nums">
                      {count > 0 ? fmtCompact(count) : '—'}
                    </div>
                    <div className="text-[11px] text-[#655E7A]">
                      {count > 0 ? 'followers' : 'not shared'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Campaign Delivery + Collapsible Visibility & Engagement */}
          <section className="bg-white border border-[#E6E1F0] rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-base font-extrabold text-[#1D1630]">Campaign delivery</h2>
              <p className="text-xs text-[#655E7A] mt-0.5">
                Verified coverage delivered for The Social Pizzeria (Campaign #{LC.id}).
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                ['Total coverages', String(creator.items.length)],
                ['Stories', String(creator.mix.Story)],
                ['Posts', String(creator.mix.Post)],
                ['Reels', String(creator.mix.Reel)],
                ['Branch visits', creator.src === 'report' ? '1 (Ar Rabi)' : '0'],
                ['Coverage date', covDate(creator)],
              ].map(([k, v]) => (
                <div key={k} className="bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl p-3">
                  <div className="text-[11px] font-semibold text-[#655E7A]">{k}</div>
                  <div className="text-base font-extrabold text-[#1D1630] tabular-nums mt-1">{v}</div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#EFEBF7] pt-4">
              <button
                type="button"
                onClick={() => setShowVisDrawer((v) => !v)}
                className="w-full flex items-center justify-between text-left py-1 cursor-pointer group"
              >
                <div>
                  <span className="text-sm font-extrabold text-[#1D1630] group-hover:text-[#52358C]">
                    Visibility &amp; engagement
                  </span>
                  <span className="text-xs text-[#655E7A] ml-2">
                    Secondary · tracked views, likes, comments, engagement rate
                  </span>
                </div>
                {showVisDrawer ? (
                  <ChevronUp className="w-4 h-4 text-[#52358C]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#52358C]" />
                )}
              </button>

              {showVisDrawer && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 animate-gc-enter">
                  {[
                    ['Tracked views', creator.avgv ? fmtNum(creator.avgv) : '—'],
                    ['Likes', creator.tl ? fmtNum(creator.tl) : '—'],
                    ['Comments', creator.tc ? fmtNum(creator.tc) : '—'],
                    ['Engagement rate', erText(creator)],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-[#F5F3FA] rounded-xl p-3.5">
                      <div className="text-[11px] font-semibold text-[#655E7A]">{k}</div>
                      <div className="text-lg font-extrabold text-[#1D1630] tabular-nums mt-1">
                        {v}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Latest Content Preview */}
          {creator.items.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-extrabold text-[#1D1630]">Latest campaign content</h2>
                <button
                  type="button"
                  onClick={() => navigate(`/influencer/${creator.id}/content`)}
                  className="text-xs font-bold text-[#52358C] hover:underline cursor-pointer"
                >
                  View all {creator.items.length} items
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {creator.items.slice(0, 6).map((item, idx) => (
                  <ContentTile key={idx} item={item} creator={creator} itemIndex={idx} />
                ))}
              </div>
            </section>
          )}

          {/* Similar Creators */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-base font-extrabold text-[#1D1630]">Similar creators</h2>
                <p className="text-xs text-[#655E7A] mt-0.5">
                  Matched by platform overlap, follower tier, and city.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/similar/${creator.id}`)}
                className="text-xs font-bold text-[#52358C] hover:underline cursor-pointer"
              >
                Explore all lookalikes
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {lookalikes.map((l) => (
                <InfluencerCard key={l.id} creator={l} showDiscoverMetrics />
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === 'content' && (
        <div>
          {creator.items.length === 0 ? (
            <div className="bg-white border border-[#E6E1F0] rounded-2xl p-12 text-center">
              <p className="text-base font-bold text-[#1D1630]">No TryGC campaign content yet</p>
              <p className="text-xs text-[#655E7A] mt-1">
                This creator is new on TryGC and has not completed a branch visit for your brand yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
              {creator.items.map((item, idx) => (
                <ContentTile key={idx} item={item} creator={creator} itemIndex={idx} />
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'history' && (
        <div className="bg-white border border-[#E6E1F0] rounded-2xl overflow-hidden">
          {creator.src !== 'report' ? (
            <div className="p-12 text-center">
              <p className="text-base font-bold text-[#1D1630]">No past campaigns yet</p>
              <p className="text-xs text-[#655E7A] mt-1">
                Invite {creator.name} to your next visit campaign to track deliverables here.
              </p>
              <button
                type="button"
                onClick={() => openModal({ type: 'toCampaign', ids: [creator.id] })}
                className="mt-4 px-4 py-2 rounded-xl bg-[#E8630C] text-white text-xs font-bold cursor-pointer"
              >
                Add to campaign
              </button>
            </div>
          ) : (
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <StatusLabel status="Completed" />
                  <span className="text-xs text-[#655E7A]">
                    Campaign #{LC.id} · {fmtDateLong(LC.start)} – {fmtDateLong(LC.end)}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[#1D1630]">{campTitle(LC.name)}</h3>
                <p className="text-xs text-[#655E7A] mt-1">
                  Visited Ar Rabi, Riyadh on {covDate(creator)} · Delivered {mixText(creator)}
                  {creator.avgv ? ` · ${fmtCompact(creator.avgv)} views` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/report/${LC.id}`)}
                className="px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold shrink-0 cursor-pointer"
              >
                Open campaign report
              </button>
            </div>
          )}
        </div>
      )}
    </AppShell>
  );
};
