import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  ExternalLink,
  Eye,
  Flag,
  Globe,
  Info,
  LayoutGrid,
  List,
  Lock,
  MapPin,
  Play,
  RefreshCw,
  Search,
  Share2,
  SlidersHorizontal,
  Star,
  Store,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import {
  BrandAvatar,
  CreatorAvatar,
  platformBgClass,
  PlatformIcon,
  StatusLabel,
  TryGCLogo,
} from '../components/PlatformGlyph';
import {
  DailyVisitsChart,
  InfluencerCollection,
  PageHeader,
  PlatformDeliveryGrid,
  ProgressBar,
  RingGauge,
} from '../components/SharedUI';
import {
  AR_TRANSLATIONS,
  avatarUrlOf,
  BRAND,
  BY_ID,
  campTitle,
  ContentType,
  covDate,
  fmtCompact,
  fmtDateLong,
  fmtNum,
  getPlatformDeliveryStats,
  IMG_MAP,
  LA,
  LC,
  LIVE,
  mixText,
  PLATFORM_NAMES,
  PlatformCode,
  REPORT_INFLUENCERS,
  thumbUrlOf,
} from '../data/trygcData';
import { useApp } from '../context/AppContext';

export const ReportsHubPage: React.FC = () => {
  const { reportShares, navigate, openModal, startWizard } = useApp();
  const share = reportShares[String(LC.id)] || { on: true, exp: '30 days', hideFol: false };
  const pct = Math.round((LA.achieved_influencers / LC.target.target_total) * 100);

  return (
    <AppShell>
      <PageHeader
        title="Reports"
        subtitle="Executive, client-ready reports in English and Arabic with verified creator coverage."
      />

      <div className="bg-white border border-[#E6E1F0] rounded-2xl p-6 shadow-[0_1px_2px_rgba(29,22,48,0.04)] space-y-5 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <BrandAvatar size={52} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusLabel status="Completed" />
                <span className="text-xs font-bold text-[#655E7A]">Campaign #{LC.id}</span>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                    share.on ? 'bg-[#E7F7F0] text-[#158057]' : 'bg-[#F1EFF5] text-[#655E7A]'
                  }`}
                >
                  {share.on ? 'Public link active' : 'Public link off'}
                </span>
              </div>
              <h2 className="text-xl font-extrabold text-[#1D1630] mt-1">{campTitle(LC.name)}</h2>
              <p className="text-xs text-[#655E7A] mt-0.5">
                {fmtDateLong(LC.start)} – {fmtDateLong(LC.end)} · Ar Rabi, Riyadh · {LC.type}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate(`/report/${LC.id}`)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer"
            >
              Open report
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => openModal({ type: 'rpShare', campId: String(LC.id) })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#1D1630] cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-[#52358C]" />
              Share
            </button>
            <button
              type="button"
              onClick={() =>
                openModal({
                  type: 'rpExport',
                  campId: String(LC.id),
                  filteredIds: REPORT_INFLUENCERS.map((x) => x.id),
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#1D1630] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
            <button
              type="button"
              onClick={() => navigate(`/share/${LC.id}/public-view`)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#52358C] cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Public view
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold tabular-nums">
            <span className="text-[#655E7A]">
              Target achievement ({LA.achieved_influencers} of {LC.target.target_total} influencers)
            </span>
            <span className="text-[#1D1630]">{pct}%</span>
          </div>
          <ProgressBar pct={pct} tone="plum" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 pt-2 border-t border-[#EFEBF7]">
          {[
            ['Influencers', String(LA.achieved_influencers)],
            ['Followers', fmtCompact(LA.total_followers)],
            ['Coverages', fmtNum(LA.total_media)],
            ['Stories', fmtNum(LA.stories)],
            ['Posts', fmtNum(LA.posts)],
            ['Reels', fmtNum(LA.reels)],
            ['Visits', String(LIVE.branches[0]?.count || 111)],
          ].map(([k, v]) => (
            <div key={k} className="bg-[#FAF9FC] rounded-xl p-3">
              <div className="text-[11px] font-semibold text-[#655E7A]">{k}</div>
              <div className="text-base font-extrabold text-[#1D1630] tabular-nums mt-0.5">{v}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#F3EEFB] border border-[#DCD2F2] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-extrabold text-[#1D1630]">Ready for your next campaign report?</h3>
          <p className="text-xs text-[#655E7A] mt-0.5">
            Every new campaign automatically generates a live bilingual report as soon as creators
            check in.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            startWizard();
            navigate('/create/1');
          }}
          className="px-4 py-2.5 rounded-xl bg-[#E8630C] hover:bg-[#C2410C] text-white text-xs font-bold shrink-0 cursor-pointer"
        >
          Create campaign
        </button>
      </div>
    </AppShell>
  );
};

interface ReportFilterState {
  plat: 'all' | PlatformCode;
  gender: 'all' | 'Male' | 'Female';
  ctype: 'all' | ContentType;
}

export const CampaignReportPage: React.FC<{ campId?: string; publicMode?: boolean }> = ({
  campId,
  publicMode = false,
}) => {
  const {
    campaignRatings,
    setCampaignRating,
    creatorRatings,
    reportShares,
    navigate,
    openModal,
    toast,
  } = useApp();

  const cid = campId || String(LC.id);
  const share = reportShares[cid] || { on: true, exp: '30 days', hideFol: false };

  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [activeSec, setActiveSec] = useState('rp-summary');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [rpFilter, setRpFilter] = useState<ReportFilterState>({
    plat: 'all',
    gender: 'all',
    ctype: 'all',
  });
  const [showVisDrawer, setShowVisDrawer] = useState(false);

  const [infSearch, setInfSearch] = useState('');
  const [infSort, setInfSort] = useState<'views' | 'followers' | 'content'>('views');
  const [topPl, setTopPl] = useState<'all' | 'tt' | 'ig'>('all');

  const [covSearch, setCovSearch] = useState('');
  const [covPl, setCovPl] = useState<'all' | 'sc' | 'ig' | 'tt'>('all');
  const [covType, setCovType] = useState<'all' | ContentType>('all');
  const [covView, setCovView] = useState<'cards' | 'list'>('cards');
  const [covLimit, setCovLimit] = useState(12);

  const isAr = lang === 'ar';
  const t = (s: string) => (isAr ? AR_TRANSLATIONS[s] || s : s);

  const platStats = useMemo(() => getPlatformDeliveryStats(), []);
  const platByCode = useMemo(
    () => Object.fromEntries(platStats.map((p) => [p.k, p])),
    [platStats]
  );

  const hasFilter =
    rpFilter.plat !== 'all' || rpFilter.gender !== 'all' || rpFilter.ctype !== 'all';

  const filteredCreators = useMemo(() => {
    return REPORT_INFLUENCERS.filter((x) => {
      if (rpFilter.gender !== 'all' && x.gender !== rpFilter.gender) return false;
      if (rpFilter.plat !== 'all' && !x.items.some((it) => it.pl === rpFilter.plat)) return false;
      if (rpFilter.ctype !== 'all' && !x.items.some((it) => it.type === rpFilter.ctype)) {
        return false;
      }
      return true;
    });
  }, [rpFilter]);

  const metrics = useMemo(() => {
    if (!hasFilter) {
      return {
        n: LA.achieved_influencers,
        males: LA.males,
        females: LA.females,
        fol: LA.total_followers,
        folc: LA.total_followers_per_channels,
        reach: LA.reach,
        imp: LA.impressions,
        v: LA.views,
        l: LA.likes,
        c: LA.comments,
        s: LA.shares,
        sv: LA.saves,
        Story: LA.stories,
        Post: LA.posts,
        Reel: LA.reels,
        media: LA.total_media,
      };
    }
    let Story = 0;
    let Post = 0;
    let Reel = 0;
    let v = 0;
    let l = 0;
    let c = 0;
    let s = 0;
    let fol = 0;
    let males = 0;
    let females = 0;
    filteredCreators.forEach((x) => {
      fol += x.followers;
      if (x.gender === 'Male') males++;
      if (x.gender === 'Female') females++;
      x.items.forEach((it) => {
        if (rpFilter.plat !== 'all' && it.pl !== rpFilter.plat) return;
        if (rpFilter.ctype !== 'all' && it.type !== rpFilter.ctype) return;
        if (it.type === 'Story') Story++;
        if (it.type === 'Post') Post++;
        if (it.type === 'Reel') Reel++;
        v += it.v;
        l += it.l;
        c += it.c;
        s += it.s;
      });
    });
    const ratio = filteredCreators.length / Math.max(1, LA.achieved_influencers);
    return {
      n: filteredCreators.length,
      males,
      females,
      fol,
      folc: Math.round(fol * 0.72),
      reach: Math.round(LA.reach * ratio),
      imp: Math.round(LA.impressions * ratio),
      v,
      l,
      c,
      s,
      sv: Math.round(LA.saves * ratio),
      Story,
      Post,
      Reel,
      media: Story + Post + Reel,
    };
  }, [hasFilter, filteredCreators, rpFilter]);

  const displayedInfluencers = useMemo(() => {
    const q = infSearch.trim().toLowerCase();
    const list = filteredCreators.filter(
      (x) => !q || x.name.toLowerCase().includes(q) || x.handle.toLowerCase().includes(q)
    );
    return [...list].sort((a, b) => {
      if (infSort === 'followers') return b.followers - a.followers;
      if (infSort === 'content') return b.items.length - a.items.length;
      return b.avgv - a.avgv || b.followers - a.followers;
    });
  }, [filteredCreators, infSearch, infSort]);

  const topItems = useMemo(() => {
    return LIVE.top.filter((item) => {
      if (topPl === 'tt') return item.pl === 'tiktok';
      if (topPl === 'ig') return item.pl === 'instagram';
      return true;
    });
  }, [topPl]);

  const coverageCreators = useMemo(() => {
    const q = covSearch.trim().toLowerCase();
    return filteredCreators
      .map((c) => {
        const matchedItems = c.items
          .map((it, origIdx) => ({ it, origIdx }))
          .filter(({ it }) => {
            if (covPl !== 'all' && it.pl !== covPl) return false;
            if (covType !== 'all' && it.type !== covType) return false;
            return true;
          });
        return { creator: c, matchedItems };
      })
      .filter(({ creator, matchedItems }) => {
        if (!matchedItems.length) return false;
        if (q && !creator.name.toLowerCase().includes(q) && !creator.handle.toLowerCase().includes(q)) {
          return false;
        }
        return true;
      });
  }, [filteredCreators, covSearch, covPl, covType]);

  const jumpTo = (id: string) => {
    setActiveSec(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const myRating = campaignRatings[cid] || 0;
  const achPct = Math.round((metrics.n / LC.target.target_total) * 100);
  const mostFollowed = [...REPORT_INFLUENCERS].sort((a, b) => b.followers - a.followers)[0];
  const mostCoverages = [...REPORT_INFLUENCERS].sort((a, b) => b.items.length - a.items.length)[0];
  const topPlatCov = [...platStats].sort((a, b) => b.t - a.t)[0];
  const topPlatCr = [...platStats].sort((a, b) => b.cr - a.cr)[0];

  const verifiedVisits = LIVE.branches[0]?.count || 111;
  const verifiedPct = Math.round((verifiedVisits / Math.max(1, metrics.n)) * 100);
  const avgCov = (metrics.media / Math.max(1, metrics.n)).toFixed(1);

  const ttFol = platByCode.tt?.fol || 0;
  const igFol = platByCode.ig?.fol || 0;
  const scFol = platByCode.sc?.fol || 0;
  const sumPlatFol = Math.max(1, ttFol + igFol + scFol);

  const storyShare = (metrics.Story / Math.max(1, metrics.media)) * 100;
  const postShare = (metrics.Post / Math.max(1, metrics.media)) * 100;
  const reelShare = (metrics.Reel / Math.max(1, metrics.media)) * 100;

  if (publicMode && !share.on) {
    return (
      <div className="min-h-screen bg-[#FAF9FC] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-[#E6E1F0] rounded-2xl p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-[#F3EEFB] text-[#52358C] grid place-items-center mx-auto mb-3">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-lg font-extrabold text-[#1D1630]">This shared report link is turned off</h1>
          <p className="text-xs text-[#655E7A] mt-1.5">
            The brand owner disabled public access for Campaign #{cid}.
          </p>
          <button
            type="button"
            onClick={() => navigate(`/report/${cid}`)}
            className="mt-5 px-4 py-2.5 rounded-xl bg-[#52358C] text-white text-xs font-bold cursor-pointer"
          >
            Back to client workspace
          </button>
        </div>
      </div>
    );
  }

  const switchLang = (next: 'en' | 'ar') => {
    setLang(next);
    toast(next === 'ar' ? 'تم التبديل إلى العربية' : 'Switched to English', 'ok');
  };

  const content = (
    <div dir={isAr ? 'rtl' : 'ltr'} className={isAr ? 'font-ar' : ''}>
      {/* Top Breadcrumb + Action Controls Bar (above Hero, matching Image 2) */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 no-print">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#655E7A]">
          {!publicMode && (
            <>
              <button
                type="button"
                onClick={() => navigate('/reports')}
                className="inline-flex items-center gap-1 text-[#52358C] hover:underline font-bold cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {t('Reports')}
              </button>
              <span className="text-[#C5BCD9]">/</span>
            </>
          )}
          <span className="text-[#655E7A]">{campTitle(LC.name)}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowFilterModal(true)}
            className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
              hasFilter
                ? 'bg-[#FFF4EC] border-[#E8630C] text-[#C2410C]'
                : 'bg-white border-[#E6E1F0] text-[#52358C] hover:border-[#9C85D6]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {t('Filter')}
          </button>

          <div className="inline-flex p-0.5 rounded-xl bg-[#F3EEFB] border border-[#E6E1F0]">
            <button
              type="button"
              onClick={() => switchLang('en')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                lang === 'en' ? 'bg-white text-[#52358C] shadow-xs' : 'text-[#655E7A]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => switchLang('ar')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                lang === 'ar' ? 'bg-white text-[#52358C] shadow-xs' : 'text-[#655E7A]'
              }`}
            >
              العربية
            </button>
          </div>

          {!publicMode && (
            <>
              <button
                type="button"
                onClick={() => openModal({ type: 'rpShare', campId: cid })}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#52358C] cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                {t('Share')}
              </button>
              <button
                type="button"
                onClick={() =>
                  openModal({
                    type: 'rpExport',
                    campId: cid,
                    filteredIds: filteredCreators.map((x) => x.id),
                  })
                }
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                {t('Export')}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Active Report Filter Chips */}
      {hasFilter && (
        <div className="mb-4 flex flex-wrap items-center gap-2 bg-[#FFF4EC] border border-[#FFD9BF] rounded-xl px-4 py-2.5 text-xs">
          <span className="font-bold text-[#C2410C]">Filtered view:</span>
          {rpFilter.plat !== 'all' && (
            <button
              type="button"
              onClick={() => setRpFilter((f) => ({ ...f, plat: 'all' }))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#FFD9BF] font-bold text-[#1D1630] cursor-pointer"
            >
              {PLATFORM_NAMES[rpFilter.plat]}
              <X className="w-3 h-3" />
            </button>
          )}
          {rpFilter.gender !== 'all' && (
            <button
              type="button"
              onClick={() => setRpFilter((f) => ({ ...f, gender: 'all' }))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#FFD9BF] font-bold text-[#1D1630] cursor-pointer"
            >
              {rpFilter.gender}
              <X className="w-3 h-3" />
            </button>
          )}
          {rpFilter.ctype !== 'all' && (
            <button
              type="button"
              onClick={() => setRpFilter((f) => ({ ...f, ctype: 'all' }))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#FFD9BF] font-bold text-[#1D1630] cursor-pointer"
            >
              {rpFilter.ctype}
              <X className="w-3 h-3" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setRpFilter({ plat: 'all', gender: 'all', ctype: 'all' })}
            className="font-bold text-[#E8630C] hover:underline ml-auto cursor-pointer"
          >
            Reset
          </button>
        </div>
      )}

      <div className="space-y-6">
        {/* REPORT HERO (matching Image 2) */}
        <section className="rounded-2xl bg-gradient-to-br from-[#381F68] via-[#52358C] to-[#6B4BA8] p-6 sm:p-7 text-white shadow-md">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 min-w-0">
              <div className="flex items-center gap-3.5 shrink-0">
                <BrandAvatar size={64} className="rounded-2xl ring-2 ring-white/85 shadow-lg" />
                <div>
                  <div className="text-sm font-extrabold">{BRAND.name}</div>
                  <div className="text-xs text-white/75">{BRAND.handle}</div>
                </div>
              </div>

              <div className="min-w-0 space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#F28B45]">
                  {t('Campaign report')}
                  {publicMode ? ` · ${t('shared view')}` : ''}
                </div>
                <h1 className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-tight">
                  {campTitle(LC.name)}
                </h1>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/85">
                  <span className="inline-flex items-center gap-1.5">
                    <Flag className="w-3.5 h-3.5 text-white/70" />
                    {t('Visit campaign')} · {LC.tier.toUpperCase()}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-white/70" />
                    {t('Riyadh, Saudi Arabia')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-white/70" />
                    {fmtDateLong(LC.start)} – {fmtDateLong(LC.end)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Store className="w-3.5 h-3.5 text-white/70" />
                    Ar Rabi · {t('1 branch')}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <span className="inline-flex items-center gap-1.5 text-xs text-white/80 mr-1">
                    <Clock className="w-3.5 h-3.5 text-white/70" />
                    {t('Visit hours')} {LC.from} – {LC.to}
                  </span>
                  {(['ig', 'tt', 'sc'] as PlatformCode[]).map((code) => (
                    <span
                      key={code}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/14 border border-white/20 text-[11px] font-bold"
                    >
                      <span
                        className={`w-4 h-4 rounded-full grid place-items-center ${platformBgClass(code)}`}
                      >
                        <PlatformIcon code={code} className="w-2.5 h-2.5" />
                      </span>
                      {t(PLATFORM_NAMES[code])}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Status + Rating */}
            <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#158057] text-xs font-extrabold shadow-xs w-fit">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {t('Completed')}
              </span>
              <div className="inline-flex items-center gap-1.5 text-[11.5px] text-white/80">
                <RefreshCw className="w-3 h-3" />
                {t('Final report · campaign ended')} {fmtDateLong(LC.end)}
              </div>
              {!publicMode && (
                <div className="bg-white/12 border border-white/20 rounded-xl px-4 py-2.5 backdrop-blur-xs">
                  <div className="text-[11px] font-semibold text-white/85 mb-1.5 text-center">
                    {t('Your rating of this campaign')}
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setCampaignRating(cid, s)}
                        aria-label={`Rate ${s} stars`}
                        className="p-0.5 cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            s <= myRating
                              ? 'fill-[#FFB800] text-[#FFB800]'
                              : 'fill-white/25 text-white/40 hover:text-white/80'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Horizontal Section Jump Bar */}
        <nav
          aria-label="Report sections"
          className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-[#E6E1F0] sticky top-16 z-20 bg-[#FAF9FC]/95 backdrop-blur-sm pt-2 no-print"
        >
          {[
            ['rp-summary', 'Summary'],
            ['rp-overview', 'Overview'],
            ['rp-locations', 'Locations'],
            ['rp-platforms', 'Platforms'],
            ['rp-influencers', 'Influencers'],
            ['rp-top', 'Top content'],
            ['rp-coverage', 'Coverage'],
            ['rp-measure', 'How we measure'],
          ].map(([id, lbl]) => {
            const on = activeSec === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => jumpTo(id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  on
                    ? 'bg-[#52358C] text-white shadow-xs'
                    : 'text-[#5A5370] hover:text-[#52358C] hover:bg-[#F3EEFB]'
                }`}
              >
                {t(lbl)}
              </button>
            );
          })}
        </nav>

        {/* SUMMARY SECTION (matching Image 2) */}
        <section id="rp-summary" className="scroll-mt-32 space-y-4">
          <h2 className="text-xl font-extrabold text-[#1D1630]">{t('Summary')}</h2>

          {/* 4-column unified divided summary card */}
          <div className="bg-white border border-[#E6E1F0] rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(29,22,48,0.04)] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#EFEBF7]">
            {/* Col 1: Achieved Ring */}
            <div className="p-5 bg-gradient-to-br from-[#FFF9F4] to-white flex items-center gap-4">
              <RingGauge percent={achPct} label={`${achPct}%`} size={108} tone="orange" />
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#655E7A]">
                  {t('Achieved')}
                </div>
                <div className="text-3xl font-extrabold text-[#1D1630] tabular-nums leading-tight mt-0.5">
                  {metrics.n}{' '}
                  <span className="text-base font-bold text-[#655E7A]">
                    / {LC.target.target_total}
                  </span>
                </div>
                <div className="text-xs text-[#655E7A] mt-1">
                  {LA.missed_influencers} invited did not complete
                </div>
              </div>
            </div>

            {/* Col 2: Total followers */}
            {!(publicMode && share.hideFol) ? (
              <div className="p-5 flex flex-col justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#655E7A]">
                    <Globe className="w-3.5 h-3.5 text-[#E8630C]" />
                    {t('Total followers')}
                  </div>
                  <div className="text-3xl font-extrabold text-[#1D1630] tabular-nums mt-1.5 leading-none">
                    {fmtCompact(metrics.fol)}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {([
                    ['tt', fmtCompact(ttFol)],
                    ['ig', fmtCompact(igFol)],
                    ['sc', fmtCompact(scFol)],
                  ] as [PlatformCode, string][]).map(([code, val]) => (
                    <span
                      key={code}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F5F3FA] border border-[#EAE5F5] text-[11px] font-bold text-[#1D1630] tabular-nums"
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full grid place-items-center ${platformBgClass(code)}`}
                      >
                        <PlatformIcon code={code} className="w-2 h-2" />
                      </span>
                      {val}
                    </span>
                  ))}
                </div>
                <div className="space-y-1.5">
                  <div className="w-full h-2 rounded-full overflow-hidden flex gap-0.5 bg-[#EFEBF7]">
                    <div className="bg-[#52358C] h-full" style={{ width: `${(ttFol / sumPlatFol) * 100}%` }} />
                    <div className="bg-[#9C85D6] h-full" style={{ width: `${(igFol / sumPlatFol) * 100}%` }} />
                    <div className="bg-[#E8630C] h-full" style={{ width: `${Math.max(4, (scFol / sumPlatFol) * 100)}%` }} />
                  </div>
                  <div className="text-xs text-[#655E7A] tabular-nums">
                    Across <strong className="text-[#1D1630]">{metrics.n}</strong> creators ·{' '}
                    {metrics.females} female · {metrics.males} male
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-5 flex items-center justify-center text-xs text-[#655E7A]">
                Follower counts hidden in shared view
              </div>
            )}

            {/* Col 3: Total coverages */}
            <div className="p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#655E7A]">
                  <Play className="w-3.5 h-3.5 text-[#E8630C]" />
                  {t('Total coverages')}
                </div>
                <div className="text-3xl font-extrabold text-[#1D1630] tabular-nums mt-1.5 leading-none">
                  {fmtNum(metrics.media)}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  `${fmtNum(metrics.Story)} ${t('Stories')}`,
                  `${fmtNum(metrics.Post)} ${t('Posts')}`,
                  `${fmtNum(metrics.Reel)} ${t('Reels')}`,
                ].map((txt) => (
                  <span
                    key={txt}
                    className="px-2 py-0.5 rounded-full bg-[#F5F3FA] border border-[#EAE5F5] text-[11px] font-bold text-[#1D1630] tabular-nums"
                  >
                    {txt}
                  </span>
                ))}
              </div>
              <div className="space-y-1.5">
                <div className="w-full h-2 rounded-full overflow-hidden flex gap-0.5 bg-[#EFEBF7]">
                  <div className="bg-[#52358C] h-full" style={{ width: `${storyShare}%` }} />
                  <div className="bg-[#E8630C] h-full" style={{ width: `${postShare}%` }} />
                  <div className="bg-[#9C85D6] h-full" style={{ width: `${Math.max(2, reelShare)}%` }} />
                </div>
                <div className="text-xs text-[#655E7A] tabular-nums">
                  <strong className="text-[#1D1630]">{avgCov}</strong> avg coverages per creator
                </div>
              </div>
            </div>

            {/* Col 4: Branch visits */}
            <div className="p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#655E7A]">
                  <Store className="w-3.5 h-3.5 text-[#E8630C]" />
                  {t('Branch visits')}
                </div>
                <div className="text-3xl font-extrabold text-[#1D1630] tabular-nums mt-1.5 leading-none">
                  {fmtNum(verifiedVisits)}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E7F7F0] text-[#158057] text-[11px] font-bold">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F5F3FA] border border-[#EAE5F5] text-[11px] font-bold text-[#1D1630]">
                  Ar Rabi · Riyadh
                </span>
              </div>
              <div className="space-y-1.5">
                <ProgressBar pct={verifiedPct} tone="orange" height="h-2" />
                <div className="text-xs text-[#655E7A] tabular-nums">
                  <strong className="text-[#1D1630]">{verifiedPct}%</strong> verified · {verifiedVisits}{' '}
                  of {metrics.n} delivered
                </div>
              </div>
            </div>
          </div>

          {/* Narrative + 4 Highlights Card (matching Image 2) */}
          <div className="bg-white border border-[#E6E1F0] rounded-2xl p-6 shadow-[0_1px_2px_rgba(29,22,48,0.04)] space-y-5">
            <p className="text-sm text-[#3A3350] leading-relaxed">
              {isAr ? (
                <>
                  زار <strong className="text-[#1D1630]">{metrics.n} مؤثراً</strong> بإجمالي{' '}
                  <strong className="text-[#1D1630]">{fmtCompact(metrics.fol)} متابع</strong> فرع{' '}
                  {BRAND.name} في الربيع، الرياض بين {fmtDateLong(LC.start)} و{fmtDateLong(LC.end)}،
                  ونشروا <strong className="text-[#1D1630]">{fmtNum(metrics.media)} تغطية</strong> عبر
                  سناب شات وإنستغرام وتيك توك.
                </>
              ) : (
                <>
                  <strong className="text-[#1D1630]">{metrics.n} influencers</strong> with{' '}
                  <strong className="text-[#1D1630]">{fmtCompact(metrics.fol)} combined followers</strong>{' '}
                  visited {BRAND.name} in Ar Rabi, Riyadh between {fmtDateLong(LC.start)} and{' '}
                  {fmtDateLong(LC.end)}, publishing{' '}
                  <strong className="text-[#1D1630]">{fmtNum(metrics.media)} coverages</strong> across
                  Snapchat, Instagram and TikTok.
                </>
              )}
            </p>

            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#655E7A] mb-3">
                {t('Highlights')}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {/* Most followed */}
                <button
                  type="button"
                  onClick={() => !publicMode && navigate(`/influencer/${mostFollowed.id}`)}
                  className="bg-[#FAF9FC] hover:bg-[#F3EEFB] border border-[#EFEBF7] rounded-xl p-3.5 flex items-center gap-3 text-left transition-colors cursor-pointer"
                >
                  <CreatorAvatar creator={mostFollowed} size={42} />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#655E7A]">
                      {t('Most followed')}
                    </div>
                    <div className="text-sm font-extrabold text-[#1D1630] truncate">
                      {mostFollowed.name}
                    </div>
                    <div className="text-xs font-extrabold text-[#E8630C] tabular-nums">
                      {fmtCompact(mostFollowed.followers)} {t('followers')}
                    </div>
                  </div>
                </button>

                {/* Most coverages */}
                <button
                  type="button"
                  onClick={() => !publicMode && navigate(`/influencer/${mostCoverages.id}`)}
                  className="bg-[#FAF9FC] hover:bg-[#F3EEFB] border border-[#EFEBF7] rounded-xl p-3.5 flex items-center gap-3 text-left transition-colors cursor-pointer"
                >
                  <CreatorAvatar creator={mostCoverages} size={42} />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#655E7A]">
                      {t('Most coverages')}
                    </div>
                    <div className="text-sm font-extrabold text-[#1D1630] truncate">
                      {mostCoverages.name}
                    </div>
                    <div className="text-xs font-extrabold text-[#E8630C] tabular-nums">
                      {mostCoverages.items.length} {t('coverages')}
                    </div>
                  </div>
                </button>

                {/* Most coverages by platform */}
                <div className="bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl p-3.5 flex items-center gap-3">
                  <span
                    className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${platformBgClass(topPlatCov.k)}`}
                  >
                    <PlatformIcon code={topPlatCov.k} className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#655E7A]">
                      {t('Most coverages by platform')}
                    </div>
                    <div className="text-sm font-extrabold text-[#1D1630] truncate">
                      {t(topPlatCov.n)}
                    </div>
                    <div className="text-xs font-extrabold text-[#E8630C] tabular-nums">
                      {topPlatCov.t} {t('coverages')} · {topPlatCov.cr} {t('creators')}
                    </div>
                  </div>
                </div>

                {/* Most creators by platform */}
                <div className="bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl p-3.5 flex items-center gap-3">
                  <span
                    className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${platformBgClass(topPlatCr.k)}`}
                  >
                    <PlatformIcon code={topPlatCr.k} className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#655E7A]">
                      {t('Most creators by platform')}
                    </div>
                    <div className="text-sm font-extrabold text-[#1D1630] truncate">
                      {t(topPlatCr.n)}
                    </div>
                    <div className="text-xs font-extrabold text-[#E8630C] tabular-nums">
                      {topPlatCr.cr} {t('creators')} · {fmtCompact(topPlatCr.fol)} {t('followers')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OVERVIEW + COLLAPSIBLE VISIBILITY & ENGAGEMENT */}
        <section id="rp-overview" className="scroll-mt-32 bg-white border border-[#E6E1F0] rounded-2xl p-6 space-y-5">
          <div>
            <h2 className="text-lg font-extrabold text-[#1D1630]">{t('Overview')}</h2>
            <p className="text-xs text-[#655E7A] mt-0.5">
              {t('Delivery')} &amp; {t('Audience')}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              [t('Influencers delivered'), fmtNum(metrics.n)],
              [t('Male / Female'), `${metrics.males} / ${metrics.females}`],
              [t('Stories'), fmtNum(metrics.Story)],
              [t('Posts'), fmtNum(metrics.Post)],
              [t('Reels'), fmtNum(metrics.Reel)],
              [t('Missed'), String(LA.missed_influencers)],
            ].map(([k, v]) => (
              <div key={k} className="bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl p-3.5">
                <div className="text-[11px] font-semibold text-[#655E7A]">{k}</div>
                <div className="text-lg font-extrabold text-[#1D1630] tabular-nums mt-1">{v}</div>
              </div>
            ))}
          </div>

          {/* Collapsible Visibility & Engagement */}
          <div className="border-t border-[#EFEBF7] pt-4">
            <button
              type="button"
              onClick={() => setShowVisDrawer((v) => !v)}
              className="w-full flex items-center justify-between text-left py-1 cursor-pointer group"
            >
              <div>
                <span className="text-sm font-extrabold text-[#1D1630] group-hover:text-[#52358C]">
                  {t('Visibility & engagement')}
                </span>
                <span className="text-xs text-[#655E7A] mx-2">
                  {t('Secondary · views, reach, impressions')}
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
                  [t('Reach'), fmtCompact(metrics.reach)],
                  [t('Impressions'), fmtCompact(metrics.imp)],
                  [t('Views'), fmtCompact(metrics.v)],
                  [t('Likes'), fmtNum(metrics.l)],
                  [t('Comments'), fmtNum(metrics.c)],
                  [t('Shares'), fmtNum(metrics.s)],
                  [t('Saves'), fmtNum(metrics.sv)],
                  [
                    t('Engagement rate'),
                    metrics.v ? (((metrics.l + metrics.c + metrics.s) / metrics.v) * 100).toFixed(2) + '%' : '—',
                  ],
                ].map(([k, v]) => (
                  <div key={k} className="bg-[#F5F3FA] rounded-xl p-3.5">
                    <div className="text-[11px] font-semibold text-[#655E7A]">{k}</div>
                    <div className="text-lg font-extrabold text-[#1D1630] tabular-nums mt-1">{v}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* LOCATIONS */}
        <section id="rp-locations" className="scroll-mt-32 space-y-4">
          <h2 className="text-lg font-extrabold text-[#1D1630]">{t('Locations')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: t('Branches'), rows: LIVE.branches.map((b) => [b.name, b.count, b.percentage]) },
              { title: t('Regions'), rows: LIVE.states.map((s) => [s.name, s.count, s.percentage]) },
              { title: t('Cities'), rows: LIVE.cities.map((c) => [c.name, c.count, c.percentage]) },
              {
                title: t('Nationality'),
                rows: LIVE.nat.slice(0, 4).map((n) => [n.country_name_en, n.influencers_count, n.percentage]),
              },
            ].map((card) => (
              <div key={card.title} className="bg-white border border-[#E6E1F0] rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-extrabold text-[#1D1630]">{card.title}</h3>
                <div className="space-y-2.5">
                  {card.rows.map(([nm, cnt, pct]) => (
                    <div key={String(nm)} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-[#3A3350] truncate">{String(nm)}</span>
                        <span className="font-bold text-[#1D1630] tabular-nums">
                          {Number(cnt)} ({Math.round(Number(pct))}%)
                        </span>
                      </div>
                      <ProgressBar pct={Number(pct)} tone="plum" height="h-1.5" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border border-[#E6E1F0] rounded-2xl p-6">
            <h3 className="text-sm font-extrabold text-[#1D1630] mb-3">
              {t('Verified visits per day')}
            </h3>
            <DailyVisitsChart />
          </div>
        </section>

        {/* PLATFORMS */}
        <section id="rp-platforms" className="scroll-mt-32 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-extrabold text-[#1D1630]">{t('Delivery by platform')}</h2>
            <p className="text-xs font-semibold text-[#655E7A]">
              {t('Creators, content and followers per platform')}
            </p>
          </div>
          <PlatformDeliveryGrid t={t} />
        </section>

        {/* INFLUENCERS */}
        <section id="rp-influencers" className="scroll-mt-32 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-[#1D1630]">{t('Influencers')}</h2>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#655E7A] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={infSearch}
                  onChange={(e) => setInfSearch(e.target.value)}
                  placeholder={t('Search influencer')}
                  className="h-9 pl-8 pr-3 rounded-xl border border-[#E6E1F0] bg-white text-xs focus:outline-none focus:border-[#52358C]"
                />
              </div>
              <select
                value={infSort}
                onChange={(e) => setInfSort(e.target.value as typeof infSort)}
                className="h-9 px-3 rounded-xl border border-[#E6E1F0] bg-white text-xs font-bold text-[#1D1630]"
              >
                <option value="views">{t('Most views')}</option>
                <option value="followers">{t('Most followers')}</option>
                <option value="content">{t('Most content')}</option>
              </select>
            </div>
          </div>
          <InfluencerCollection
            creators={displayedInfluencers}
            label="Campaign #6707 report influencers"
            initialLimit={12}
            cols={3}
            showCsv={!publicMode}
            publicMode={publicMode}
          />
        </section>

        {/* TOP CONTENT */}
        <section id="rp-top" className="scroll-mt-32 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-[#1D1630]">{t('Top content')}</h2>
            <div className="inline-flex p-1 rounded-xl bg-[#F3EEFB] border border-[#E6E1F0]">
              {[
                ['all', t('All')],
                ['tt', t('TikTok')],
                ['ig', t('Instagram')],
              ].map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setTopPl(k as typeof topPl)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    topPl === k ? 'bg-[#52358C] text-white' : 'text-[#655E7A]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {topItems.slice(0, 12).map((item, idx) => {
              const creator = BY_ID[item.inf];
              const thumb = item.th && IMG_MAP[item.th] ? IMG_MAP[item.th] : null;
              const plCode: PlatformCode = item.pl === 'tiktok' ? 'tt' : item.pl === 'instagram' ? 'ig' : 'sc';
              return (
                <button
                  key={`${item.user}-${idx}`}
                  type="button"
                  onClick={() => openModal({ type: 'rpTop', platformFilter: topPl, index: idx })}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#2A1A4D] text-white text-left border border-[#E6E1F0] cursor-pointer"
                >
                  {thumb ? (
                    <img
                      src={thumb}
                      alt={creator?.name || item.user}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#52358C] to-[#E8630C]" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#E8630C] text-[10.5px] font-extrabold tabular-nums">
                    #{idx + 1}
                  </span>
                  <span
                    className={`absolute top-2 right-2 w-6 h-6 rounded-lg grid place-items-center ${platformBgClass(plCode)}`}
                  >
                    <PlatformIcon code={plCode} className="w-3 h-3" />
                  </span>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <div className="text-xs font-extrabold truncate">
                      {creator ? creator.name : '@' + item.user}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-white/85 font-bold tabular-nums mt-0.5">
                      <Eye className="w-3 h-3" />
                      {fmtCompact(item.v)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* R6 COVERAGE GALLERY */}
        <section id="rp-coverage" className="scroll-mt-32 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#1D1630]">{t('Coverage')}</h2>
              <p className="text-xs text-[#655E7A] mt-0.5 tabular-nums">
                {coverageCreators.length} {t('influencers')} ·{' '}
                {coverageCreators.reduce((s, r) => s + r.matchedItems.length, 0)} {t('items')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#655E7A] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={covSearch}
                  onChange={(e) => setCovSearch(e.target.value)}
                  placeholder={t('Search influencer')}
                  className="h-9 pl-8 pr-3 rounded-xl border border-[#E6E1F0] bg-white text-xs focus:outline-none focus:border-[#52358C]"
                />
              </div>

              <div className="inline-flex p-1 rounded-xl bg-[#F3EEFB] border border-[#E6E1F0]">
                {[
                  ['all', t('All')],
                  ['sc', t('Snapchat')],
                  ['ig', t('Instagram')],
                  ['tt', t('TikTok')],
                ].map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setCovPl(k as typeof covPl)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      covPl === k ? 'bg-[#52358C] text-white' : 'text-[#655E7A]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div className="inline-flex p-1 rounded-xl bg-[#F3EEFB] border border-[#E6E1F0]">
                {[
                  ['all', t('All')],
                  ['Story', t('Stories')],
                  ['Post', t('Posts')],
                  ['Reel', t('Reels')],
                ].map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setCovType(k as typeof covType)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      covType === k ? 'bg-[#52358C] text-white' : 'text-[#655E7A]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div className="inline-flex p-1 rounded-xl bg-[#F3EEFB] border border-[#E6E1F0]">
                <button
                  type="button"
                  onClick={() => setCovView('cards')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    covView === 'cards' ? 'bg-[#52358C] text-white' : 'text-[#655E7A]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  {t('Cards')}
                </button>
                <button
                  type="button"
                  onClick={() => setCovView('list')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    covView === 'list' ? 'bg-[#52358C] text-white' : 'text-[#655E7A]'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  {t('List')}
                </button>
              </div>
            </div>
          </div>

          {!coverageCreators.length ? (
            <div className="bg-white border border-[#E6E1F0] rounded-2xl p-12 text-center text-sm font-bold text-[#655E7A]">
              {t('No coverage matches these filters')}
            </div>
          ) : covView === 'cards' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {coverageCreators.slice(0, covLimit).map(({ creator, matchedItems }) => {
                const lead = matchedItems.find((m) => thumbUrlOf(m.it)) || matchedItems[0];
                const leadThumb = thumbUrlOf(lead.it);
                const avatar = avatarUrlOf(creator);
                const rated = creatorRatings[creator.id] || 0;

                return (
                  <article
                    key={creator.id}
                    className="bg-white border border-[#E6E1F0] rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        openModal({ type: 'pfView', infId: creator.id, itemIndex: lead.origIdx })
                      }
                      className="relative h-52 bg-[#2A1A4D] text-white overflow-hidden text-left cursor-pointer group"
                    >
                      {leadThumb ? (
                        <img
                          src={leadThumb}
                          alt={creator.name}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full relative bg-[#381F68]">
                          {avatar && (
                            <img
                              src={avatar}
                              alt=""
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover blur-xl opacity-55 scale-110"
                            />
                          )}
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                            <span
                              className={`w-10 h-10 rounded-xl grid place-items-center mb-2 ${platformBgClass(lead.it.pl)}`}
                            >
                              <PlatformIcon code={lead.it.pl} className="w-5 h-5" />
                            </span>
                            <span className="text-xs font-extrabold">
                              {PLATFORM_NAMES[lead.it.pl]} · {t(lead.it.type)}
                            </span>
                            <span className="text-[11px] text-white/75 mt-0.5">
                              {matchedItems.length} {t('coverages')}
                            </span>
                          </div>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-[11px] font-bold">
                        <span
                          className={`w-4 h-4 rounded grid place-items-center ${platformBgClass(lead.it.pl)}`}
                        >
                          <PlatformIcon code={lead.it.pl} className="w-2.5 h-2.5" />
                        </span>
                        {t(lead.it.type)}
                      </span>
                      <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-white/90 text-[#1D1630] text-[11px] font-extrabold tabular-nums">
                        {matchedItems.length} {t('items')}
                      </span>
                    </button>

                    <div className="p-4 flex-1 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <CreatorAvatar creator={creator} size={40} />
                          <div className="min-w-0">
                            <div className="text-sm font-extrabold text-[#1D1630] truncate">
                              {creator.name}
                            </div>
                            <div className="text-xs text-[#655E7A] truncate">
                              {creator.handle} · {covDate(creator)}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                        {matchedItems.slice(0, 5).map(({ it, origIdx }) => {
                          const th = thumbUrlOf(it);
                          return (
                            <button
                              key={origIdx}
                              type="button"
                              onClick={() =>
                                openModal({ type: 'pfView', infId: creator.id, itemIndex: origIdx })
                              }
                              className="w-11 h-11 rounded-lg overflow-hidden border border-[#E6E1F0] bg-[#F5F3FA] shrink-0 grid place-items-center cursor-pointer hover:border-[#52358C]"
                              title={`${PLATFORM_NAMES[it.pl]} ${it.type}`}
                            >
                              {th ? (
                                <img
                                  src={th}
                                  alt=""
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span
                                  className={`w-6 h-6 rounded-md grid place-items-center ${platformBgClass(it.pl)}`}
                                >
                                  <PlatformIcon code={it.pl} className="w-3 h-3" />
                                </span>
                              )}
                            </button>
                          );
                        })}
                        {matchedItems.length > 5 && (
                          <span className="text-[11px] font-bold text-[#655E7A] px-1.5 tabular-nums">
                            +{matchedItems.length - 5} {t('more')}
                          </span>
                        )}
                      </div>

                      <div className="pt-3 mt-auto border-t border-[#EFEBF7] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            openModal({ type: 'pfView', infId: creator.id, itemIndex: lead.origIdx })
                          }
                          className="text-xs font-bold text-[#52358C] hover:underline cursor-pointer"
                        >
                          {t('View coverage')}
                        </button>
                        {!publicMode && (
                          <button
                            type="button"
                            onClick={() =>
                              openModal({ type: 'rpRate', campId: cid, infId: creator.id })
                            }
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#655E7A] hover:text-[#E8630C] cursor-pointer"
                          >
                            <Star
                              className={`w-3.5 h-3.5 ${
                                rated > 0 ? 'fill-[#FFB800] text-[#FFB800]' : ''
                              }`}
                            />
                            {rated > 0 ? `${rated}/5` : t('Rate')}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-white border border-[#E6E1F0] rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr className="border-b border-[#E6E1F0] bg-[#FAF9FC] text-[11px] font-bold uppercase tracking-wider text-[#655E7A]">
                      <th className="py-3 px-4">{t('Creator')}</th>
                      <th className="py-3 px-3">{t('Deliverables')}</th>
                      <th className="py-3 px-3">{t('Coverage date')}</th>
                      <th className="py-3 px-4 text-right">{t('View')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEBF7] text-sm">
                    {coverageCreators.slice(0, covLimit).map(({ creator, matchedItems }) => (
                      <tr key={creator.id} className="hover:bg-[#FAF9FC]">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <CreatorAvatar creator={creator} size={36} />
                            <div>
                              <div className="font-bold text-[#1D1630]">{creator.name}</div>
                              <div className="text-xs text-[#655E7A]">{creator.handle}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-xs text-[#3A3350]">{mixText(creator)}</td>
                        <td className="py-3 px-3 text-xs text-[#655E7A] tabular-nums">
                          {covDate(creator)}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              openModal({
                                type: 'pfView',
                                infId: creator.id,
                                itemIndex: matchedItems[0].origIdx,
                              })
                            }
                            className="px-3 py-1.5 rounded-lg bg-[#F3EEFB] text-[#52358C] text-xs font-bold cursor-pointer"
                          >
                            {t('View coverage')}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {coverageCreators.length > covLimit && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setCovLimit((l) => l + 12)}
                className="px-5 py-2.5 rounded-xl border border-[#E6E1F0] bg-white hover:bg-[#F3EEFB] text-xs font-bold text-[#52358C] cursor-pointer"
              >
                {t('Show 12 more')} ({coverageCreators.length - covLimit} {t('left')})
              </button>
            </div>
          )}
        </section>

        {/* HOW WE MEASURE */}
        <section id="rp-measure" className="scroll-mt-32 bg-white border border-[#E6E1F0] rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#52358C]" />
            <h2 className="text-base font-extrabold text-[#1D1630]">{t('How we measure')}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {[
              [
                t('Influencers delivered'),
                'Creators who checked in at Ar Rabi branch and published at least one verified deliverable.',
              ],
              [
                t('Combined followers'),
                'Sum of public follower counts across each participating creator’s active social channels.',
              ],
              [
                t('Total coverages'),
                'Every verified Story, Post, and Reel tracked during the campaign window.',
              ],
              [
                t('Views') + ' & ' + t('Engagement rate'),
                'Measured on public TikTok and Instagram posts; Snapchat Stories expire after 24h and do not expose public view counters.',
              ],
            ].map(([k, d]) => (
              <div key={k} className="bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl p-3.5">
                <div className="font-extrabold text-[#1D1630]">{k}</div>
                <p className="text-[#655E7A] mt-1 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-[#EFEBF7] flex flex-wrap items-center justify-between gap-2 text-xs text-[#655E7A]">
            <span>{t('Powered by TryGC')}</span>
            <span>
              {t('Data from the live TryGC report for campaign')} #{LC.id}
            </span>
          </div>
        </section>
      </div>

      {/* Report Filter Modal */}
      {showFilterModal && (
        <div
          className="fixed inset-0 z-50 bg-[#1D1630]/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowFilterModal(false)}
        >
          <div
            className="w-full max-w-md bg-white border border-[#E6E1F0] rounded-2xl shadow-2xl overflow-hidden animate-gc-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#EFEBF7] flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#1D1630]">Filter report metrics</h3>
              <button
                type="button"
                onClick={() => setShowFilterModal(false)}
                className="w-8 h-8 rounded-lg hover:bg-[#F5F3FA] grid place-items-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-2">Platform</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    ['all', 'All'],
                    ['sc', 'Snapchat'],
                    ['ig', 'Instagram'],
                    ['tt', 'TikTok'],
                  ].map(([k, lbl]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setRpFilter((f) => ({ ...f, plat: k as ReportFilterState['plat'] }))}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                        rpFilter.plat === k
                          ? 'bg-[#52358C] border-[#52358C] text-white'
                          : 'bg-white border-[#E6E1F0] text-[#3A3350]'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-2">Gender</label>
                <div className="flex gap-2">
                  {(['all', 'Male', 'Female'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setRpFilter((f) => ({ ...f, gender: g }))}
                      className={`flex-1 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                        rpFilter.gender === g
                          ? 'bg-[#52358C] border-[#52358C] text-white'
                          : 'bg-white border-[#E6E1F0] text-[#3A3350]'
                      }`}
                    >
                      {g === 'all' ? 'All' : g}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-2">Content type</label>
                <div className="flex flex-wrap gap-2">
                  {(['all', 'Story', 'Post', 'Reel'] as const).map((ct) => (
                    <button
                      key={ct}
                      type="button"
                      onClick={() => setRpFilter((f) => ({ ...f, ctype: ct }))}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                        rpFilter.ctype === ct
                          ? 'bg-[#52358C] border-[#52358C] text-white'
                          : 'bg-white border-[#E6E1F0] text-[#3A3350]'
                      }`}
                    >
                      {ct === 'all' ? 'All' : ct}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-[#EFEBF7] bg-[#FAF9FC] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setRpFilter({ plat: 'all', gender: 'all', ctype: 'all' })}
                className="text-xs font-bold text-[#655E7A] cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setShowFilterModal(false)}
                className="px-4 py-2 rounded-xl bg-[#52358C] text-white text-xs font-bold cursor-pointer"
              >
                Apply ({filteredCreators.length} creators)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (publicMode) {
    return (
      <div className="min-h-screen bg-[#FAF9FC]">
        <header className="sticky top-0 z-30 bg-white border-b border-[#E6E1F0] px-4 sm:px-6 h-16 flex items-center justify-between">
          <TryGCLogo onClick={() => navigate('/account')} />
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#52358C] bg-[#F3EEFB] px-3 py-1.5 rounded-xl">
              <Globe className="w-3.5 h-3.5" />
              Shared view · Read only
            </span>
            <button
              type="button"
              onClick={() => navigate(`/report/${cid}`)}
              className="text-xs font-bold text-[#655E7A] hover:text-[#1D1630] cursor-pointer"
            >
              Client view
            </button>
          </div>
        </header>
        <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">{content}</main>
      </div>
    );
  }

  return <AppShell>{content}</AppShell>;
};
