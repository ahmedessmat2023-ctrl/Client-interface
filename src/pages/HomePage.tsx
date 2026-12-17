import React, { useMemo } from 'react';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  FileText,
  Flag,
  Globe,
  Layers,
  MapPin,
  Megaphone,
  Package,
  Play,
  Plus,
  Receipt,
  Search,
  Send,
  Sparkles,
  Store,
  Users,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import {
  BrandAvatar,
  platformBgClass,
  PlatformIcon,
  StatusLabel,
} from '../components/PlatformGlyph';
import {
  DailyVisitsChart,
  InfluencerCollection,
  PlatformDeliveryGrid,
  ProgressBar,
} from '../components/SharedUI';
import {
  BRAND,
  fmtCompact,
  fmtNum,
  getPlatformDeliveryStats,
  INFLUENCERS,
  LA,
  LC,
  LIVE,
  PACKAGE_INFO,
  PlatformCode,
  REPORT_INFLUENCERS,
} from '../data/trygcData';
import { useApp } from '../context/AppContext';

export const HomePage: React.FC = () => {
  const { campaigns, branches, navigate, startWizard } = useApp();

  const usedPct = Math.round((PACKAGE_INFO.used / PACKAGE_INFO.subscribed) * 100);
  const femalePct = Math.round((LA.females / LA.achieved_influencers) * 100);
  const malePct = 100 - femalePct;
  const avgCovPerCreator = (LA.total_media / LA.achieved_influencers).toFixed(1);

  const storiesPct = Math.round((LA.stories / LA.total_media) * 100);
  const postsPct = Math.round((LA.posts / LA.total_media) * 100);
  const reelsPct = Math.round((LA.reels / LA.total_media) * 100);

  const platStats = useMemo(() => getPlatformDeliveryStats(), []);
  const byCode = useMemo(
    () => Object.fromEntries(platStats.map((p) => [p.k, p])),
    [platStats]
  );

  const postCreatorsCount = useMemo(
    () => REPORT_INFLUENCERS.filter((x) => x.mix.Post > 0).length,
    []
  );
  const reelCreatorsCount = useMemo(
    () => REPORT_INFLUENCERS.filter((x) => x.mix.Reel > 0).length,
    []
  );

  const topByFollowers = useMemo(
    () => [...REPORT_INFLUENCERS].sort((a, b) => b.followers - a.followers).slice(0, 6),
    []
  );

  const liveCount = campaigns.filter((c) => c.status === 'Live').length;
  const completedCount = campaigns.filter((c) => c.status === 'Completed').length;
  const verifiedVisits = LIVE.branches[0]?.count || 111;

  const miniPlatformChip = (code: PlatformCode, text: string) => (
    <span
      key={code + text}
      className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#F5F3FA] border border-[#EAE5F5] text-[11px] font-bold text-[#1D1630] tabular-nums whitespace-nowrap"
    >
      <span className={`w-4 h-4 rounded-full grid place-items-center shrink-0 ${platformBgClass(code)}`}>
        <PlatformIcon code={code} className="w-2.5 h-2.5" />
      </span>
      <span>{text}</span>
    </span>
  );

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Executive Brand Hero */}
        <section className="relative rounded-2xl bg-gradient-to-br from-[#381F68] via-[#52358C] to-[#6B4BA8] p-6 sm:p-7 text-white overflow-hidden shadow-md">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#E8630C]/20 blur-3xl"
          />
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <BrandAvatar size={68} className="rounded-2xl ring-2 ring-white/85 shadow-lg" />
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#F28B45]">
                  Good afternoon
                </p>
                <h1 className="text-2xl sm:text-[32px] font-extrabold tracking-tight leading-tight mt-0.5">
                  {BRAND.name}
                </h1>
                <p className="text-sm text-white/85 mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span>{BRAND.handle}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {BRAND.city}, {BRAND.country}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{PACKAGE_INFO.name}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  startWizard();
                  navigate('/create/1');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E8630C] hover:bg-[#CF5408] text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                Create campaign
              </button>
              <button
                type="button"
                onClick={() => navigate('/influencers')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 text-white text-sm font-bold backdrop-blur-xs transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
                Discover influencers
              </button>
            </div>
          </div>
        </section>

        {/* 8-KPI Executive Delivery Grid (2x4) */}
        <section aria-label="Account delivery summary">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 1. Campaigns Run */}
            <div className="bg-white border border-[#E6E1F0] border-t-[3px] border-t-[#52358C] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#F3EEFB] text-[#52358C] grid place-items-center shrink-0">
                  <Megaphone className="w-3.5 h-3.5" />
                </span>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#655E7A]">
                  Campaigns run
                </span>
              </div>
              <div className="text-3xl font-extrabold text-[#1D1630] tabular-nums leading-none">
                {campaigns.length}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E7F7F0] text-[#158057] text-[11px] font-bold tabular-nums">
                  <CheckCircle2 className="w-3 h-3" />
                  {completedCount} Completed
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F1EFF5] text-[#655E7A] text-[11px] font-bold tabular-nums">
                  {liveCount} Live
                </span>
              </div>
              <div className="text-xs text-[#655E7A]">
                {LC.tier.toUpperCase()} {LC.type} · KSA · Oct–Dec 2026
              </div>
            </div>

            {/* 2. Influencers Used */}
            <div className="bg-white border border-[#E6E1F0] border-t-[3px] border-t-[#52358C] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#F3EEFB] text-[#52358C] grid place-items-center shrink-0">
                  <Users className="w-3.5 h-3.5" />
                </span>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#655E7A]">
                  Influencers used
                </span>
              </div>
              <div className="text-3xl font-extrabold text-[#1D1630] tabular-nums leading-none">
                {fmtNum(LA.achieved_influencers)}
              </div>
              <div className="space-y-2">
                <div className="w-full h-2 rounded-full overflow-hidden flex gap-0.5 bg-[#EFEBF7]">
                  <div className="bg-[#52358C] h-full rounded-l-full" style={{ width: `${femalePct}%` }} />
                  <div className="bg-[#E8630C] h-full rounded-r-full" style={{ width: `${malePct}%` }} />
                </div>
                <div className="text-xs text-[#655E7A] tabular-nums">
                  <strong className="text-[#1D1630]">{LA.females}</strong> female ({femalePct}%) ·{' '}
                  <strong className="text-[#1D1630]">{LA.males}</strong> male ({malePct}%)
                </div>
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-bold text-[#158057] tabular-nums">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {verifiedVisits} verified visits
              </div>
            </div>

            {/* 3. Package Quota */}
            <div
              onClick={() => navigate('/billing')}
              className="bg-white border border-[#E6E1F0] border-t-[3px] border-t-[#E8630C] hover:border-[#9C85D6] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-3 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#F3EEFB] text-[#52358C] grid place-items-center shrink-0">
                  <Receipt className="w-3.5 h-3.5" />
                </span>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#655E7A]">
                  Package quota
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <div className="text-2xl font-extrabold text-[#1D1630] tabular-nums leading-none">
                    {PACKAGE_INFO.subscribed}
                  </div>
                  <div className="text-[11px] font-medium text-[#655E7A] mt-1">Subscribed</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-[#1D1630] tabular-nums leading-none">
                    {PACKAGE_INFO.used}
                  </div>
                  <div className="text-[11px] font-medium text-[#655E7A] mt-1">Used</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-[#E8630C] tabular-nums leading-none">
                    {PACKAGE_INFO.remaining}
                  </div>
                  <div className="text-[11px] font-medium text-[#655E7A] mt-1">Left</div>
                </div>
              </div>
              <ProgressBar pct={usedPct} tone="orange" height="h-2" />
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#655E7A] tabular-nums">{usedPct}% used</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF4EC] border border-[#FFD9BF] text-[#C2410C] text-[11px] font-bold">
                  <Calendar className="w-3 h-3" />
                  Expires {PACKAGE_INFO.expires}
                </span>
              </div>
            </div>

            {/* 4. Coverages Delivered */}
            <div className="bg-white border border-[#E6E1F0] border-t-[3px] border-t-[#E8630C] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#F3EEFB] text-[#52358C] grid place-items-center shrink-0">
                  <Play className="w-3.5 h-3.5" />
                </span>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#655E7A]">
                  Coverages delivered
                </span>
              </div>
              <div className="text-3xl font-extrabold text-[#1D1630] tabular-nums leading-none">
                {fmtNum(LA.total_media)}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  `${fmtNum(LA.stories)} Stories`,
                  `${fmtNum(LA.posts)} Posts`,
                  `${fmtNum(LA.reels)} Reels`,
                ].map((txt) => (
                  <span
                    key={txt}
                    className="px-2 py-1 rounded-full bg-[#F5F3FA] border border-[#EAE5F5] text-[11px] font-bold text-[#1D1630] tabular-nums"
                  >
                    {txt}
                  </span>
                ))}
              </div>
              <div className="text-xs text-[#655E7A] tabular-nums">
                <strong className="text-[#1D1630]">{avgCovPerCreator}</strong> avg coverages per creator
              </div>
            </div>

            {/* 5. Total Combined Followers */}
            <div className="bg-white border border-[#E6E1F0] border-t-[3px] border-t-[#E8630C] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#F3EEFB] text-[#52358C] grid place-items-center shrink-0">
                  <Globe className="w-3.5 h-3.5" />
                </span>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#655E7A]">
                  Total combined followers
                </span>
              </div>
              <div className="text-3xl font-extrabold text-[#1D1630] tabular-nums leading-none">
                {fmtCompact(LA.total_followers)}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {miniPlatformChip('tt', fmtCompact(byCode.tt?.fol || 0))}
                {miniPlatformChip('ig', fmtCompact(byCode.ig?.fol || 0))}
                {miniPlatformChip('sc', fmtCompact(byCode.sc?.fol || 0))}
              </div>
              <div className="text-xs text-[#655E7A] tabular-nums">
                Across <strong className="text-[#1D1630]">{LA.achieved_influencers}</strong> creators · 3
                platforms
              </div>
            </div>

            {/* 6. Stories */}
            <div className="bg-white border border-[#E6E1F0] border-t-[3px] border-t-[#52358C] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#F3EEFB] text-[#52358C] grid place-items-center shrink-0">
                    <Layers className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#655E7A]">
                    Stories
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#F3EEFB] text-[#52358C] text-[10.5px] font-bold tabular-nums">
                  {storiesPct}% of coverages
                </span>
              </div>
              <div className="text-3xl font-extrabold text-[#1D1630] tabular-nums leading-none">
                {fmtNum(LA.stories)}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {miniPlatformChip('sc', `Snap ${byCode.sc?.Story || 0}`)}
                {miniPlatformChip('ig', `IG ${byCode.ig?.Story || 0}`)}
                {miniPlatformChip('tt', `TikTok ${byCode.tt?.Story || 0}`)}
              </div>
              <div className="text-xs text-[#655E7A]">Snapchat, Instagram and TikTok stories</div>
            </div>

            {/* 7. Posts */}
            <div className="bg-white border border-[#E6E1F0] border-t-[3px] border-t-[#52358C] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#F3EEFB] text-[#52358C] grid place-items-center shrink-0">
                    <FileText className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#655E7A]">
                    Posts
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#F3EEFB] text-[#52358C] text-[10.5px] font-bold tabular-nums">
                  {postsPct}% of coverages
                </span>
              </div>
              <div className="text-3xl font-extrabold text-[#1D1630] tabular-nums leading-none">
                {fmtNum(LA.posts)}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {miniPlatformChip('tt', 'TikTok video posts')}
              </div>
              <div className="text-xs text-[#655E7A] tabular-nums">
                <strong className="text-[#1D1630]">{postCreatorsCount}</strong> creators posted ·{' '}
                <strong className="text-[#1D1630]">{byCode.tt?.cr || 81}</strong> active on TikTok
              </div>
            </div>

            {/* 8. Reels */}
            <div className="bg-white border border-[#E6E1F0] border-t-[3px] border-t-[#52358C] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#F3EEFB] text-[#52358C] grid place-items-center shrink-0">
                    <Play className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#655E7A]">
                    Reels
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#F3EEFB] text-[#52358C] text-[10.5px] font-bold tabular-nums">
                  {reelsPct}% of coverages
                </span>
              </div>
              <div className="text-3xl font-extrabold text-[#1D1630] tabular-nums leading-none">
                {fmtNum(LA.reels)}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {miniPlatformChip('ig', 'Instagram reels')}
              </div>
              <div className="text-xs text-[#655E7A] tabular-nums">
                <strong className="text-[#1D1630]">{reelCreatorsCount}</strong> creators posted ·{' '}
                <strong className="text-[#1D1630]">{byCode.ig?.cr || 45}</strong> active on Instagram
              </div>
            </div>
          </div>
        </section>

        {/* Active & Recent Campaigns */}
        <section>
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-xl font-extrabold text-[#1D1630]">Active &amp; recent campaigns</h2>
            <button
              type="button"
              onClick={() => navigate('/campaigns')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#52358C] hover:text-[#381F68] underline underline-offset-4 cursor-pointer"
            >
              All campaigns
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {campaigns.slice(0, 3).map((c) => {
              const pct = c.target ? Math.min(100, Math.round((c.done / c.target) * 100)) : 0;
              const isMain = c.id === String(LC.id);
              return (
                <div
                  key={c.id}
                  className="bg-white border border-[#E6E1F0] border-l-[3px] border-l-[#E8630C] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col xl:flex-row xl:items-center justify-between gap-5"
                >
                  <div className="min-w-0 xl:max-w-[330px] space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusLabel status={c.status} />
                      {c.tier && (
                        <span className="px-2 py-0.5 rounded-md bg-[#F3EEFB] text-[#52358C] text-[11px] font-extrabold uppercase">
                          {c.tier}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-extrabold text-[#1D1630] leading-snug">{c.name}</h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#655E7A]">
                      <span className="inline-flex items-center gap-1">
                        <Flag className="w-3.5 h-3.5 text-[#8E86A3]" />
                        {c.svc}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#8E86A3]" />
                        {c.start} – {c.end}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#8E86A3]" />
                        {c.where}
                      </span>
                    </div>
                  </div>

                  {/* 3 Inset Summary Metric Boxes */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 flex-1">
                    <div className="bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl px-3.5 py-3">
                      <div className="text-[11px] font-semibold text-[#655E7A]">Influencers</div>
                      <div className="text-lg font-extrabold text-[#1D1630] tabular-nums mt-0.5">
                        {c.done}{' '}
                        <span className="text-xs font-semibold text-[#655E7A]">/ {c.target}</span>
                      </div>
                    </div>
                    <div className="bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl px-3.5 py-3">
                      <div className="text-[11px] font-semibold text-[#655E7A]">
                        Combined followers
                      </div>
                      <div className="text-lg font-extrabold text-[#1D1630] tabular-nums mt-0.5">
                        {isMain ? fmtCompact(LA.total_followers) : '—'}
                      </div>
                    </div>
                    <div className="bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl px-3.5 py-3">
                      <div className="text-[11px] font-semibold text-[#655E7A]">Coverages</div>
                      <div className="text-lg font-extrabold text-[#1D1630] tabular-nums mt-0.5">
                        {isMain ? fmtNum(LA.total_media) : '0'}
                      </div>
                      {isMain && (
                        <div className="text-[10.5px] text-[#655E7A] mt-0.5 tabular-nums">
                          {LA.stories} stories · {LA.posts} posts · {LA.reels} reels
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Progress + CTA */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
                    <div className="w-full sm:w-36 space-y-1.5">
                      <div className="flex justify-between text-xs font-bold tabular-nums">
                        <span className="text-[#655E7A]">Achieved</span>
                        <span className="text-[#E8630C]">{pct}%</span>
                      </div>
                      <ProgressBar pct={pct} tone="orange" height="h-2.5" />
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {isMain && (
                        <button
                          type="button"
                          onClick={() => navigate(`/report/${c.id}`)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E8630C] hover:bg-[#CF5408] text-white text-xs font-bold transition-colors cursor-pointer"
                        >
                          <BarChart3 className="w-3.5 h-3.5" />
                          View report
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => navigate(`/campaign/${c.id}`)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] hover:bg-[#F3EEFB] text-[#52358C] text-xs font-bold transition-colors cursor-pointer"
                      >
                        Open
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Delivery by Platform */}
        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h2 className="text-xl font-extrabold text-[#1D1630]">Delivery by platform</h2>
            <span className="text-xs font-semibold text-[#655E7A]">
              Who posted where, and how much
            </span>
          </div>
          <PlatformDeliveryGrid />
        </section>

        {/* Balanced 2-column row: Content Mix + Top Branches */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
          <div className="bg-white border border-[#E6E1F0] rounded-2xl p-6 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-[#1D1630]">Content mix</h2>
                <span className="text-xs font-bold text-[#52358C] tabular-nums">
                  {fmtNum(LA.total_media)} total coverages
                </span>
              </div>
              <p className="text-xs text-[#655E7A] mt-1">
                Breakdown of Stories, Posts, and Reels verified from Campaign #{LC.id}.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { label: 'Stories', count: LA.stories, pct: (LA.stories / LA.total_media) * 100, tone: 'orange' as const },
                { label: 'Posts', count: LA.posts, pct: (LA.posts / LA.total_media) * 100, tone: 'plum' as const },
                { label: 'Reels', count: LA.reels, pct: (LA.reels / LA.total_media) * 100, tone: 'green' as const },
              ].map((row) => (
                <div key={row.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#1D1630]">{row.label}</span>
                    <span className="tabular-nums text-[#655E7A]">
                      <strong className="text-[#1D1630]">{fmtNum(row.count)}</strong> ({row.pct.toFixed(1)}%)
                    </span>
                  </div>
                  <ProgressBar pct={row.pct} tone={row.tone} height="h-2.5" />
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#EFEBF7] flex items-center justify-between text-xs text-[#655E7A]">
              <span>Average coverages per influencer</span>
              <span className="font-extrabold text-[#1D1630] tabular-nums">
                {avgCovPerCreator} items
              </span>
            </div>
          </div>

          <div className="bg-white border border-[#E6E1F0] rounded-2xl p-6 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-extrabold text-[#1D1630]">Top branches</h2>
                <p className="text-xs text-[#655E7A] mt-0.5">
                  Verified creator check-ins at your participating Riyadh location.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/branches')}
                className="text-xs font-bold text-[#52358C] hover:underline shrink-0 cursor-pointer"
              >
                Manage branches
              </button>
            </div>

            {branches.slice(0, 1).map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between gap-3 bg-[#F5F3FA] rounded-xl px-4 py-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-[#52358C] text-white grid place-items-center shrink-0">
                    <Store className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-[#1D1630] truncate">
                      {b.name} · {BRAND.city}
                    </div>
                    <div className="text-xs text-[#655E7A] truncate">
                      {b.manager} · {b.hours}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-lg font-extrabold text-[#E8630C] tabular-nums">
                    {fmtNum(b.visits)}
                  </div>
                  <div className="text-[11px] font-semibold text-[#655E7A]">verified visits</div>
                </div>
              </div>
            ))}

            <DailyVisitsChart compact />
          </div>
        </section>

        {/* Top Influencers by Followers */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#1D1630]">
                Top influencers from your campaign
              </h2>
              <p className="text-xs text-[#655E7A] mt-0.5">
                Highest-reach creators who visited Ar Rabi · {INFLUENCERS.length} total creators available
                in Discover.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/influencers')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#52358C] hover:text-[#381F68] cursor-pointer"
            >
              Browse all {INFLUENCERS.length} creators
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <InfluencerCollection
            creators={topByFollowers}
            label="Top 6 by followers"
            note="Ranked by combined followers"
            initialLimit={6}
            cols={3}
          />
        </section>

        {/* 4-Step Booking Model Strip */}
        <section className="bg-white border border-[#E6E1F0] rounded-2xl p-6 shadow-[0_1px_2px_rgba(29,22,48,0.04)]">
          <div className="mb-5">
            <h2 className="text-base font-extrabold text-[#1D1630]">How TryGC campaigns work</h2>
            <p className="text-xs text-[#655E7A] mt-0.5">
              A structured four-step booking flow from brief to verified branch report.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: '01',
                title: 'Shortlist creators',
                desc: 'Filter GCC creators by city, radius, platform, and past delivery.',
                icon: Users,
              },
              {
                num: '02',
                title: 'Submit campaign brief',
                desc: 'Pick dates, daily caps, branch slots, and invitation message.',
                icon: Send,
              },
              {
                num: '03',
                title: 'Verify branch visits',
                desc: 'Scan each creator’s 6-digit QR code at your counter in seconds.',
                icon: CheckCircle2,
              },
              {
                num: '04',
                title: 'Share bilingual report',
                desc: 'Review every Story, Post, and Reel with live English & Arabic links.',
                icon: Sparkles,
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="rounded-xl bg-[#FAF9FC] border border-[#EFEBF7] p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-9 h-9 rounded-xl bg-[#F3EEFB] text-[#52358C] grid place-items-center">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-extrabold text-[#9C85D6] tabular-nums">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-[#1D1630]">{step.title}</h3>
                  <p className="text-xs text-[#655E7A] mt-1 leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Package CTA Banner */}
        <section className="rounded-2xl bg-[#F3EEFB] border border-[#DCD2F2] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <span className="w-12 h-12 rounded-2xl bg-[#52358C] text-white grid place-items-center shrink-0">
              <Package className="w-6 h-6" />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-[#1D1630]">
                {PACKAGE_INFO.remaining} of {PACKAGE_INFO.subscribed} creator visits remaining in your{' '}
                {PACKAGE_INFO.name}
              </h2>
              <p className="text-xs text-[#655E7A] mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>
                  {PACKAGE_INFO.used} used ({usedPct}%) · Expires{' '}
                  <strong className="text-[#C2410C]">{PACKAGE_INFO.expires}</strong>. Launch your
                  next campaign or request a top-up.
                </span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/billing')}
              className="px-4 py-2.5 rounded-xl border border-[#CFC5E2] bg-white hover:bg-[#FAF9FC] text-[#1D1630] text-xs font-bold transition-colors cursor-pointer"
            >
              View quota
            </button>
            <button
              type="button"
              onClick={() => {
                startWizard();
                navigate('/create/1');
              }}
              className="px-4 py-2.5 rounded-xl bg-[#E8630C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Start new campaign
            </button>
          </div>
        </section>
      </div>
    </AppShell>
  );
};
