import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Download,
  Eye,
  GitCompareArrows,
  Heart,
  Layers,
  LayoutGrid,
  List,
  MapPin,
  Play,
  Sparkles,
  User,
} from 'lucide-react';
import {
  avatarUrlOf,
  ContentItem,
  covDate,
  erText,
  exportInfluencersCsv,
  fmtCompact,
  fmtDateLong,
  fmtNum,
  getPlatformDeliveryStats,
  GRADIENTS,
  heroUrlOf,
  Influencer,
  isNewOnTryGC,
  isTopPerformer,
  LA,
  LC,
  mixText,
  PLATFORM_NAMES,
  thumbUrlOf,
  whereText,
} from '../data/trygcData';
import { useApp } from '../context/AppContext';
import {
  ClassTag,
  CreatorAvatar,
  PlatformBadge,
  platformBgClass,
  PlatformIcon,
} from './PlatformGlyph';

export const Breadcrumbs: React.FC<{
  items: { label: string; to?: string }[];
}> = ({ items }) => {
  const { navigate } = useApp();
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#655E7A] mb-3">
      {items.map((item, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span aria-hidden="true" className="text-[#C5BCD9]">/</span>}
          {item.to ? (
            <button
              type="button"
              onClick={() => navigate(item.to!)}
              className="inline-flex items-center gap-1 text-[#52358C] hover:underline cursor-pointer"
            >
              {i === 0 && <ArrowLeft className="w-3.5 h-3.5" />}
              {item.label}
            </button>
          ) : (
            <span className="text-[#1D1630]">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export const PageHeader: React.FC<{
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}> = ({ title, subtitle, actions }) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
    <div className="min-w-0">
      <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#1D1630] tracking-tight leading-tight">
        {title}
      </h1>
      {subtitle && <p className="text-sm text-[#655E7A] mt-1">{subtitle}</p>}
    </div>
    {actions && <div className="flex items-center gap-2.5 flex-wrap shrink-0">{actions}</div>}
  </div>
);

export const ProgressBar: React.FC<{
  pct: number;
  tone?: 'orange' | 'plum' | 'green';
  height?: string;
}> = ({ pct, tone = 'orange', height = 'h-2.5' }) => {
  const fill =
    tone === 'green'
      ? 'bg-[#158057]'
      : tone === 'plum'
        ? 'bg-gradient-to-r from-[#52358C] to-[#7255B5]'
        : 'bg-gradient-to-r from-[#E8630C] to-[#F28B45]';
  return (
    <div className={`w-full ${height} rounded-full bg-[#EFEBF7] overflow-hidden`}>
      <div
        className={`h-full rounded-full transition-all duration-300 ${fill}`}
        style={{ width: `${Math.max(0, Math.min(100, pct))}%` }}
      />
    </div>
  );
};

export const RingGauge: React.FC<{
  percent: number;
  label: string;
  sublabel?: string;
  size?: number;
  tone?: 'orange' | 'plum' | 'green';
}> = ({ percent, label, sublabel, size = 112, tone = 'orange' }) => {
  const r = 42;
  const c = 2 * Math.PI * r;
  const strokeDasharray = `${(Math.min(100, Math.max(0, percent)) / 100) * c} ${c}`;
  const color = tone === 'green' ? '#158057' : tone === 'plum' ? '#7255B5' : '#E8630C';

  return (
    <svg width={size} height={size} viewBox="0 0 108 108" className="shrink-0" aria-label={`${label} ${sublabel || ''}`}>
      <circle cx="54" cy="54" r={r} fill="none" stroke="#EFEBF7" strokeWidth="10" />
      <circle
        cx="54"
        cy="54"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={strokeDasharray}
        transform="rotate(-90 54 54)"
      />
      <text
        x="54"
        y={sublabel ? '53' : '59'}
        textAnchor="middle"
        fontSize="22"
        fontWeight="800"
        fill="#1D1630"
        className="tabular-nums"
      >
        {label}
      </text>
      {sublabel && (
        <text x="54" y="70" textAnchor="middle" fontSize="10" fontWeight="600" fill="#655E7A">
          {sublabel}
        </text>
      )}
    </svg>
  );
};

export const DailyVisitsChart: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const dl = LC.days_logs;
  const maxVal = Math.max(1, ...dl.influencers);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div>
      <div className="flex items-center justify-between text-xs text-[#655E7A] mb-2 min-h-[18px]">
        {hoveredIdx !== null ? (
          <span className="font-semibold text-[#1D1630] tabular-nums">
            {dl.days[hoveredIdx].replace(/-/g, ' ')} · {dl.influencers[hoveredIdx]} verified visit
            {dl.influencers[hoveredIdx] === 1 ? '' : 's'} · {fmtCompact(dl.followers[hoveredIdx])} followers
          </span>
        ) : (
          <span>Hover a bar for daily breakdown</span>
        )}
        <span className="tabular-nums font-medium">
          {dl.days[0].replace(/-/g, ' ')} – {dl.days[dl.days.length - 1].replace(/-/g, ' ')}
        </span>
      </div>
      <div
        className={`flex items-end gap-[3px] pt-2 ${compact ? 'h-24' : 'h-36'}`}
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {dl.days.map((d, i) => {
          const val = dl.influencers[i];
          const pct = Math.max(8, (val / maxVal) * 100);
          const isHot = hoveredIdx === i;
          return (
            <div
              key={d}
              onMouseEnter={() => setHoveredIdx(i)}
              className="flex-1 flex flex-col justify-end items-center h-full gap-1 min-w-0 cursor-pointer group"
            >
              <div
                style={{ height: `${pct}%` }}
                className={`w-full rounded-t-[4px] rounded-b-[1px] transition-colors ${
                  isHot
                    ? 'bg-[#E8630C]'
                    : 'bg-gradient-to-t from-[#52358C] to-[#7255B5] group-hover:bg-[#E8630C]'
                }`}
              />
              {!compact && (
                <span className="text-[9px] text-[#655E7A] tabular-nums hidden sm:block leading-none">
                  {d.split('-')[0]}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const PlatformDeliveryGrid: React.FC<{
  t?: (s: string) => string;
}> = ({ t = (s) => s }) => {
  const stats = getPlatformDeliveryStats();
  const maxFollowers = Math.max(1, ...stats.map((p) => p.fol));

  const topBorder = (code: string) =>
    code === 'sc'
      ? 'border-t-[3px] border-t-[#EAB308]'
      : code === 'ig'
        ? 'border-t-[3px] border-t-[#C13584]'
        : 'border-t-[3px] border-t-[#111111]';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {stats.map((p) => (
        <div
          key={p.k}
          className={`bg-white border border-[#E6E1F0] ${topBorder(p.k)} rounded-2xl p-5 flex flex-col gap-4 shadow-[0_1px_2px_rgba(29,22,48,0.04)]`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${platformBgClass(p.k)}`}
              >
                <PlatformIcon code={p.k} className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-extrabold text-[#1D1630] leading-tight">{t(p.n)}</h3>
                <p className="text-xs text-[#655E7A] tabular-nums mt-0.5">
                  {p.cr} {t('creators posted')}
                </p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-xl font-extrabold text-[#E8630C] tabular-nums leading-none">
                {Math.round(p.sh)}%
              </div>
              <div className="text-[11px] font-semibold text-[#655E7A] mt-1">{t('of coverages')}</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-[#F5F3FA] rounded-xl px-3 py-2.5">
              <div className="text-lg font-extrabold text-[#1D1630] tabular-nums leading-tight">{p.cr}</div>
              <div className="text-[11px] font-medium text-[#655E7A] mt-0.5">{t('Creators posted')}</div>
            </div>
            <div className="bg-[#F5F3FA] rounded-xl px-3 py-2.5">
              <div className="text-lg font-extrabold text-[#1D1630] tabular-nums leading-tight">
                {fmtNum(p.t)}
              </div>
              <div className="text-[11px] font-medium text-[#655E7A] mt-0.5">{t('Coverages')}</div>
            </div>
            <div className="bg-[#F5F3FA] rounded-xl px-3 py-2.5">
              <div className="text-lg font-extrabold text-[#1D1630] tabular-nums leading-tight">
                {fmtCompact(p.fol)}
              </div>
              <div className="text-[11px] font-medium text-[#655E7A] mt-0.5">{t('Followers')}</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1 border-t border-[#EFEBF7]">
            {[
              ['Stories', p.Story],
              ['Posts', p.Post],
              ['Reels', p.Reel],
            ].map(([label, val]) => (
              <div key={String(label)} className={`py-1 ${Number(val) === 0 ? 'opacity-40' : ''}`}>
                <div className="text-sm font-extrabold text-[#1D1630] tabular-nums">{val}</div>
                <div className="text-[11px] font-semibold text-[#655E7A]">{t(String(label))}</div>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 mt-auto">
            <div>
              <div className="flex justify-between text-[11px] font-semibold text-[#655E7A] mb-1">
                <span>
                  {t('Share of all')} {fmtNum(LA.total_media)}
                </span>
                <span className="tabular-nums text-[#1D1630]">{Math.round(p.sh)}%</span>
              </div>
              <ProgressBar pct={p.sh} tone="orange" height="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-[11px] font-semibold text-[#655E7A] mb-1">
                <span>{t('Followers vs. largest platform')}</span>
                <span className="tabular-nums text-[#1D1630]">{fmtCompact(p.fol)}</span>
              </div>
              <ProgressBar pct={(p.fol / maxFollowers) * 100} tone="plum" height="h-2" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const ContentTile: React.FC<{
  item: ContentItem;
  creator: Influencer;
  itemIndex: number;
}> = ({ item, creator, itemIndex }) => {
  const { openModal } = useApp();
  const [failed, setFailed] = useState(false);
  const thumb = thumbUrlOf(item);
  const avatar = avatarUrlOf(creator);

  return (
    <button
      type="button"
      onClick={() => openModal({ type: 'pfView', infId: creator.id, itemIndex })}
      className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-[#2A1A4D] text-white text-left cursor-pointer border border-[#E6E1F0] focus-visible:ring-2 focus-visible:ring-[#52358C]"
      aria-label={`${PLATFORM_NAMES[item.pl]} ${item.type} by ${creator.name}`}
    >
      {thumb && !failed ? (
        <img
          src={thumb}
          alt={`${creator.name} ${item.type}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 bg-[#381F68]">
          {avatar && (
            <img
              src={avatar}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover blur-lg opacity-50 scale-110"
            />
          )}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center">
            <span
              className={`w-8 h-8 rounded-full grid place-items-center mb-1.5 ${platformBgClass(item.pl)}`}
            >
              <PlatformIcon code={item.pl} className="w-4 h-4" />
            </span>
            <span className="text-[11px] font-bold leading-tight">{item.type}</span>
          </div>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none" />

      <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-[10.5px] font-bold">
        <span className={`w-3.5 h-3.5 rounded-full grid place-items-center ${platformBgClass(item.pl)}`}>
          <PlatformIcon code={item.pl} className="w-2 h-2" />
        </span>
        {item.type}
      </span>

      <span className="absolute bottom-2 left-2 right-2 flex items-center gap-1 text-[11px] font-bold tabular-nums">
        {item.v > 0 ? (
          <>
            <Eye className="w-3 h-3 shrink-0" />
            {fmtCompact(item.v)}
          </>
        ) : (
          <span>{fmtDateLong(item.d).slice(0, -5)}</span>
        )}
      </span>
    </button>
  );
};

export const InfluencerCard: React.FC<{
  creator: Influencer;
  publicMode?: boolean;
  showDiscoverMetrics?: boolean;
}> = ({ creator, publicMode = false, showDiscoverMetrics = false }) => {
  const { selectedIds, toggleSelect, favIds, toggleFav, compareIds, toggleCompare, navigate } = useApp();
  const [heroFailed, setHeroFailed] = useState(false);

  const isSelected = selectedIds.includes(creator.id);
  const isFav = favIds.includes(creator.id);
  const isComparing = compareIds.includes(creator.id);
  const hero = heroUrlOf(creator);
  const avatar = avatarUrlOf(creator);
  const g = GRADIENTS[creator.gi % GRADIENTS.length];
  const top = isTopPerformer(creator);
  const rising = isNewOnTryGC(creator);

  return (
    <article
      className={`group relative bg-white rounded-2xl border transition-all duration-200 flex flex-col overflow-hidden ${
        isSelected
          ? 'border-[#E8630C] ring-2 ring-[#E8630C]/20 shadow-md'
          : 'border-[#E6E1F0] hover:border-[#C5B7E3] shadow-[0_1px_2px_rgba(29,22,48,0.04)] hover:shadow-lg hover:shadow-[#52358C]/8'
      }`}
    >
      {/* Visual header with measured scrim */}
      <div
        onClick={() => !publicMode && navigate(`/influencer/${creator.id}`)}
        className={`relative h-44 bg-[#2A1A4D] overflow-hidden ${publicMode ? '' : 'cursor-pointer'}`}
      >
        {hero && !heroFailed ? (
          <img
            src={hero}
            alt={creator.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHeroFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : avatar ? (
          <img
            src={avatar}
            alt=""
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover blur-md scale-110 opacity-85"
          />
        ) : (
          <div
            className="w-full h-full"
            style={{ background: `linear-gradient(135deg, ${g[0]}, ${g[1]})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1D1630]/80 via-[#1D1630]/15 to-[#1D1630]/35" />

        {/* Top-left subtle tags */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <ClassTag cls={creator.cls} />
          {top && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#E8630C] text-white text-[11px] font-bold">
              <Award className="w-3 h-3" />
              Top performer
            </span>
          )}
          {!top && rising && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#52358C] text-white text-[11px] font-bold">
              <Sparkles className="w-3 h-3" />
              New on TryGC
            </span>
          )}
        </div>

        {/* Select checkbox */}
        {!publicMode && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleSelect(creator.id);
            }}
            aria-label={isSelected ? `Deselect ${creator.name}` : `Select ${creator.name}`}
            className={`absolute top-3 right-3 w-8 h-8 rounded-lg grid place-items-center border transition-colors cursor-pointer ${
              isSelected
                ? 'bg-[#E8630C] border-[#E8630C] text-white'
                : 'bg-white/90 border-white text-transparent hover:border-[#52358C]'
            }`}
          >
            <Check className="w-4 h-4 stroke-[2.5]" />
          </button>
        )}

        {/* Creator identity row overlaid cleanly over dark scrim */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end gap-3">
          <CreatorAvatar creator={creator} size={56} className="ring-2 ring-white shadow-md" />
          <div className="min-w-0 text-white pb-0.5">
            <h3 className="text-base font-extrabold leading-tight truncate">{creator.name}</h3>
            <p className="text-xs text-white/80 truncate mt-0.5">
              {creator.handle}
              {creator.gender ? ` · ${creator.gender}` : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col gap-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#52358C]">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-[#E8630C]" />
          <span className="truncate">{whereText(creator)}</span>
        </div>

        {/* Platforms */}
        <div className="flex flex-wrap gap-1.5">
          {creator.plats.map(([code, count]) => (
            <PlatformBadge key={code} code={code} count={count} size="sm" />
          ))}
        </div>

        {/* 4-column structured metrics strip */}
        <div className="grid grid-cols-4 gap-1 bg-[#F5F3FA] rounded-xl p-2.5 text-center">
          <div>
            <div className="text-sm font-extrabold text-[#1D1630] tabular-nums">
              {fmtCompact(creator.followers)}
            </div>
            <div className="text-[10.5px] font-medium text-[#655E7A]">Followers</div>
          </div>
          {showDiscoverMetrics ? (
            <>
              <div>
                <div
                  className={`text-sm font-extrabold tabular-nums ${
                    creator.er >= 5 ? 'text-[#158057]' : 'text-[#1D1630]'
                  }`}
                >
                  {erText(creator)}
                </div>
                <div className="text-[10.5px] font-medium text-[#655E7A]">Eng. rate</div>
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#1D1630] tabular-nums">
                  {creator.avgv ? fmtCompact(creator.avgv) : '—'}
                </div>
                <div className="text-[10.5px] font-medium text-[#655E7A]">Views</div>
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#1D1630] tabular-nums">
                  {creator.items.length || '—'}
                </div>
                <div className="text-[10.5px] font-medium text-[#655E7A]">Deliv.</div>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="text-sm font-extrabold text-[#1D1630] tabular-nums">
                  {creator.plats.length}
                </div>
                <div className="text-[10.5px] font-medium text-[#655E7A]">Platforms</div>
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#1D1630] tabular-nums">
                  {creator.items.length || '—'}
                </div>
                <div className="text-[10.5px] font-medium text-[#655E7A]">Coverages</div>
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#1D1630] tabular-nums">
                  {creator.date ? covDate(creator).slice(0, -5) : '—'}
                </div>
                <div className="text-[10.5px] font-medium text-[#655E7A]">Covered</div>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-xs text-[#655E7A] mt-auto">
          <Play className="w-3.5 h-3.5 text-[#E8630C] shrink-0" />
          <span className="truncate">{mixText(creator)}</span>
        </div>
      </div>

      {/* Footer actions */}
      {!publicMode && (
        <div className="px-4 py-3 border-t border-[#EFEBF7] bg-[#FAF9FC]/60 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => navigate(`/influencer/${creator.id}`)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
          >
            <User className="w-3.5 h-3.5" />
            Profile
          </button>
          <button
            type="button"
            onClick={() => navigate(`/similar/${creator.id}`)}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E6E1F0] bg-white hover:border-[#9C85D6] hover:bg-[#F3EEFB] text-[#3A3350] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#52358C]" />
            Similar
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(creator.id)}
            title={isComparing ? 'Remove from compare' : 'Add to compare'}
            className={`w-8 h-8 rounded-lg border grid place-items-center transition-colors shrink-0 cursor-pointer ${
              isComparing
                ? 'bg-[#52358C] border-[#52358C] text-white'
                : 'bg-white border-[#E6E1F0] text-[#655E7A] hover:border-[#9C85D6] hover:text-[#52358C]'
            }`}
          >
            <GitCompareArrows className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => toggleFav(creator.id)}
            title={isFav ? 'Remove from favourites' : 'Add to favourites'}
            className={`w-8 h-8 rounded-lg border grid place-items-center transition-colors shrink-0 cursor-pointer ${
              isFav
                ? 'bg-[#FFF4EC] border-[#FFD9BF] text-[#E8630C]'
                : 'bg-white border-[#E6E1F0] text-[#655E7A] hover:border-[#FFD9BF] hover:text-[#E8630C]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-[#E8630C]' : ''}`} />
          </button>
        </div>
      )}
    </article>
  );
};

export const InfluencerCollection: React.FC<{
  creators: Influencer[];
  label: string;
  note?: string;
  initialLimit?: number;
  cols?: 3 | 4;
  showCsv?: boolean;
  publicMode?: boolean;
  showDiscoverMetrics?: boolean;
  emptyMessage?: string;
  extraControls?: React.ReactNode;
}> = ({
  creators,
  label,
  note,
  initialLimit = 12,
  cols = 3,
  showCsv = false,
  publicMode = false,
  showDiscoverMetrics = false,
  emptyMessage = 'No influencers here yet.',
  extraControls,
}) => {
  const { selectedIds, toggleSelect, compareIds, toggleCompare, navigate, openModal, toast } = useApp();
  const [view, setView] = useState<'cards' | 'list'>('cards');
  const [limit, setLimit] = useState(initialLimit);

  const visible = creators.slice(0, limit);
  const gridCols =
    cols === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="text-sm text-[#655E7A]">
          <span className="font-extrabold text-[#1D1630] tabular-nums">{fmtNum(creators.length)}</span>{' '}
          influencer{creators.length === 1 ? '' : 's'}
          {note && <span> · {note}</span>}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="inline-flex p-1 rounded-xl bg-[#F3EEFB] border border-[#E6E1F0]" role="group" aria-label="View mode">
            <button
              type="button"
              onClick={() => setView('cards')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                view === 'cards' ? 'bg-[#52358C] text-white shadow-xs' : 'text-[#655E7A] hover:text-[#1D1630]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Cards
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                view === 'list' ? 'bg-[#52358C] text-white shadow-xs' : 'text-[#655E7A] hover:text-[#1D1630]'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              List
            </button>
          </div>

          {creators.length > 0 && (
            <button
              type="button"
              onClick={() =>
                openModal({
                  type: 'batch',
                  ids: creators.slice(0, 200).map((x) => x.id),
                  sourceLabel: label,
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] hover:bg-[#F3EEFB] text-[#52358C] text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              Batch analysis
            </button>
          )}

          {showCsv && creators.length > 0 && (
            <button
              type="button"
              onClick={() => {
                exportInfluencersCsv(creators.map((x) => x.id));
                toast(`CSV exported · ${creators.length} rows.`);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-[#3A3350] text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              CSV
            </button>
          )}

          {extraControls}
        </div>
      </div>

      {/* Content */}
      {!creators.length ? (
        <div className="bg-white border border-[#E6E1F0] rounded-2xl p-12 text-center">
          <p className="text-base font-bold text-[#1D1630]">{emptyMessage}</p>
        </div>
      ) : view === 'cards' ? (
        <div className={`grid ${gridCols} gap-4`}>
          {visible.map((c) => (
            <InfluencerCard
              key={c.id}
              creator={c}
              publicMode={publicMode}
              showDiscoverMetrics={showDiscoverMetrics}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-[#E6E1F0] rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(29,22,48,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="border-b border-[#E6E1F0] bg-[#FAF9FC] text-[11px] font-bold uppercase tracking-wider text-[#655E7A]">
                  {!publicMode && <th className="py-3 pl-4 w-10"></th>}
                  <th className="py-3 px-4">Influencer</th>
                  <th className="py-3 px-3">Class</th>
                  <th className="py-3 px-3">Platforms</th>
                  <th className="py-3 px-3 text-right">Followers</th>
                  <th className="py-3 px-3 text-right">Eng.</th>
                  <th className="py-3 px-3 text-right">Views</th>
                  <th className="py-3 px-3 text-right">Deliv.</th>
                  <th className="py-3 px-3">Covered</th>
                  {!publicMode && <th className="py-3 px-4 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEBF7] text-sm">
                {visible.map((x) => {
                  const sel = selectedIds.includes(x.id);
                  const cmp = compareIds.includes(x.id);
                  return (
                    <tr
                      key={x.id}
                      className={`transition-colors ${sel ? 'bg-[#FFF4EC]/60' : 'hover:bg-[#FAF9FC]'}`}
                    >
                      {!publicMode && (
                        <td className="py-3 pl-4">
                          <button
                            type="button"
                            onClick={() => toggleSelect(x.id)}
                            aria-label={`Select ${x.name}`}
                            className={`w-5 h-5 rounded-md border grid place-items-center transition-colors cursor-pointer ${
                              sel
                                ? 'bg-[#E8630C] border-[#E8630C] text-white'
                                : 'border-[#CFC5E2] bg-white text-transparent hover:border-[#52358C]'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </button>
                        </td>
                      )}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3 min-w-[200px]">
                          <CreatorAvatar creator={x} size={40} />
                          <div className="min-w-0">
                            {publicMode ? (
                              <span className="font-bold text-[#1D1630] block truncate">{x.name}</span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => navigate(`/influencer/${x.id}`)}
                                className="font-bold text-[#1D1630] hover:text-[#52358C] text-left block truncate cursor-pointer"
                              >
                                {x.name}
                              </button>
                            )}
                            <span className="text-xs text-[#655E7A] block truncate">
                              {x.handle} · {whereText(x)}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <ClassTag cls={x.cls} />
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex flex-wrap gap-1">
                          {x.plats.map(([code, n]) => (
                            <PlatformBadge key={code} code={code} count={n} size="sm" />
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right font-bold tabular-nums text-[#1D1630]">
                        {fmtCompact(x.followers)}
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums text-[#3A3350]">{erText(x)}</td>
                      <td className="py-3 px-3 text-right tabular-nums text-[#3A3350]">
                        {x.avgv ? fmtCompact(x.avgv) : '—'}
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums text-[#3A3350]">
                        {x.items.length || '—'}
                      </td>
                      <td className="py-3 px-3 text-xs text-[#655E7A] whitespace-nowrap">{covDate(x)}</td>
                      {!publicMode && (
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => navigate(`/influencer/${x.id}`)}
                              className="px-2.5 py-1 rounded-lg text-xs font-bold text-[#52358C] hover:bg-[#F3EEFB] cursor-pointer"
                            >
                              Profile
                            </button>
                            <button
                              type="button"
                              onClick={() => navigate(`/similar/${x.id}`)}
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#655E7A] hover:bg-[#F5F3FA] hover:text-[#1D1630] cursor-pointer"
                            >
                              Similar
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleCompare(x.id)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                                cmp
                                  ? 'bg-[#F3EEFB] text-[#52358C]'
                                  : 'text-[#655E7A] hover:bg-[#F5F3FA] hover:text-[#1D1630]'
                              }`}
                            >
                              {cmp ? 'Comparing' : 'Compare'}
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {creators.length > limit && (
        <div className="flex justify-center mt-5">
          <button
            type="button"
            onClick={() => setLimit((l) => l + 24)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] hover:bg-[#F3EEFB] text-sm font-bold text-[#52358C] transition-colors cursor-pointer"
          >
            <span>Show {Math.min(24, creators.length - limit)} more</span>
            <span className="text-xs font-medium text-[#655E7A] tabular-nums">
              ({creators.length - limit} left)
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export const RiyadhMapSVG: React.FC<{
  radiusKm?: number;
  branches?: { name: string; x: number; y: number; status: string }[];
  height?: number;
}> = ({ radiusKm, branches = [], height = 340 }) => {
  const W = 600;
  const H = height;
  const cx = W * 0.52;
  const cy = H * 0.48;
  const scale = (H * 0.4) / 100;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full block bg-[#EFEFF5]" preserveAspectRatio="xMidYMid slice">
      <rect width={W} height={H} fill="#F2F0F7" />
      {Array.from({ length: 28 }).map((_, i) => (
        <rect
          key={i}
          x={(i * 97) % 560}
          y={(i * 61) % Math.max(40, H - 30)}
          width={28 + ((i * 13) % 44)}
          height={16 + ((i * 7) % 24)}
          rx="4"
          fill="#E4E0EE"
        />
      ))}
      <path
        d={`M0 ${H * 0.25} L${W} ${H * 0.34} M0 ${H * 0.72} L${W} ${H * 0.61} M150 0 L205 ${H} M430 0 L385 ${H} M0 ${H * 0.5} Q300 ${H * 0.38} ${W} ${H * 0.53}`}
        stroke="#FFFFFF"
        strokeWidth="10"
        fill="none"
      />
      {radiusKm !== undefined && (
        <>
          <circle
            cx={cx}
            cy={cy}
            r={Math.min(H * 0.45, Math.max(24, radiusKm * scale))}
            fill="rgba(82,53,140,0.12)"
            stroke="#52358C"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <g transform={`translate(${cx - 12},${cy - 30})`}>
            <path
              d="M12 30s10-8.5 10-18a10 10 0 1 0-20 0c0 9.5 10 18 10 18z"
              fill="#E8630C"
            />
            <circle cx="12" cy="12" r="4" fill="#fff" />
          </g>
        </>
      )}
      {branches.map((b, idx) => {
        const bx = (W * b.x) / 100;
        const by = (H * b.y) / 100;
        return (
          <g key={idx}>
            <g transform={`translate(${bx - 14},${by - 36})`}>
              <path
                d="M14 36s12-10 12-21a12 12 0 1 0-24 0c0 11 12 21 12 21z"
                fill={b.status === 'Open' ? '#52358C' : '#E8630C'}
              />
              <circle cx="14" cy="15" r="5" fill="#fff" />
            </g>
            <text
              x={bx + 16}
              y={by - 18}
              fontSize="13"
              fontWeight="700"
              fill="#1D1630"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="4"
            >
              {b.name}
            </text>
          </g>
        );
      })}
      <rect x={W - 146} y={H - 34} width="132" height="22" rx="6" fill="rgba(255,255,255,0.9)" />
      <text x={W - 80} y={H - 19} textAnchor="middle" fontSize="11" fontWeight="600" fill="#655E7A">
        Riyadh · Saudi Arabia
      </text>
    </svg>
  );
};
