import React, { useMemo, useState } from 'react';
import {
  Bell,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Headset,
  KeyRound,
  MapPin,
  MessageSquare,
  Package,
  Phone,
  Plus,
  QrCode,
  Search,
  Shield,
  Store,
  UserPlus,
  XCircle,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import {
  BrandAvatar,
  CreatorAvatar,
  StatusLabel,
} from '../components/PlatformGlyph';
import {
  PageHeader,
  ProgressBar,
  RiyadhMapSVG,
} from '../components/SharedUI';
import {
  BRAND,
  BY_ID,
  campTitle,
  fmtNum,
  LA,
  LC,
  PACKAGE_INFO,
  TOP_BY_VIEWS,
} from '../data/trygcData';
import { useApp } from '../context/AppContext';

// 1. BRANCHES PAGE (/branches)
export const BranchesPage: React.FC = () => {
  const { branches, navigate, openModal } = useApp();

  return (
    <AppShell>
      <PageHeader
        title="Branches & locations"
        subtitle="Manage your Riyadh locations participating in TryGC visit campaigns."
        actions={
          <button
            type="button"
            onClick={() => openModal({ type: 'addBranch' })}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add branch
          </button>
        }
      />

      <div className="bg-white border border-[#E6E1F0] rounded-2xl overflow-hidden mb-6">
        <RiyadhMapSVG branches={branches} height={290} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {branches.map((b) => (
          <div
            key={b.id}
            className="bg-white border border-[#E6E1F0] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-[#52358C] text-white grid place-items-center shrink-0">
                  <Store className="w-5 h-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-extrabold text-[#1D1630]">{b.name}</h2>
                    <StatusLabel status={b.status} />
                  </div>
                  <p className="text-xs text-[#655E7A] mt-0.5">
                    {b.area} · {b.manager}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-extrabold text-[#E8630C] tabular-nums">
                  {fmtNum(b.visits)}
                </div>
                <div className="text-[11px] font-semibold text-[#655E7A]">verified visits</div>
              </div>
            </div>

            <div className="text-xs text-[#655E7A] flex items-center justify-between pt-3 border-t border-[#EFEBF7]">
              <span>Visit hours: {b.hours}</span>
              <span>Active since: {b.since}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => openModal({ type: 'branchDetail', branchId: b.id })}
                className="px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#1D1630] cursor-pointer"
              >
                Details
              </button>
              <button
                type="button"
                onClick={() => navigate(`/localize/${b.id}`)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#52358C] cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5" />
                Creators nearby
              </button>
              <button
                type="button"
                onClick={() => navigate('/scanner')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E8630C] hover:bg-[#C2410C] text-white text-xs font-bold cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5" />
                Scanner
              </button>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
};

// 2. QR SCANNER PAGE (/scanner)
export const ScannerPage: React.FC = () => {
  const { scans, addScan, toast } = useApp();
  const [code, setCode] = useState('');
  const [result, setResult] = useState<{
    ok: boolean;
    title: string;
    desc: string;
    creatorId?: number;
  } | null>(null);

  const verify = (inputCode?: string) => {
    const clean = (inputCode ?? code).replace(/\D/g, '').slice(0, 6);
    if (clean.length < 6) {
      toast('Enter a 6-digit visit code (try 482913 or 111111).', 'warn');
      return;
    }
    if (clean === '111111') {
      setResult({
        ok: false,
        title: 'Code expired or not scheduled today',
        desc: 'Code 111111 is not valid for Ar Rabi branch today. Ask the creator to refresh their TryGC pass.',
      });
      addScan({ code: clean, inf: null, br: 'Ar Rabi', t: 'Just now', ok: false });
      toast('Visit code rejected.', 'warn');
      return;
    }
    const creator = TOP_BY_VIEWS[0];
    setResult({
      ok: true,
      title: `Visit verified · ${creator.name}`,
      desc: `Approved for Campaign #${LC.id} at Ar Rabi branch · Up to ${LC.guests} guests hosted.`,
      creatorId: creator.id,
    });
    addScan({ code: clean, inf: creator.id, br: 'Ar Rabi', t: 'Just now', ok: true });
    toast(`Check-in confirmed for ${creator.name}.`);
  };

  return (
    <AppShell>
      <PageHeader
        title="Branch visit scanner"
        subtitle="Verify creator arrivals at Ar Rabi branch in seconds using QR or 6-digit pass code."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        {/* Scanner Viewfinder + Manual Entry */}
        <div className="lg:col-span-7 bg-white border border-[#E6E1F0] rounded-2xl p-6 space-y-5">
          <div className="relative h-56 rounded-2xl bg-[#1D1630] overflow-hidden flex flex-col items-center justify-center text-white p-6 text-center">
            <div className="relative w-36 h-36 rounded-2xl border-2 border-[#E8630C] flex items-center justify-center">
              <QrCode className="w-16 h-16 text-white/30" />
              <div className="absolute left-2 right-2 h-0.5 bg-[#E8630C] shadow-[0_0_12px_#E8630C] animate-scan-beam" />
            </div>
            <button
              type="button"
              onClick={() => {
                setCode('482913');
                verify('482913');
              }}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E8630C] hover:bg-[#C2410C] text-white text-xs font-bold cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              Scan with camera (demo 482913)
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1D1630] mb-1.5">
              Or enter 6-digit creator pass code
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="482913"
                className="flex-1 h-11 px-4 rounded-xl border border-[#E6E1F0] font-mono text-base font-bold tracking-[0.25em] text-[#1D1630] focus:outline-none focus:border-[#52358C]"
              />
              <button
                type="button"
                onClick={() => verify()}
                className="px-5 h-11 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer"
              >
                Verify code
              </button>
            </div>
            <div className="flex items-center gap-3 mt-2 text-[11px] text-[#655E7A]">
              <span>Demo codes:</span>
              <button
                type="button"
                onClick={() => {
                  setCode('482913');
                  verify('482913');
                }}
                className="font-mono font-bold text-[#158057] hover:underline cursor-pointer"
              >
                482913 (valid)
              </button>
              <button
                type="button"
                onClick={() => {
                  setCode('111111');
                  verify('111111');
                }}
                className="font-mono font-bold text-[#C62828] hover:underline cursor-pointer"
              >
                111111 (invalid)
              </button>
            </div>
          </div>

          {result && (
            <div
              className={`rounded-xl border p-4 flex items-start gap-3 animate-gc-pop ${
                result.ok
                  ? 'bg-[#E7F7F0] border-[#BCE6D4] text-[#158057]'
                  : 'bg-[#FDECEC] border-[#F7CACA] text-[#C62828]'
              }`}
            >
              {result.ok ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
              )}
              <div>
                <div className="text-sm font-extrabold">{result.title}</div>
                <p className="text-xs mt-0.5 opacity-90">{result.desc}</p>
              </div>
            </div>
          )}
        </div>

        {/* 3-Step Host Stand Guide */}
        <div className="lg:col-span-5 bg-white border border-[#E6E1F0] rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-extrabold text-[#1D1630]">Host stand checklist</h2>
          <div className="space-y-3">
            {[
              ['1', 'Ask for the TryGC pass', 'Every invited creator receives a unique QR & 6-digit code in the TryGC app.'],
              ['2', 'Verify before seating', 'Scan or type the code to confirm branch, date, and guest allowance (up to 3 guests).'],
              ['3', 'Automatic coverage tracking', 'Once verified, TryGC monitors their Stories, Posts, and Reels for 72 hours automatically.'],
            ].map(([n, t, d]) => (
              <div key={n} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FAF9FC] border border-[#EFEBF7]">
                <span className="w-6 h-6 rounded-full bg-[#52358C] text-white text-xs font-extrabold grid place-items-center shrink-0">
                  {n}
                </span>
                <div>
                  <div className="text-xs font-extrabold text-[#1D1630]">{t}</div>
                  <p className="text-xs text-[#655E7A] mt-0.5 leading-relaxed">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Verified Visits Table */}
      <div className="bg-white border border-[#E6E1F0] rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#EFEBF7]">
          <h2 className="text-base font-extrabold text-[#1D1630]">Recent check-ins</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-[#E6E1F0] bg-[#FAF9FC] text-[11px] font-bold uppercase tracking-wider text-[#655E7A]">
                <th className="py-3 px-4">Creator</th>
                <th className="py-3 px-3">Code</th>
                <th className="py-3 px-3">Branch</th>
                <th className="py-3 px-3">Time</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEBF7] text-sm">
              {scans.map((s, idx) => {
                const c = s.inf ? BY_ID[s.inf] : null;
                return (
                  <tr key={idx}>
                    <td className="py-3 px-4">
                      {c ? (
                        <div className="flex items-center gap-2.5">
                          <CreatorAvatar creator={c} size={32} />
                          <span className="font-bold text-[#1D1630] text-xs">{c.name}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-[#655E7A]">Unmatched pass</span>
                      )}
                    </td>
                    <td className="py-3 px-3 font-mono text-xs font-bold text-[#3A3350]">{s.code}</td>
                    <td className="py-3 px-3 text-xs text-[#655E7A]">{s.br}</td>
                    <td className="py-3 px-3 text-xs text-[#655E7A] tabular-nums">{s.t}</td>
                    <td className="py-3 px-4 text-right">
                      <StatusLabel status={s.ok ? 'Confirmed' : 'Rejected'} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
};

// 3. PACKAGE & QUOTA PAGE (/billing)
export const PackagePage: React.FC = () => {
  const { campaigns, openModal, navigate } = useApp();
  const usedPct = Math.round((PACKAGE_INFO.used / PACKAGE_INFO.subscribed) * 100);
  const femalePct = Math.round((LA.females / LA.achieved_influencers) * 100);
  const malePct = 100 - femalePct;
  const storiesPct = Math.round((LA.stories / LA.total_media) * 100);
  const postsPct = Math.round((LA.posts / LA.total_media) * 100);
  const reelsPct = Math.round((LA.reels / LA.total_media) * 100);
  const avgPerCreator = (LA.total_media / LA.achieved_influencers).toFixed(1);
  const completedCount = campaigns.filter((c) => c.status === 'Completed').length;
  const liveCount = campaigns.filter((c) => c.status === 'Live').length;

  return (
    <AppShell>
      <PageHeader
        title="Package & usage"
        subtitle="Your TryGC visit package. Pricing and renewals are handled by your account manager."
      />

      {/* Current Package Plum Hero */}
      <section className="rounded-2xl bg-gradient-to-br from-[#381F68] via-[#52358C] to-[#6B4BA8] text-white p-6 sm:p-7 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-md">
        <div className="space-y-2">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#F28B45]">
            Current package
          </div>
          <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-none">
            {PACKAGE_INFO.name}
          </h2>
          <p className="text-sm text-white/85 tabular-nums">
            {PACKAGE_INFO.subscribed} visits subscribed · {PACKAGE_INFO.used} used ·{' '}
            {PACKAGE_INFO.remaining} remaining
          </p>
          <div className="pt-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/14 border border-white/25 text-xs font-bold">
              <Calendar className="w-3.5 h-3.5 text-[#F28B45]" />
              Expires {PACKAGE_INFO.expires}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => openModal({ type: 'contact' })}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E8630C] hover:bg-[#CF5408] text-white text-sm font-bold shrink-0 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Request top-up
        </button>
      </section>

      {/* 4 Enriched KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Card 1: Package Quota */}
        <div className="bg-white border border-[#E6E1F0] border-t-[3px] border-t-[#E8630C] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-[#F3EEFB] text-[#52358C] grid place-items-center shrink-0">
              <Package className="w-3.5 h-3.5" />
            </span>
            <span className="text-[10.5px] font-extrabold uppercase tracking-[0.06em] text-[#655E7A] truncate">
              Package quota · {PACKAGE_INFO.name}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <div className="text-2xl font-extrabold text-[#1D1630] tabular-nums leading-none">
                {PACKAGE_INFO.subscribed}
              </div>
              <div className="text-[11px] text-[#655E7A] mt-1">Subscribed</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#1D1630] tabular-nums leading-none">
                {PACKAGE_INFO.used}
              </div>
              <div className="text-[11px] text-[#655E7A] mt-1">Used</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#E8630C] tabular-nums leading-none">
                {PACKAGE_INFO.remaining}
              </div>
              <div className="text-[11px] text-[#655E7A] mt-1">Remaining</div>
            </div>
          </div>
          <ProgressBar pct={usedPct} tone="orange" height="h-2.5" />
          <div className="space-y-2">
            <div className="text-xs text-[#655E7A] tabular-nums">
              {usedPct}% used · target {PACKAGE_INFO.subscribed} / achieved {PACKAGE_INFO.used}
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#FFF4EC] border border-[#FFD9BF] text-[#C2410C] text-[11px] font-bold">
              <Calendar className="w-3 h-3" />
              Expires {PACKAGE_INFO.expires}
            </span>
          </div>
        </div>

        {/* Card 2: Campaigns on this package */}
        <div className="bg-white border border-[#E6E1F0] border-t-[3px] border-t-[#52358C] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-[#F3EEFB] text-[#52358C] grid place-items-center shrink-0">
              <Store className="w-3.5 h-3.5" />
            </span>
            <span className="text-[10.5px] font-extrabold uppercase tracking-[0.06em] text-[#655E7A]">
              Campaigns on this package
            </span>
          </div>
          <div className="text-3xl font-extrabold text-[#1D1630] tabular-nums leading-none">
            {campaigns.length}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E7F7F0] text-[#158057] text-[11px] font-bold">
              <CheckCircle2 className="w-3 h-3" />
              {completedCount} Completed
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#F1EFF5] text-[#655E7A] text-[11px] font-bold">
              {liveCount} Live
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="text-xs text-[#655E7A] tabular-nums">
              <strong className="text-[#1D1630]">
                {PACKAGE_INFO.used} / {PACKAGE_INFO.subscribed}
              </strong>{' '}
              influencers achieved · <strong className="text-[#1D1630]">{usedPct}%</strong>
            </div>
            <ProgressBar pct={usedPct} tone="orange" height="h-2" />
            <div className="text-xs font-bold text-[#1D1630] truncate pt-0.5">
              {campTitle(LC.name)}
            </div>
            <div className="text-[11px] text-[#655E7A]">29 Oct 2026 – 8 Dec 2026 · Ar Rabi</div>
          </div>
        </div>

        {/* Card 3: Influencers delivered */}
        <div className="bg-white border border-[#E6E1F0] border-t-[3px] border-t-[#52358C] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-7 h-7 rounded-lg bg-[#F3EEFB] text-[#52358C] grid place-items-center shrink-0">
                <UserPlus className="w-3.5 h-3.5" />
              </span>
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.06em] text-[#655E7A] truncate">
                Influencers delivered
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#F3EEFB] text-[#52358C] text-[10.5px] font-bold tabular-nums shrink-0">
              {usedPct}% of quota
            </span>
          </div>
          <div className="text-3xl font-extrabold text-[#1D1630] tabular-nums leading-none">
            {fmtNum(LA.achieved_influencers)}
          </div>
          <div className="space-y-2">
            <div className="text-xs text-[#655E7A] tabular-nums">
              of <strong className="text-[#1D1630]">{PACKAGE_INFO.subscribed}</strong> subscribed ·{' '}
              <strong className="text-[#1D1630]">{PACKAGE_INFO.remaining}</strong> left
            </div>
            <div className="w-full h-2 rounded-full overflow-hidden flex gap-0.5 bg-[#EFEBF7]">
              <div className="bg-[#52358C] h-full" style={{ width: `${femalePct}%` }} />
              <div className="bg-[#E8630C] h-full" style={{ width: `${malePct}%` }} />
            </div>
            <div className="text-xs text-[#655E7A] tabular-nums">
              <strong className="text-[#1D1630]">{LA.females}</strong> female ·{' '}
              <strong className="text-[#1D1630]">{LA.males}</strong> male
            </div>
            <div className="text-xs text-[#655E7A] tabular-nums">
              <strong className="text-[#1D1630]">{LA.missed_influencers}</strong> invited did not
              complete
            </div>
          </div>
        </div>

        {/* Card 4: Coverages */}
        <div className="bg-white border border-[#E6E1F0] border-t-[3px] border-t-[#E8630C] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-[#F3EEFB] text-[#52358C] grid place-items-center shrink-0">
              <QrCode className="w-3.5 h-3.5" />
            </span>
            <span className="text-[10.5px] font-extrabold uppercase tracking-[0.06em] text-[#655E7A]">
              Coverages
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
                className="px-2 py-0.5 rounded-full bg-[#F5F3FA] border border-[#EAE5F5] text-[11px] font-bold text-[#1D1630] tabular-nums"
              >
                {txt}
              </span>
            ))}
          </div>
          <div className="space-y-1.5">
            <div className="w-full h-2 rounded-full overflow-hidden flex gap-0.5 bg-[#EFEBF7]">
              <div className="bg-[#52358C] h-full" style={{ width: `${storiesPct}%` }} />
              <div className="bg-[#E8630C] h-full" style={{ width: `${postsPct}%` }} />
              <div className="bg-[#9C85D6] h-full" style={{ width: `${Math.max(2, reelsPct)}%` }} />
            </div>
            <div className="text-xs text-[#655E7A] tabular-nums">
              <strong className="text-[#1D1630]">{storiesPct}%</strong> stories ·{' '}
              <strong className="text-[#1D1630]">{postsPct}%</strong> posts ·{' '}
              <strong className="text-[#1D1630]">{reelsPct}%</strong> reels
            </div>
            <div className="text-xs text-[#655E7A] tabular-nums">
              From <strong className="text-[#1D1630]">{LA.achieved_influencers}</strong> visits ·{' '}
              <strong className="text-[#1D1630]">{avgPerCreator}</strong> per creator
            </div>
          </div>
        </div>
      </div>

      {/* Usage History Table */}
      <div className="bg-white border border-[#E6E1F0] rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(29,22,48,0.04)]">
        <div className="px-6 py-4 border-b border-[#EFEBF7]">
          <h3 className="text-base font-extrabold text-[#1D1630]">Usage history</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-[#EFEBF7] text-[11px] font-extrabold uppercase tracking-wider text-[#655E7A]">
                <th className="py-3.5 px-6">Campaign</th>
                <th className="py-3.5 px-4">Dates</th>
                <th className="py-3.5 px-4 text-right">Visits used</th>
                <th className="py-3.5 px-4 text-right">Coverages</th>
                <th className="py-3.5 px-6 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEBF7] text-sm">
              <tr>
                <td className="py-4 px-6">
                  <div className="font-extrabold text-[#1D1630]">{campTitle(LC.name)}</div>
                  <div className="text-xs text-[#655E7A] mt-0.5">#{LC.id} · Ar Rabi, Riyadh</div>
                </td>
                <td className="py-4 px-4 text-sm text-[#3A3350] tabular-nums">
                  29 Oct 2026 – 8 Dec 2026
                </td>
                <td className="py-4 px-4 text-right font-extrabold text-[#1D1630] tabular-nums">
                  {LA.achieved_influencers}
                </td>
                <td className="py-4 px-4 text-right text-[#3A3350] tabular-nums">
                  {fmtNum(LA.total_media)}
                </td>
                <td className="py-4 px-6 text-right">
                  <button
                    type="button"
                    onClick={() => navigate(`/report/${LC.id}`)}
                    className="px-4 py-1.5 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] hover:bg-[#F3EEFB] text-xs font-bold text-[#52358C] transition-colors cursor-pointer"
                  >
                    Report
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
};

// 4. SETTINGS PAGE (/settings/:tab?)
export const SettingsPage: React.FC<{ tabParam?: string }> = ({ tabParam }) => {
  const { team, navigate, openModal, toast } = useApp();
  const tab =
    tabParam === 'social' ||
    tabParam === 'team' ||
    tabParam === 'security' ||
    tabParam === 'notif'
      ? tabParam
      : 'brand';

  const [brandName, setBrandName] = useState(BRAND.name);
  const [city, setCity] = useState(BRAND.city);
  const [twoFa, setTwoFa] = useState(true);
  const [notifPrefs, setNotifPrefs] = useState({
    report: true,
    visits: true,
    quota: true,
    weekly: false,
  });

  return (
    <AppShell>
      <PageHeader
        title="Settings"
        subtitle="Manage your brand profile, connected accounts, team roles, and security."
      />

      <div className="flex items-center gap-1 overflow-x-auto border-b border-[#E6E1F0] mb-6">
        {[
          ['brand', 'Brand profile'],
          ['social', 'Social accounts'],
          ['team', 'Team'],
          ['security', 'Security'],
          ['notif', 'Notifications'],
        ].map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            onClick={() => navigate(`/settings/${id}`)}
            className={`px-4 py-3 text-sm font-bold border-b-2 whitespace-nowrap cursor-pointer ${
              tab === id
                ? 'border-[#52358C] text-[#52358C]'
                : 'border-transparent text-[#655E7A] hover:text-[#1D1630]'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {tab === 'brand' && (
        <div className="max-w-2xl bg-white border border-[#E6E1F0] rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-4 pb-4 border-b border-[#EFEBF7]">
            <BrandAvatar size={56} />
            <div>
              <div className="text-base font-extrabold text-[#1D1630]">{brandName}</div>
              <div className="text-xs text-[#655E7A]">
                {BRAND.handle} · {BRAND.country}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1D1630] mb-1">Brand name</label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[#E6E1F0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1D1630] mb-1">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[#E6E1F0] text-sm"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => toast('Brand profile updated.')}
            className="px-5 py-2.5 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer"
          >
            Save changes
          </button>
        </div>
      )}

      {tab === 'social' && (
        <div className="max-w-2xl bg-white border border-[#E6E1F0] rounded-2xl divide-y divide-[#EFEBF7]">
          {[
            ['Instagram', '@social_pizzeriaa', 'Connected'],
            ['TikTok', '@social_pizzeriaa', 'Connected'],
            ['Snapchat', 'social_pizzeriaa', 'Connected'],
          ].map(([pl, h, st]) => (
            <div key={pl} className="p-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-extrabold text-[#1D1630]">{pl}</div>
                <div className="text-xs text-[#655E7A]">{h}</div>
              </div>
              <span className="text-xs font-bold text-[#158057] bg-[#E7F7F0] px-2.5 py-1 rounded-lg">
                {st}
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === 'team' && (
        <div className="max-w-3xl space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => openModal({ type: 'invite' })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#52358C] text-white text-xs font-bold cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              Invite team member
            </button>
          </div>
          <div className="bg-white border border-[#E6E1F0] rounded-2xl divide-y divide-[#EFEBF7]">
            {team.map((m, i) => (
              <div key={i} className="p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-extrabold text-[#1D1630]">
                    {m.n}{' '}
                    {m.p && (
                      <span className="text-[11px] font-bold text-[#E8630C] ml-1">Pending</span>
                    )}
                  </div>
                  <div className="text-xs text-[#655E7A]">{m.e}</div>
                </div>
                <StatusLabel status={m.r} />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'security' && (
        <div className="max-w-2xl bg-white border border-[#E6E1F0] rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EFEBF7]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#F3EEFB] text-[#52358C] grid place-items-center">
                <KeyRound className="w-5 h-5" />
              </span>
              <div>
                <div className="text-sm font-extrabold text-[#1D1630]">Account password</div>
                <div className="text-xs text-[#655E7A]">Last changed 45 days ago</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openModal({ type: 'chpw' })}
              className="px-3.5 py-2 rounded-xl border border-[#E6E1F0] text-xs font-bold text-[#1D1630] hover:border-[#9C85D6] cursor-pointer"
            >
              Change password
            </button>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#E7F7F0] text-[#158057] grid place-items-center">
                <Shield className="w-5 h-5" />
              </span>
              <div>
                <div className="text-sm font-extrabold text-[#1D1630]">Two-factor authentication</div>
                <div className="text-xs text-[#655E7A]">
                  Protect your brand account with SMS / authenticator verification.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setTwoFa((v) => !v);
                toast(`2FA ${!twoFa ? 'enabled' : 'disabled'}.`, 'info');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                twoFa ? 'bg-[#158057] text-white' : 'bg-[#F1EFF5] text-[#655E7A]'
              }`}
            >
              {twoFa ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        </div>
      )}

      {tab === 'notif' && (
        <div className="max-w-2xl bg-white border border-[#E6E1F0] rounded-2xl divide-y divide-[#EFEBF7]">
          {[
            ['report', 'Final campaign reports', 'Notify when a campaign report is published or updated.'],
            ['visits', 'Daily branch visit summary', 'Email recap of verified Ar Rabi check-ins.'],
            ['quota', 'Package quota alerts', 'Alert when fewer than 20 visits remain in your package.'],
            ['weekly', 'Weekly creator highlights', 'Digest of new Riyadh & GCC creators joining TryGC.'],
          ].map(([k, title, desc]) => {
            const key = k as keyof typeof notifPrefs;
            const on = notifPrefs[key];
            return (
              <div key={k} className="p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-extrabold text-[#1D1630]">{title}</div>
                  <div className="text-xs text-[#655E7A]">{desc}</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setNotifPrefs((p) => ({ ...p, [key]: !p[key] }));
                    toast('Notification preference updated.', 'info');
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    on ? 'bg-[#52358C] text-white' : 'bg-[#F1EFF5] text-[#655E7A]'
                  }`}
                >
                  {on ? 'On' : 'Off'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </AppShell>
  );
};

// 5. NOTIFICATIONS PAGE (/notifications)
export const NotificationsPage: React.FC = () => {
  const { notifs, markNotifRead, markAllNotifsRead, navigate } = useApp();
  const [cat, setCat] = useState<'All' | 'Campaigns' | 'Package' | 'Influencers' | 'System'>('All');

  const list = useMemo(
    () => (cat === 'All' ? notifs : notifs.filter((n) => n.cat === cat)),
    [notifs, cat]
  );

  const recent = list.filter((n) => n.day === 'Recent');
  const earlier = list.filter((n) => n.day === 'Earlier');

  return (
    <AppShell>
      <PageHeader
        title="Notifications"
        subtitle="Stay up to date on reports, branch check-ins, quota alerts, and new creators."
        actions={
          <button
            type="button"
            onClick={markAllNotifsRead}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#52358C] cursor-pointer"
          >
            Mark all read
          </button>
        }
      />

      <div className="flex flex-wrap gap-2 mb-6">
        {(['All', 'Campaigns', 'Package', 'Influencers', 'System'] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
              cat === c
                ? 'bg-[#52358C] border-[#52358C] text-white'
                : 'bg-white border-[#E6E1F0] text-[#3A3350]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {!list.length ? (
        <div className="bg-white border border-[#E6E1F0] rounded-2xl p-12 text-center text-sm font-bold text-[#655E7A]">
          No notifications in this category.
        </div>
      ) : (
        <div className="space-y-6">
          {[
            ['Recent', recent],
            ['Earlier', earlier],
          ]
            .filter(([, arr]) => (arr as typeof list).length > 0)
            .map(([group, arr]) => (
              <section key={String(group)} className="space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#655E7A]">
                  {String(group)}
                </h2>
                <div className="bg-white border border-[#E6E1F0] rounded-2xl divide-y divide-[#EFEBF7] overflow-hidden">
                  {(arr as typeof list).map((n) => (
                    <div
                      key={n.id}
                      className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        n.unread ? 'bg-[#F3EEFB]/45' : 'bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          style={{ backgroundColor: n.c }}
                          className="w-9 h-9 rounded-xl text-white grid place-items-center shrink-0 mt-0.5"
                        >
                          <Bell className="w-4 h-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-extrabold text-[#1D1630]">{n.t}</span>
                            {n.unread && (
                              <span className="px-1.5 py-0.5 rounded bg-[#E8630C] text-white text-[10px] font-bold">
                                New
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#655E7A] mt-0.5">{n.d}</p>
                          <span className="text-[11px] font-semibold text-[#8E86A3] mt-1 block">
                            {n.cat} · {n.ago}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          markNotifRead(n.id);
                          navigate(n.to);
                        }}
                        className="px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#52358C] shrink-0 cursor-pointer"
                      >
                        {n.cta}
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            ))}
        </div>
      )}
    </AppShell>
  );
};

// 6. HELP & SUPPORT PAGE (/help)
const FAQS = [
  {
    q: 'How are visits deducted from my package quota?',
    a: 'A visit is only deducted once the creator checks in via the branch QR scanner and completes their visit. Missed invitations are never charged.',
  },
  {
    q: 'Why do Snapchat Stories show “—” for views?',
    a: 'Snapchat Stories expire after 24 hours and do not expose public view counters via API. TryGC verifies Story publication and counts every delivered Story in your report.',
  },
  {
    q: 'Can I share Campaign #6707 report with external stakeholders in Arabic?',
    a: 'Yes. Open the report, click Share to copy the public view-only link, and toggle between English and العربية (RTL) at any time.',
  },
  {
    q: 'How quickly are new campaign requests reviewed?',
    a: 'Your dedicated TryGC account manager reviews briefs within 4 business hours and dispatches creator invitations upon confirmation.',
  },
];

export const HelpPage: React.FC = () => {
  const { openModal, toast } = useApp();
  const [q, setQ] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filteredFaqs = FAQS.filter(
    (f) =>
      !q.trim() ||
      f.q.toLowerCase().includes(q.toLowerCase()) ||
      f.a.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <AppShell>
      <PageHeader
        title="Help & account manager"
        subtitle="Find answers fast or reach your dedicated TryGC account manager directly."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-5">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#655E7A] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search help articles, quota rules, reporting..."
              className="w-full h-11 pl-11 pr-4 rounded-xl border border-[#E6E1F0] bg-white text-sm focus:outline-none focus:border-[#52358C]"
            />
          </div>

          {/* 6 Categories */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              'Getting started',
              'Creator discovery',
              'Campaign wizard',
              'Branch QR scanner',
              'Reports & exports',
              'Packages & quota',
            ].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setQ(cat.split(' ')[0])}
                className="p-4 rounded-2xl bg-white border border-[#E6E1F0] hover:border-[#9C85D6] text-left cursor-pointer"
              >
                <div className="text-sm font-extrabold text-[#1D1630]">{cat}</div>
                <div className="text-xs text-[#655E7A] mt-0.5">Browse guides</div>
              </button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="bg-white border border-[#E6E1F0] rounded-2xl divide-y divide-[#EFEBF7] overflow-hidden">
            {filteredFaqs.map((f, idx) => {
              const open = openIdx === idx;
              return (
                <div key={f.q} className="p-4">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(open ? null : idx)}
                    className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <span className="text-sm font-extrabold text-[#1D1630]">{f.q}</span>
                    {open ? (
                      <ChevronUp className="w-4 h-4 text-[#52358C] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#655E7A] shrink-0" />
                    )}
                  </button>
                  {open && <p className="text-xs text-[#655E7A] mt-2.5 leading-relaxed">{f.a}</p>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Account Manager Card */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-[#E6E1F0] rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 rounded-2xl bg-[#52358C] text-white grid place-items-center shrink-0">
                <Headset className="w-6 h-6" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#655E7A]">
                  Dedicated account manager
                </div>
                <div className="text-base font-extrabold text-[#1D1630]">Sara M.</div>
                <div className="text-xs text-[#158057] font-semibold">Riyadh Client Success</div>
              </div>
            </div>
            <p className="text-xs text-[#655E7A] leading-relaxed">
              Typical reply time under 2 hours (Sun–Thu, 9:00 AM – 6:00 PM AST).
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => openModal({ type: 'contact' })}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Message
              </button>
              <button
                type="button"
                onClick={() => toast('Callback requested — Sara M. will call within 30 minutes.')}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#1D1630] cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 text-[#E8630C]" />
                Request call
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#E6E1F0] rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-extrabold text-[#1D1630]">Recent support requests</h3>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-xl bg-[#FAF9FC] border border-[#EFEBF7] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#1D1630]">#SUP-412 · Campaign #6707 export</div>
                  <div className="text-[#655E7A] mt-0.5">Resolved · 9 Dec 2026</div>
                </div>
                <StatusLabel status="Completed" />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
};
