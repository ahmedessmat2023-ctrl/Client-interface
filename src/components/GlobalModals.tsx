import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  CreditCard,
  Download,
  Eye,
  Headphones,
  Heart,
  Info,
  Layers,
  Lock,
  Megaphone,
  MessageSquare,
  Plus,
  QrCode,
  Route,
  Save,
  Send,
  Settings,
  Share2,
  Sparkles,
  Star,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  avatarUrlOf,
  BY_ID,
  computeBatchStats,
  erText,
  exportInfluencersCsv,
  fmtCompact,
  fmtDateLong,
  fmtNum,
  getLookalikes,
  GRADIENTS,
  IMG_MAP,
  isTopPerformer,
  JOURNEY_STAGES,
  LIVE,
  mixText,
  PLATFORM_NAMES,
  PlatformCode,
  thumbUrlOf,
} from '../data/trygcData';
import {
  ClassTag,
  CreatorAvatar,
  PlatformBadge,
  platformBgClass,
  PlatformIcon,
  StatusLabel,
} from './PlatformGlyph';
import { ProgressBar, RingGauge, RiyadhMapSVG } from './SharedUI';

const ModalFrame: React.FC<{
  title: string;
  subtitle?: string;
  size?: 'md' | 'lg' | 'xl';
  lockClose?: boolean;
  footer?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, subtitle, size = 'md', lockClose = false, footer, children }) => {
  const { closeModal } = useApp();
  const widthClass = size === 'xl' ? 'max-w-5xl' : size === 'lg' ? 'max-w-2xl' : 'max-w-lg';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1D1630]/55 backdrop-blur-xs no-print"
      onClick={(e) => {
        if (!lockClose && e.target === e.currentTarget) closeModal();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`w-full ${widthClass} max-h-[90vh] bg-white rounded-2xl border border-[#E6E1F0] shadow-2xl flex flex-col overflow-hidden animate-gc-pop`}
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4 border-b border-[#EFEBF7]">
          <div className="min-w-0">
            <h2 className="text-lg font-extrabold text-[#1D1630] leading-snug">{title}</h2>
            {subtitle && <p className="text-xs sm:text-sm text-[#655E7A] mt-0.5">{subtitle}</p>}
          </div>
          {!lockClose && (
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="w-9 h-9 rounded-xl border border-[#E6E1F0] hover:bg-[#F3EEFB] hover:text-[#52358C] text-[#655E7A] grid place-items-center shrink-0 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="px-6 py-5 overflow-y-auto flex-1">{children}</div>
        {footer && (
          <div className="px-6 py-4 border-t border-[#EFEBF7] bg-[#FAF9FC] flex items-center justify-end gap-2.5 flex-wrap">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export const GlobalModals: React.FC = () => {
  const { modal, closeModal } = useApp();
  if (!modal) return null;

  switch (modal.type) {
    case 'journey':
      return <JourneyMapModal />;
    case 'batch':
      return <BatchAnalysisModal ids={modal.ids} sourceLabel={modal.sourceLabel} />;
    case 'pfView':
      return <ContentViewerModal infId={modal.infId} itemIndex={modal.itemIndex} />;
    case 'rpTop':
      return <TopPostViewerModal platformFilter={modal.platformFilter} index={modal.index} />;
    case 'toCampaign':
      return <AddToCampaignModal ids={modal.ids} />;
    case 'toList':
      return <AddToListModal ids={modal.ids} />;
    case 'newList':
      return <CreateListModal />;
    case 'similar':
      return <SimilarModal srcIds={modal.srcIds} />;
    case 'savedSearches':
      return <SavedSearchesModal />;
    case 'leaveGuard':
      return <LeaveGuardModal pendingPath={modal.pendingPath} />;
    case 'branchDetail':
      return <BranchDetailModal branchId={modal.branchId} />;
    case 'addBranch':
      return <AddBranchModal />;
    case 'contact':
      return <ContactManagerModal />;
    case 'invite':
      return <InviteMemberModal />;
    case 'chpw':
      return <ChangePasswordModal />;
    case 'rpShare':
      return <ReportShareModal campId={modal.campId} />;
    case 'rpExport':
      return <ReportExportModal campId={modal.campId} filteredIds={modal.filteredIds} />;
    case 'rpRate':
      return <RateCreatorModal infId={modal.infId} />;
    case 'morePages':
      return <MorePagesModal />;
    default:
      return null;
  }
};

const JourneyMapModal: React.FC = () => {
  const { routeKey, navigate, startWizard } = useApp();
  const currentIdx = Math.max(
    0,
    JOURNEY_STAGES.findIndex(
      (s) =>
        s.routeKey === routeKey ||
        ((routeKey === 'forgot' || routeKey === 'signup') && s.routeKey === 'login') ||
        (['localize', 'shortlist', 'compare', 'similar'].includes(routeKey) &&
          s.routeKey === 'influencers') ||
        ((routeKey === 'report' || routeKey === 'share') && s.routeKey === 'reports')
    )
  );
  const [picked, setPicked] = useState(currentIdx);
  const stage = JOURNEY_STAGES[picked];

  const jump = (path: string, triggerError?: boolean) => {
    if (path.startsWith('/create')) startWizard();
    navigate(path, { force: true, triggerLoginError: triggerError });
  };

  return (
    <ModalFrame
      title="Client journey · from sign in to results"
      subtitle="16 end-to-end stages powered by live Social Pizzeria campaign #6707 data and TryGC creators. Sign-in demo password: demo."
      size="xl"
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
        {JOURNEY_STAGES.map((s, idx) => {
          const isCur = idx === currentIdx;
          const isPicked = idx === picked;
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => setPicked(idx)}
              className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                isCur
                  ? 'bg-[#52358C] border-[#52358C] text-white'
                  : isPicked
                    ? 'bg-[#F3EEFB] border-[#52358C] text-[#52358C]'
                    : 'bg-white border-[#E6E1F0] hover:border-[#9C85D6] text-[#1D1630]'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-lg grid place-items-center text-xs font-extrabold tabular-nums shrink-0 ${
                  isCur ? 'bg-white/20 text-white' : 'bg-[#F3EEFB] text-[#52358C]'
                }`}
              >
                {idx + 1}
              </span>
              <span className="text-xs font-bold truncate">{s.label}</span>
            </button>
          );
        })}
      </div>

      <div className="bg-[#FAF9FC] border border-[#E6E1F0] rounded-2xl p-5">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h3 className="text-base font-extrabold text-[#1D1630]">
            {picked + 1}. {stage.label}
          </h3>
          {picked < JOURNEY_STAGES.length - 1 && (
            <button
              type="button"
              onClick={() => jump(JOURNEY_STAGES[picked + 1].links[0].path)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer"
            >
              Next: {JOURNEY_STAGES[picked + 1].label}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {stage.links.map((l) => (
            <button
              key={l.label}
              type="button"
              onClick={() => jump(l.path, l.triggerError)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#52358C] hover:text-[#52358C] text-sm font-semibold text-[#1D1630] transition-colors cursor-pointer"
            >
              <span>{l.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#7255B5]" />
            </button>
          ))}
        </div>
      </div>
    </ModalFrame>
  );
};

const BatchAnalysisModal: React.FC<{ ids: number[]; sourceLabel: string }> = ({
  ids,
  sourceLabel,
}) => {
  const { openModal, navigate, toast } = useApp();
  const b = computeBatchStats(ids);
  const verdict =
    b.score >= 75
      ? 'Strong group'
      : b.score >= 55
        ? 'Solid group, a few items to review'
        : 'Needs refinement before inviting';

  const clsColors: Record<string, string> = {
    'Class A': '#B7860B',
    'Class B': '#7255B5',
    'Class C': '#158057',
  };

  return (
    <ModalFrame
      title={`Batch analysis · ${b.n} influencer${b.n === 1 ? '' : 's'}`}
      subtitle={`${sourceLabel} · computed from live TryGC campaign metrics`}
      size="xl"
      footer={
        <>
          <button
            type="button"
            onClick={() => {
              exportInfluencersCsv(ids, 'trygc-batch-analysis.csv');
              toast(`CSV exported · ${ids.length} rows.`);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:bg-[#F5F3FA] text-sm font-bold text-[#3A3350] mr-auto cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => openModal({ type: 'toList', ids })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:bg-[#F3EEFB] text-sm font-bold text-[#52358C] cursor-pointer"
          >
            <Heart className="w-4 h-4" />
            Save as list
          </button>
          <button
            type="button"
            onClick={() => openModal({ type: 'toCampaign', ids })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E8630C] hover:bg-[#CF5408] text-white text-sm font-bold cursor-pointer"
          >
            <Megaphone className="w-4 h-4" />
            Add all to campaign
          </button>
        </>
      }
    >
      {/* Hero summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-5">
        <div className="lg:col-span-4 bg-[#FAF9FC] border border-[#E6E1F0] rounded-2xl p-4 flex items-center gap-4">
          <RingGauge
            percent={b.score}
            label={String(b.score)}
            sublabel="group score"
            size={96}
            tone={b.score >= 75 ? 'green' : b.score >= 55 ? 'plum' : 'orange'}
          />
          <div className="min-w-0">
            <h3 className="text-base font-extrabold text-[#1D1630]">{verdict}</h3>
            <p className="text-xs text-[#655E7A] mt-1 leading-relaxed">
              Based on delivery history, engagement on views, activity, and audience overlap.
            </p>
          </div>
        </div>
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            ['Total followers', fmtCompact(b.tot), 'All platforms'],
            ['Unique reach (est.)', fmtCompact(b.uniq), `After ~${Math.round(b.overlap * 100)}% overlap`],
            ['Campaign views', fmtCompact(b.views), 'Social Pizzeria'],
            ['Engagement on views', b.er ? `${b.er.toFixed(1)}%` : '—', 'Engagements ÷ views'],
            ['Deliverables', fmtNum(b.del), 'Stories, posts & reels'],
            ['Proven creators', `${b.proven} / ${b.n}`, 'Delivered on TryGC'],
          ].map(([k, v, sub]) => (
            <div key={k} className="bg-[#F5F3FA] rounded-xl p-3">
              <div className="text-[11px] font-semibold text-[#655E7A]">{k}</div>
              <div className="text-xl font-extrabold text-[#1D1630] tabular-nums mt-0.5">{v}</div>
              <div className="text-[11px] text-[#655E7A] mt-0.5">{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Platform reach + Group mix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
        <div className="border border-[#E6E1F0] rounded-2xl p-4">
          <h4 className="text-sm font-extrabold text-[#1D1630] mb-3">Reach by platform</h4>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[11px] font-bold uppercase text-[#655E7A] border-b border-[#EFEBF7]">
                <th className="pb-2 text-left">Platform</th>
                <th className="pb-2 text-right">Creators</th>
                <th className="pb-2 text-right">Followers</th>
                <th className="pb-2 text-right">Views</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEBF7]">
              {(['ig', 'tt', 'sc', 'x', 'fb'] as PlatformCode[])
                .filter((c) => b.P[c].n > 0)
                .map((c) => (
                  <tr key={c}>
                    <td className="py-2.5">
                      <PlatformBadge code={c} />
                    </td>
                    <td className="py-2.5 text-right tabular-nums">{b.P[c].n}</td>
                    <td className="py-2.5 text-right tabular-nums">{fmtCompact(b.P[c].f)}</td>
                    <td className="py-2.5 text-right font-bold tabular-nums">
                      {b.P[c].v ? fmtCompact(b.P[c].v) : '—'}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          <div className="mt-4 pt-3 border-t border-[#EFEBF7] flex items-center gap-3">
            <div className="relative w-16 h-10 shrink-0">
              <span className="absolute left-0 top-1 w-8 h-8 rounded-full bg-[#52358C]/70" />
              <span
                className="absolute top-1 w-8 h-8 rounded-full bg-[#E8630C]/70"
                style={{ left: `${Math.round(30 - b.overlap * 34)}px` }}
              />
            </div>
            <div className="text-xs">
              <div className="font-bold text-[#1D1630]">
                Audience overlap ≈ {Math.round(b.overlap * 100)}% (estimate)
              </div>
              <p className="text-[#655E7A]">Estimated from shared cities. Lower means broader unique reach.</p>
            </div>
          </div>
        </div>

        <div className="border border-[#E6E1F0] rounded-2xl p-4 space-y-4">
          <h4 className="text-sm font-extrabold text-[#1D1630]">Group mix</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#655E7A]">Gender</div>
              {b.gender.slice(0, 4).map(([label, cnt]) => {
                const pct = Math.round((cnt / Math.max(1, b.n)) * 100);
                return (
                  <div key={label} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{label}</span>
                      <span className="tabular-nums">{pct}%</span>
                    </div>
                    <ProgressBar pct={pct} tone="plum" height="h-1.5" />
                  </div>
                );
              })}
            </div>
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#655E7A]">City</div>
              {b.city.slice(0, 4).map(([label, cnt]) => {
                const pct = Math.round((cnt / Math.max(1, b.n)) * 100);
                return (
                  <div key={label} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{label}</span>
                      <span className="tabular-nums">{pct}%</span>
                    </div>
                    <ProgressBar pct={pct} tone="orange" height="h-1.5" />
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <div className="text-xs font-bold text-[#655E7A] mb-2">Class distribution</div>
            <div className="flex h-3 rounded-full overflow-hidden gap-0.5 mb-2">
              {b.cls.map(([label, cnt]) => (
                <div
                  key={label}
                  style={{ flex: cnt, backgroundColor: clsColors[label] || '#52358C' }}
                  title={`${label}: ${cnt}`}
                />
              ))}
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-[#3A3350] font-semibold">
              {b.cls.map(([label, cnt]) => (
                <span key={label} className="inline-flex items-center gap-1.5 tabular-nums">
                  <span
                    className="w-2.5 h-2.5 rounded-xs"
                    style={{ backgroundColor: clsColors[label] || '#52358C' }}
                  />
                  {label} · {cnt}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top performers + Things to check */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="border border-[#E6E1F0] rounded-2xl p-4">
          <h4 className="text-sm font-extrabold text-[#1D1630] mb-3">Top performers</h4>
          <div className="divide-y divide-[#EFEBF7]">
            {b.top.map((x, idx) => (
              <div key={x.id} className="py-2.5 flex items-center gap-3">
                <span className="w-5 text-xs font-extrabold text-[#9C85D6] tabular-nums">{idx + 1}</span>
                <CreatorAvatar creator={x} size={38} />
                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => navigate(`/influencer/${x.id}`)}
                    className="text-sm font-bold text-[#1D1630] hover:text-[#52358C] truncate block cursor-pointer"
                  >
                    {x.name}
                  </button>
                  <span className="text-xs text-[#655E7A] tabular-nums">
                    {fmtCompact(x.followers)} followers · {x.avgv ? `${fmtCompact(x.avgv)} views` : 'no tracked views'} · {erText(x)}
                  </span>
                </div>
                <ClassTag cls={x.cls} />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-[#EFEBF7] text-center">
            <div className="bg-[#FAF9FC] rounded-xl p-2">
              <div className="text-sm font-extrabold tabular-nums">
                {b.act} / {b.n}
              </div>
              <div className="text-[11px] text-[#655E7A]">Active</div>
            </div>
            <div className="bg-[#FAF9FC] rounded-xl p-2">
              <div className="text-sm font-extrabold tabular-nums">
                {b.proven} / {b.n}
              </div>
              <div className="text-[11px] text-[#655E7A]">Delivered</div>
            </div>
            <div className="bg-[#FAF9FC] rounded-xl p-2">
              <div className="text-sm font-extrabold tabular-nums">
                {b.xs.filter(isTopPerformer).length}
              </div>
              <div className="text-[11px] text-[#655E7A]">Top tier</div>
            </div>
          </div>
        </div>

        <div className="border border-[#E6E1F0] rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-extrabold text-[#1D1630]">Things to check</h4>
            <span className="text-xs font-bold text-[#655E7A] tabular-nums">{b.warn.length} notes</span>
          </div>
          {b.warn.length ? (
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {b.warn.slice(0, 8).map((w, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#FAF9FC] border border-[#EFEBF7]"
                >
                  <CreatorAvatar creator={w.x} size={30} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-[#1D1630] truncate">
                      {w.x.name} · {w.title}
                    </div>
                    <div className="text-[11px] text-[#655E7A] truncate">{w.desc}</div>
                  </div>
                  {w.kind === 'alert' ? (
                    <AlertTriangle className="w-4 h-4 text-[#E8630C] shrink-0" />
                  ) : (
                    <Info className="w-4 h-4 text-[#2E5AA8] shrink-0" />
                  )}
                </div>
              ))}
              {b.warn.length > 8 && (
                <p className="text-xs text-[#655E7A] text-center pt-1">
                  +{b.warn.length - 8} more notes
                </p>
              )}
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-[#E7F7F0] text-[#158057] text-sm font-semibold">
              No issues found. Every creator in this group is active and verified.
            </div>
          )}
        </div>
      </div>
    </ModalFrame>
  );
};

const ContentViewerModal: React.FC<{ infId: number; itemIndex: number }> = ({
  infId,
  itemIndex,
}) => {
  const { openModal } = useApp();
  const creator = BY_ID[infId];
  const item = creator?.items[itemIndex];
  if (!creator || !item) return null;

  const thumb = thumbUrlOf(item);
  const avatar = avatarUrlOf(creator);
  const g = GRADIENTS[creator.gi % GRADIENTS.length];

  return (
    <ModalFrame
      title={`${creator.name} · ${PLATFORM_NAMES[item.pl]} ${item.type}`}
      subtitle={`${fmtDateLong(item.d)} · ${creator.handle} · ${fmtCompact(creator.followers)} followers`}
      size="lg"
      footer={
        <>
          <button
            type="button"
            disabled={itemIndex <= 0}
            onClick={() => openModal({ type: 'pfView', infId, itemIndex: itemIndex - 1 })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:bg-[#F5F3FA] disabled:opacity-40 text-sm font-bold text-[#1D1630] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <span className="text-xs font-semibold text-[#655E7A] mx-auto tabular-nums">
            {itemIndex + 1} of {creator.items.length}
          </span>
          <button
            type="button"
            disabled={itemIndex >= creator.items.length - 1}
            onClick={() => openModal({ type: 'pfView', infId, itemIndex: itemIndex + 1 })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:bg-[#F5F3FA] disabled:opacity-40 text-sm font-bold text-[#1D1630] cursor-pointer"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      }
    >
      <div className="space-y-4">
        {thumb ? (
          <div className="bg-[#120E1D] rounded-2xl overflow-hidden flex items-center justify-center max-h-[54vh]">
            <img
              src={thumb}
              alt={`${creator.name} ${item.type}`}
              referrerPolicy="no-referrer"
              className="max-h-[54vh] w-auto object-contain"
            />
          </div>
        ) : (
          <div className="relative h-72 rounded-2xl overflow-hidden bg-[#381F68] flex items-center justify-center">
            {avatar ? (
              <img
                src={avatar}
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover blur-xl opacity-55 scale-110"
              />
            ) : (
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(135deg, ${g[0]}, ${g[1]})` }}
              />
            )}
            <div className="relative z-10 px-6 py-4 rounded-2xl bg-white/15 border border-white/30 backdrop-blur-md text-center text-white">
              <span
                className={`w-10 h-10 rounded-full grid place-items-center mx-auto mb-2 ${platformBgClass(item.pl)}`}
              >
                <PlatformIcon code={item.pl} className="w-5 h-5" />
              </span>
              <div className="text-sm font-bold">
                {PLATFORM_NAMES[item.pl]} {item.type} · {fmtDateLong(item.d)}
              </div>
              <div className="text-xs text-white/80 mt-0.5">Story expired · preview not stored</div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            ['Views', item.v],
            ['Likes', item.l],
            ['Comments', item.c],
            ['Shares', item.s],
          ].map(([k, val]) => (
            <div key={String(k)} className="bg-[#F5F3FA] rounded-xl p-3 text-center">
              <div className="text-lg font-extrabold text-[#1D1630] tabular-nums">
                {Number(val) > 0 ? fmtNum(Number(val)) : '—'}
              </div>
              <div className="text-xs font-semibold text-[#655E7A] mt-0.5">{k}</div>
            </div>
          ))}
        </div>
      </div>
    </ModalFrame>
  );
};

const TopPostViewerModal: React.FC<{ platformFilter: 'all' | 'tt' | 'ig'; index: number }> = ({
  platformFilter,
  index,
}) => {
  const { openModal } = useApp();
  const rows = LIVE.top
    .filter(
      (t) =>
        platformFilter === 'all' ||
        t.pl === (platformFilter === 'tt' ? 'tiktok' : 'instagram')
    )
    .slice(0, 12);
  const row = rows[index];
  if (!row) return null;

  const creator = BY_ID[row.inf];
  const plCode: PlatformCode = row.pl === 'tiktok' ? 'tt' : row.pl === 'instagram' ? 'ig' : 'sc';
  const imgUrl = row.th ? IMG_MAP[row.th] : null;

  return (
    <ModalFrame
      title={`#${index + 1} · ${creator ? creator.name : '@' + row.user}`}
      subtitle={`${PLATFORM_NAMES[plCode]} · @${row.user}`}
      size="lg"
      footer={
        <>
          <button
            type="button"
            disabled={index <= 0}
            onClick={() => openModal({ type: 'rpTop', platformFilter, index: index - 1 })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:bg-[#F5F3FA] disabled:opacity-40 text-sm font-bold text-[#1D1630] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <span className="text-xs font-semibold text-[#655E7A] mx-auto tabular-nums">
            {index + 1} of {rows.length}
          </span>
          <button
            type="button"
            disabled={index >= rows.length - 1}
            onClick={() => openModal({ type: 'rpTop', platformFilter, index: index + 1 })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:bg-[#F5F3FA] disabled:opacity-40 text-sm font-bold text-[#1D1630] cursor-pointer"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      }
    >
      <div className="space-y-4">
        {imgUrl ? (
          <div className="bg-[#120E1D] rounded-2xl overflow-hidden flex items-center justify-center max-h-[54vh]">
            <img
              src={imgUrl}
              alt={row.user}
              referrerPolicy="no-referrer"
              className="max-h-[54vh] w-auto object-contain"
            />
          </div>
        ) : (
          <div className="h-64 rounded-2xl bg-gradient-to-br from-[#52358C] to-[#7255B5] flex flex-col items-center justify-center text-white gap-2">
            <PlatformIcon code={plCode} className="w-10 h-10" />
            <span className="text-sm font-semibold">Preview not shared</span>
          </div>
        )}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            ['Views', fmtNum(row.v)],
            ['Likes', fmtNum(row.l)],
            ['Comments', fmtNum(row.c)],
            ['Followers', creator ? fmtCompact(creator.followers) : '—'],
          ].map(([k, v]) => (
            <div key={k} className="bg-[#F5F3FA] rounded-xl p-3 text-center">
              <div className="text-lg font-extrabold text-[#1D1630] tabular-nums">{v}</div>
              <div className="text-xs font-semibold text-[#655E7A] mt-0.5">{k}</div>
            </div>
          ))}
        </div>
      </div>
    </ModalFrame>
  );
};

const AddToCampaignModal: React.FC<{ ids: number[] }> = ({ ids }) => {
  const { campaigns, addInfluencersToCampaign, startWizard, navigate, closeModal, toast, clearSelection } =
    useApp();
  const activeCamps = campaigns.filter((c) => c.status !== 'Completed');
  const [pickedId, setPickedId] = useState<string>(activeCamps[0]?.id || '__new');

  const handleConfirm = () => {
    if (pickedId === '__new') {
      startWizard(ids);
      closeModal();
      navigate('/create/1', { force: true });
      return;
    }
    const camp = campaigns.find((c) => c.id === pickedId);
    if (!camp) return;
    const { added, dupes } = addInfluencersToCampaign(camp.id, ids);
    closeModal();
    clearSelection();
    toast(
      `Added ${added} to "${camp.name}"${dupes ? ` · ${dupes} duplicate${dupes > 1 ? 's' : ''} skipped` : ''}.`,
      dupes ? 'warn' : 'ok'
    );
  };

  return (
    <ModalFrame
      title={`Add ${ids.length} influencer${ids.length === 1 ? '' : 's'} to a campaign`}
      subtitle="Each influencer can join a campaign only once. Duplicates are skipped automatically."
      size="lg"
      footer={
        <>
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white text-sm font-bold text-[#3A3350] hover:bg-[#FAF9FC] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-4 py-2 rounded-xl bg-[#E8630C] hover:bg-[#CF5408] text-white text-sm font-bold cursor-pointer"
          >
            {pickedId === '__new' ? 'Start new campaign' : 'Add to campaign'}
          </button>
        </>
      }
    >
      <div className="space-y-2.5">
        {activeCamps.map((c) => {
          const dupes = ids.filter((id) => c.inf.includes(id)).length;
          const on = pickedId === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setPickedId(c.id)}
              className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                on ? 'border-[#52358C] bg-[#F3EEFB]' : 'border-[#E6E1F0] bg-white hover:border-[#9C85D6]'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full border-2 grid place-items-center shrink-0 ${
                  on ? 'border-[#52358C]' : 'border-[#CFC5E2]'
                }`}
              >
                {on && <span className="w-2.5 h-2.5 rounded-full bg-[#52358C]" />}
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#1D1630] truncate">{c.name}</div>
                <div className="text-xs text-[#655E7A]">
                  {c.svc} · {c.status} · {c.inf.length} influencers
                </div>
              </div>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                  dupes ? 'bg-[#FEF5DC] text-[#A87008]' : 'bg-[#E7F7F0] text-[#158057]'
                }`}
              >
                {dupes ? `${dupes} already in` : 'No duplicates'}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setPickedId('__new')}
          className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
            pickedId === '__new'
              ? 'border-[#E8630C] bg-[#FFF4EC]'
              : 'border-[#E6E1F0] bg-white hover:border-[#FFD9BF]'
          }`}
        >
          <span className="w-9 h-9 rounded-xl bg-[#FFF4EC] text-[#E8630C] grid place-items-center shrink-0">
            <Plus className="w-5 h-5" />
          </span>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold text-[#1D1630]">
              Start a new campaign with this selection
            </div>
            <div className="text-xs text-[#655E7A]">
              Opens the guided 8-step Create Campaign wizard with your creators pre-loaded
            </div>
          </div>
        </button>
      </div>
    </ModalFrame>
  );
};

const AddToListModal: React.FC<{ ids: number[] }> = ({ ids }) => {
  const { lists, createList, addToList, closeModal, toast, clearSelection } = useApp();
  const [picked, setPicked] = useState(lists[0]?.id || 'fav');
  const [newName, setNewName] = useState('');

  const handleSave = () => {
    const targetId = newName.trim() ? createList(newName.trim()) : picked;
    const { added, dupes } = addToList(targetId, ids);
    const listName = newName.trim() || lists.find((l) => l.id === targetId)?.name || 'list';
    closeModal();
    clearSelection();
    toast(
      `Saved ${added} to "${listName}"${dupes ? ` · ${dupes} already there` : ''}.`,
      dupes ? 'warn' : 'ok'
    );
  };

  return (
    <ModalFrame
      title={`Save ${ids.length} influencer${ids.length === 1 ? '' : 's'} to a list`}
      subtitle="Lists never contain the same creator twice."
      footer={
        <>
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white text-sm font-bold text-[#3A3350] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold cursor-pointer"
          >
            Save to list
          </button>
        </>
      }
    >
      <div className="space-y-2 mb-4">
        {lists.map((l) => {
          const dupes = ids.filter((id) => l.ids.includes(id)).length;
          const on = !newName.trim() && picked === l.id;
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => {
                setNewName('');
                setPicked(l.id);
              }}
              className={`w-full flex items-center justify-between gap-3 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                on ? 'border-[#52358C] bg-[#F3EEFB]' : 'border-[#E6E1F0] bg-white hover:border-[#9C85D6]'
              }`}
            >
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#1D1630] truncate">{l.name}</div>
                <div className="text-xs text-[#655E7A] tabular-nums">{l.ids.length} influencers</div>
              </div>
              {dupes > 0 && (
                <span className="text-xs font-bold text-[#A87008] bg-[#FEF5DC] px-2 py-0.5 rounded-md">
                  {dupes} already in
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div>
        <label className="block text-xs font-bold text-[#3A3350] mb-1.5">Or create a new list</label>
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="e.g. Al Rawdah opening"
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] text-sm focus:border-[#52358C]"
        />
      </div>
    </ModalFrame>
  );
};

const CreateListModal: React.FC = () => {
  const { createList, closeModal, navigate } = useApp();
  const [name, setName] = useState('');
  const [err, setErr] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErr(true);
      return;
    }
    const id = createList(name.trim());
    closeModal();
    navigate(`/shortlist/${id}`);
  };

  return (
    <ModalFrame
      title="Create a new list"
      subtitle="Organise saved creators for upcoming branch launches or seasonal menus."
      footer={
        <>
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white text-sm font-bold text-[#3A3350] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold cursor-pointer"
          >
            Create list
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit}>
        <label className="block text-xs font-bold text-[#3A3350] mb-1.5">List name</label>
        <input
          autoFocus
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setErr(false);
          }}
          placeholder="e.g. Ramadan menu Riyadh"
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${
            err ? 'border-[#C62828]' : 'border-[#E6E1F0]'
          }`}
        />
        {err && <p className="text-xs font-semibold text-[#C62828] mt-1.5">Enter a list name.</p>}
      </form>
    </ModalFrame>
  );
};

const SimilarModal: React.FC<{ srcIds: number[] }> = ({ srcIds }) => {
  const { selectedIds, selectMany, toggleSelect, closeModal, navigate, openModal, toast } = useApp();
  const matches = getLookalikes(srcIds).slice(0, 9);
  const first = BY_ID[srcIds[0]];

  return (
    <ModalFrame
      title={
        srcIds.length === 1 && first
          ? `Similar to ${first.name}`
          : `Similar to your ${srcIds.length} selected`
      }
      subtitle="Ranked by platforms, creator class, city, and audience size."
      size="xl"
      footer={
        <>
          <button
            type="button"
            onClick={() => {
              closeModal();
              navigate(`/similar/${srcIds.length === 1 ? srcIds[0] : ''}`);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold text-[#52358C] hover:bg-[#F3EEFB] mr-auto cursor-pointer"
          >
            Open full page
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              openModal({
                type: 'batch',
                ids: matches.map((m) => m.id),
                sourceLabel: 'Similar influencers',
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white text-sm font-bold text-[#52358C] cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            Batch analysis
          </button>
          <button
            type="button"
            onClick={() => {
              selectMany(matches.map((m) => m.id));
              closeModal();
              toast(`${matches.length} lookalikes added to your selection.`);
            }}
            className="px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold cursor-pointer"
          >
            Add all {matches.length} to selection
          </button>
        </>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {matches.map((x) => {
          const isSel = selectedIds.includes(x.id);
          return (
            <div
              key={x.id}
              className="flex items-center gap-3 p-3 rounded-xl border border-[#E6E1F0] bg-white"
            >
              <CreatorAvatar creator={x} size={46} />
              <div className="flex-1 min-w-0">
                <button
                  type="button"
                  onClick={() => navigate(`/influencer/${x.id}`)}
                  className="text-sm font-bold text-[#1D1630] hover:text-[#52358C] truncate block cursor-pointer"
                >
                  {x.name}
                </button>
                <div className="text-xs text-[#655E7A] tabular-nums">
                  {fmtCompact(x.followers)} · Class {x.cls} · {x.simScore}% match
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggleSelect(x.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold shrink-0 cursor-pointer ${
                  isSel
                    ? 'bg-[#E7F7F0] text-[#158057]'
                    : 'bg-[#F3EEFB] text-[#52358C] hover:bg-[#52358C] hover:text-white'
                }`}
              >
                {isSel ? 'Added' : 'Select'}
              </button>
            </div>
          );
        })}
      </div>
    </ModalFrame>
  );
};

const SavedSearchesModal: React.FC = () => {
  const { savedSearches, saveSearch, closeModal, setFilters, toast } = useApp();
  const [name, setName] = useState('');

  return (
    <ModalFrame
      title="Saved searches"
      subtitle="Name your current filter setup so your team can reuse it."
      footer={
        <>
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white text-sm font-bold text-[#3A3350] cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              saveSearch(name.trim() || 'My custom filter');
              closeModal();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold cursor-pointer"
          >
            <Save className="w-4 h-4" />
            Save current search
          </button>
        </>
      }
    >
      <div className="space-y-2 mb-4">
        {savedSearches.map((s, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              if (s.n.toLowerCase().includes('tiktok')) {
                setFilters((f) => ({ ...f, plats: ['tt'], classes: ['B'] }));
              } else if (s.n.toLowerCase().includes('instagram')) {
                setFilters((f) => ({ ...f, plats: ['ig'] }));
              }
              closeModal();
              toast(`Applied "${s.n}".`);
            }}
            className="w-full flex items-center gap-3 p-3 rounded-xl border border-[#E6E1F0] hover:border-[#52358C] text-left cursor-pointer"
          >
            <span className="w-9 h-9 rounded-xl bg-[#F3EEFB] text-[#52358C] grid place-items-center shrink-0">
              <Bookmark className="w-4 h-4" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold text-[#1D1630] truncate">{s.n}</div>
              <div className="text-xs text-[#655E7A]">{s.d}</div>
            </div>
            <span className="text-xs font-bold text-[#52358C]">Apply</span>
          </button>
        ))}
      </div>
      <div>
        <label className="block text-xs font-bold text-[#3A3350] mb-1.5">
          Save current search as
        </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Riyadh · TikTok · Active B"
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] text-sm"
        />
      </div>
    </ModalFrame>
  );
};

const LeaveGuardModal: React.FC<{ pendingPath: string }> = ({ pendingPath }) => {
  const { wizard, closeModal, navigate, discardWizard, toast } = useApp();
  return (
    <ModalFrame
      title="Leave this campaign draft?"
      subtitle="Your progress is saved automatically so you can return at any time."
      lockClose
      footer={
        <>
          <button
            type="button"
            onClick={() => {
              discardWizard();
              closeModal();
              toast('Draft discarded.', 'info');
              navigate(pendingPath, { force: true });
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold text-[#C62828] hover:bg-[#FDECEC] mr-auto cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            Discard draft
          </button>
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white text-sm font-bold text-[#3A3350] cursor-pointer"
          >
            Keep editing
          </button>
          <button
            type="button"
            onClick={() => {
              closeModal();
              toast('Draft kept. Find it under Campaigns.', 'info');
              navigate(pendingPath, { force: true });
            }}
            className="px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold cursor-pointer"
          >
            Leave, keep draft
          </button>
        </>
      }
    >
      <div className="p-4 rounded-xl bg-[#EAF1FC] text-[#2E5AA8] text-sm font-medium">
        Draft “{wizard?.name || 'New campaign'}” · Step {wizard?.step || 1} of 8
      </div>
    </ModalFrame>
  );
};

const BranchDetailModal: React.FC<{ branchId: string }> = ({ branchId }) => {
  const { branches, closeModal, navigate, toast } = useApp();
  const b = branches.find((x) => x.id === branchId);
  if (!b) return null;

  return (
    <ModalFrame
      title={`${b.name} branch`}
      subtitle={b.area}
      size="lg"
      footer={
        <>
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white text-sm font-bold text-[#3A3350] cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              closeModal();
              navigate(`/localize/${b.id}`);
            }}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-[#F3EEFB] text-sm font-bold text-[#52358C] cursor-pointer"
          >
            Creators nearby
          </button>
          <button
            type="button"
            onClick={() => {
              closeModal();
              toast('Branch details saved.');
            }}
            className="px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold cursor-pointer"
          >
            Save changes
          </button>
        </>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-xl overflow-hidden border border-[#E6E1F0] h-56">
          <RiyadhMapSVG branches={[b]} height={240} />
        </div>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2.5 text-sm items-center">
          <dt className="text-[#655E7A]">Status</dt>
          <dd>
            <StatusLabel status={b.status} />
          </dd>
          <dt className="text-[#655E7A]">Visit hours</dt>
          <dd className="font-semibold text-[#1D1630]">{b.hours}</dd>
          <dt className="text-[#655E7A]">Manager</dt>
          <dd className="font-semibold text-[#1D1630]">{b.manager}</dd>
          <dt className="text-[#655E7A]">Scanner code</dt>
          <dd className="font-mono text-xs font-bold bg-[#F5F3FA] px-2 py-1 rounded-md inline-block">
            {b.id.toUpperCase()}-4821
          </dd>
          <dt className="text-[#655E7A]">Verified visits</dt>
          <dd className="font-extrabold text-[#1D1630] tabular-nums">{fmtNum(b.visits)}</dd>
        </dl>
      </div>
    </ModalFrame>
  );
};

const AddBranchModal: React.FC = () => {
  const { addBranch, closeModal } = useApp();
  const [name, setName] = useState('');
  const [area, setArea] = useState('Riyadh, Saudi Arabia');
  const [opens, setOpens] = useState('13:00');
  const [closes, setCloses] = useState('23:59');

  const handleSave = () => {
    if (!name.trim()) return;
    addBranch({
      name: name.trim(),
      area: area.trim() || 'Riyadh, Saudi Arabia',
      status: 'Open',
      manager: 'Branch Manager',
      hours: `${opens} – ${closes}`,
    });
    closeModal();
  };

  return (
    <ModalFrame
      title="Add a branch"
      subtitle="Influencer visits and local radius searches use this branch location."
      size="lg"
      footer={
        <>
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white text-sm font-bold text-[#3A3350] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!name.trim()}
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] disabled:opacity-40 text-white text-sm font-bold cursor-pointer"
          >
            Add branch
          </button>
        </>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-[#3A3350] mb-1">Branch name *</label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Al Olaya"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#3A3350] mb-1">District &amp; city</label>
            <input
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#3A3350] mb-1">Opens</label>
              <input
                type="time"
                value={opens}
                onChange={(e) => setOpens(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E6E1F0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#3A3350] mb-1">Closes</label>
              <input
                type="time"
                value={closes}
                onChange={(e) => setCloses(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E6E1F0] text-sm"
              />
            </div>
          </div>
        </div>
        <div className="rounded-xl overflow-hidden border border-[#E6E1F0] h-56">
          <RiyadhMapSVG height={240} />
        </div>
      </div>
    </ModalFrame>
  );
};

const ContactManagerModal: React.FC = () => {
  const { closeModal, toast } = useApp();
  const [topic, setTopic] = useState('Campaign question');
  const [msg, setMsg] = useState('');

  return (
    <ModalFrame
      title="Message your account manager"
      subtitle="Sara M. usually replies within one business day."
      footer={
        <>
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white text-sm font-bold text-[#3A3350] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              closeModal();
              toast('Message sent to Sara M. (Ticket #4418).');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Send message
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-[#3A3350] mb-1">Topic</label>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] text-sm bg-white"
          >
            <option>Campaign question</option>
            <option>Package top-up</option>
            <option>Technical issue</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#3A3350] mb-1">Message</label>
          <textarea
            rows={4}
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="How can we help?"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] text-sm"
          />
        </div>
      </div>
    </ModalFrame>
  );
};

const InviteMemberModal: React.FC = () => {
  const { inviteMember, closeModal } = useApp();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'Admin' | 'Editor' | 'Viewer'>('Viewer');
  const [err, setErr] = useState(false);

  const submit = () => {
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setErr(true);
      return;
    }
    inviteMember(email.trim(), role);
    closeModal();
  };

  return (
    <ModalFrame
      title="Invite a teammate"
      subtitle="They will receive an email to set up their own TryGC password."
      footer={
        <>
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white text-sm font-bold text-[#3A3350] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Send invite
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-[#3A3350] mb-1">Work email *</label>
          <input
            autoFocus
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErr(false);
            }}
            placeholder="teammate@socialpizzeria.sa"
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${
              err ? 'border-[#C62828]' : 'border-[#E6E1F0]'
            }`}
          />
          {err && <p className="text-xs text-[#C62828] font-semibold mt-1">Enter a valid email address.</p>}
        </div>
        <div>
          <label className="block text-xs font-bold text-[#3A3350] mb-1">Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as 'Admin' | 'Editor' | 'Viewer')}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] text-sm bg-white"
          >
            <option value="Viewer">Viewer · results &amp; visit scanner</option>
            <option value="Editor">Editor · create &amp; manage campaigns</option>
            <option value="Admin">Admin · full access &amp; team</option>
          </select>
        </div>
      </div>
    </ModalFrame>
  );
};

const ChangePasswordModal: React.FC = () => {
  const { closeModal, toast } = useApp();
  const [cur, setCur] = useState('');
  const [next, setNext] = useState('');
  const [conf, setConf] = useState('');
  const [err, setErr] = useState('');

  const strength =
    (next.length >= 8 ? 1 : 0) +
    (/\d/.test(next) ? 1 : 0) +
    (/[A-Z]/.test(next) ? 1 : 0) +
    (/[^\w]/.test(next) ? 1 : 0);

  const submit = () => {
    if (!cur) return setErr('Enter your current password.');
    if (next.length < 8 || !/\d/.test(next))
      return setErr('New password needs at least 8 characters and a number.');
    if (next !== conf) return setErr('The two new passwords do not match.');
    closeModal();
    toast('Password updated.');
  };

  return (
    <ModalFrame
      title="Change password"
      footer={
        <>
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white text-sm font-bold text-[#3A3350] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            className="px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold cursor-pointer"
          >
            Update password
          </button>
        </>
      }
    >
      <div className="space-y-3.5">
        <div>
          <label className="block text-xs font-bold text-[#3A3350] mb-1">Current password</label>
          <input
            type="password"
            value={cur}
            onChange={(e) => setCur(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#3A3350] mb-1">New password</label>
          <input
            type="password"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] text-sm"
          />
          <div className="grid grid-cols-4 gap-1 mt-2">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full ${
                  i < strength ? (strength >= 3 ? 'bg-[#158057]' : 'bg-[#E8630C]') : 'bg-[#EFEBF7]'
                }`}
              />
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#3A3350] mb-1">Confirm new password</label>
          <input
            type="password"
            value={conf}
            onChange={(e) => setConf(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] text-sm"
          />
        </div>
        {err && <p className="text-xs font-semibold text-[#C62828]">{err}</p>}
      </div>
    </ModalFrame>
  );
};

const ReportShareModal: React.FC<{ campId: string }> = ({ campId }) => {
  const { reportShares, updateReportShare, closeModal, navigate, toast } = useApp();
  const sh = reportShares[campId] || { on: true, exp: '30 days', hideFol: false };
  const pubUrl = `${window.location.origin}${window.location.pathname}#/share/${campId}/public-view`;

  const copyLink = () => {
    navigator.clipboard?.writeText(pubUrl).catch(() => {});
    toast('Public report link copied.');
  };

  return (
    <ModalFrame
      title="Share this report"
      subtitle="Anyone with the link sees a view-only report. No login required."
      footer={
        <button
          type="button"
          onClick={closeModal}
          className="px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold cursor-pointer"
        >
          Done
        </button>
      }
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-[#FAF9FC] border border-[#E6E1F0]">
          <div>
            <div className="text-sm font-bold text-[#1D1630]">Public link</div>
            <div className="text-xs text-[#655E7A]">
              {sh.on ? 'On · anyone with the link can view' : 'Off · link shows turned-off notice'}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              updateReportShare(campId, { on: !sh.on });
              toast(!sh.on ? 'Public link turned on.' : 'Public link turned off.', 'info');
            }}
            aria-label="Toggle public link"
            className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
              sh.on ? 'bg-[#52358C]' : 'bg-[#D6CFE5]'
            }`}
          >
            <span
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                sh.on ? 'left-[22px]' : 'left-0.5'
              }`}
            />
          </button>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#3A3350] mb-1.5">Shareable URL</label>
          <div className="flex gap-2">
            <input
              readOnly
              disabled={!sh.on}
              value={pubUrl}
              className="flex-1 px-3 py-2 rounded-xl border border-[#E6E1F0] bg-[#FAF9FC] text-xs font-mono text-[#3A3350] disabled:opacity-50"
            />
            <button
              type="button"
              disabled={!sh.on}
              onClick={copyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              Copy
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#3A3350] mb-1.5">Link expires</label>
          <select
            value={sh.exp}
            onChange={(e) => {
              updateReportShare(campId, { exp: e.target.value });
              toast(`Link expiry set to ${e.target.value}.`);
            }}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] text-sm bg-white"
          >
            {['7 days', '30 days', '90 days', 'Never'].map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => {
            closeModal();
            navigate(`/share/${campId}/public-view`);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#52358C] hover:underline cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          Preview the public view
        </button>
      </div>
    </ModalFrame>
  );
};

const ReportExportModal: React.FC<{ campId: string; filteredIds: number[] }> = ({
  campId,
  filteredIds,
}) => {
  const { closeModal, toast } = useApp();
  const [format, setFormat] = useState<'csv' | 'pdf'>('csv');

  const handleExport = () => {
    closeModal();
    if (format === 'pdf') {
      toast('Opening print dialog for PDF export…', 'info');
      window.setTimeout(() => window.print(), 250);
    } else {
      exportInfluencersCsv(filteredIds, `social-pizzeria-report-${campId}.csv`);
      toast(`Exported CSV · ${filteredIds.length} influencers.`);
    }
  };

  return (
    <ModalFrame
      title="Export report"
      subtitle="Exports use your currently active report filters."
      footer={
        <>
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white text-sm font-bold text-[#3A3350] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </>
      }
    >
      <div className="space-y-2.5">
        <label
          className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer ${
            format === 'csv' ? 'border-[#52358C] bg-[#F3EEFB]' : 'border-[#E6E1F0] bg-white'
          }`}
        >
          <input
            type="radio"
            name="rxf"
            checked={format === 'csv'}
            onChange={() => setFormat('csv')}
            className="mt-1 accent-[#52358C]"
          />
          <div>
            <div className="text-sm font-bold text-[#1D1630]">Influencers CSV</div>
            <div className="text-xs text-[#655E7A]">
              One row per influencer ({filteredIds.length} rows) with live followers, views, and deliverables.
            </div>
          </div>
        </label>
        <label
          className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer ${
            format === 'pdf' ? 'border-[#52358C] bg-[#F3EEFB]' : 'border-[#E6E1F0] bg-white'
          }`}
        >
          <input
            type="radio"
            name="rxf"
            checked={format === 'pdf'}
            onChange={() => setFormat('pdf')}
            className="mt-1 accent-[#52358C]"
          />
          <div>
            <div className="text-sm font-bold text-[#1D1630]">Executive PDF</div>
            <div className="text-xs text-[#655E7A]">
              Opens a clean print-ready layout of this report.
            </div>
          </div>
        </label>
      </div>
    </ModalFrame>
  );
};

const RateCreatorModal: React.FC<{ infId: number }> = ({ infId }) => {
  const { creatorRatings, setCreatorRating, closeModal, toast } = useApp();
  const creator = BY_ID[infId];
  const [stars, setStars] = useState(creatorRatings[infId] || 0);
  const [note, setNote] = useState('');
  if (!creator) return null;

  return (
    <ModalFrame
      title={`Rate ${creator.name}`}
      subtitle="Private feedback. Only your TryGC account manager sees creator ratings."
      footer={
        <>
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white text-sm font-bold text-[#3A3350] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              if (!stars) {
                toast('Pick 1 to 5 stars first.', 'warn');
                return;
              }
              setCreatorRating(infId, stars);
              closeModal();
            }}
            className="px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold cursor-pointer"
          >
            Save rating
          </button>
        </>
      }
    >
      <div className="flex items-center gap-3 pb-4 border-b border-[#EFEBF7] mb-4">
        <CreatorAvatar creator={creator} size={48} />
        <div>
          <div className="text-sm font-bold text-[#1D1630]">{creator.name}</div>
          <div className="text-xs text-[#655E7A]">{mixText(creator)}</div>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-bold text-[#3A3350] mb-2">Rating</label>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setStars(n)}
              aria-label={`${n} stars`}
              className="p-1 cursor-pointer"
            >
              <Star
                className={`w-7 h-7 transition-colors ${
                  n <= stars ? 'fill-[#E8630C] text-[#E8630C]' : 'text-[#D6CFE5]'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-[#3A3350] mb-1.5">Comment (optional)</label>
        <textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="What went well during their visit?"
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] text-sm"
        />
      </div>
    </ModalFrame>
  );
};

const MorePagesModal: React.FC = () => {
  const { navigate, closeModal } = useApp();
  const links = [
    { label: 'Branches', path: '/branches', icon: Building2 },
    { label: 'Scanner', path: '/scanner', icon: QrCode },
    { label: 'Shortlist', path: '/shortlist', icon: Heart },
    { label: 'Package', path: '/billing', icon: CreditCard },
    { label: 'Settings', path: '/settings/brand', icon: Settings },
    { label: 'Help', path: '/help', icon: Headphones },
  ];

  return (
    <ModalFrame title="Workspace pages">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {links.map((l) => {
          const Icon = l.icon;
          return (
            <button
              key={l.path}
              type="button"
              onClick={() => {
                closeModal();
                navigate(l.path);
              }}
              className="flex flex-col items-center gap-2 p-4 rounded-xl border border-[#E6E1F0] bg-[#FAF9FC] hover:border-[#52358C] hover:bg-[#F3EEFB] text-sm font-bold text-[#1D1630] cursor-pointer"
            >
              <Icon className="w-5 h-5 text-[#52358C]" />
              <span>{l.label}</span>
            </button>
          );
        })}
      </div>
    </ModalFrame>
  );
};
