import React, { useEffect, useMemo } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Layers,
  Minus,
  Plus,
  Send,
  Smartphone,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { CreatorAvatar, PlatformBadge } from '../components/PlatformGlyph';
import { ProgressBar } from '../components/SharedUI';
import {
  BRAND,
  BY_ID,
  CATEGORIES,
  CreatorClass,
  fmtCompact,
  fmtNum,
  INFLUENCERS,
  PACKAGE_INFO,
  PLATFORM_LIST,
  PlatformCode,
  REPORT_INFLUENCERS,
  TOP_BY_VIEWS,
} from '../data/trygcData';
import {
  createNewWizard,
  INVITATION_TEMPLATES,
  useApp,
  WizardDraft,
} from '../context/AppContext';

const STEPS = [
  'Service & objective',
  'Brief & attachments',
  'Platforms & audience',
  'Branches & schedule',
  'Package quota',
  'Influencers',
  'Invitation message',
  'Review & submit',
];

const SERVICES = [
  { id: 'Visit', title: 'Branch visit', desc: 'Creators dine at your Riyadh branch and post Stories, Posts, or Reels.' },
  { id: 'Delivery', title: 'Product / delivery box', desc: 'Ship a curated tasting box directly to GCC creators.' },
  { id: 'Event', title: 'Branch opening / event', desc: 'Host a group launch night with coordinated live coverage.' },
];

const OBJECTIVES = [
  'Footfall & table bookings',
  'New menu launch',
  'Brand awareness in Riyadh',
  'Seasonal campaign',
  'Other',
];

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function computeScheduleDays(start: string, end: string, off: number[]): string[] {
  const s = new Date(start + 'T12:00:00');
  const e = new Date(end + 'T12:00:00');
  if (isNaN(s.getTime()) || isNaN(e.getTime()) || e < s) return [];
  const res: string[] = [];
  const cur = new Date(s);
  let guard = 0;
  while (cur <= e && guard < 45) {
    if (!off.includes(cur.getDay())) {
      res.push(cur.toISOString().slice(0, 10));
    }
    cur.setDate(cur.getDate() + 1);
    guard++;
  }
  return res;
}

export const CreateCampaignPage: React.FC<{ stepParam?: string }> = ({ stepParam }) => {
  const {
    wizard,
    wizardSaving,
    wizardSavedAt,
    startWizard,
    updateWizard,
    discardWizard,
    submitCampaign,
    branches,
    favIds,
    navigate,
    openModal,
    toast,
  } = useApp();

  useEffect(() => {
    if (!wizard) {
      startWizard();
    }
  }, [wizard, startWizard]);

  const draft: WizardDraft = wizard || createNewWizard();
  const parsedStep = Math.max(1, Math.min(8, Number(stepParam) || draft.step || 1));

  useEffect(() => {
    if (wizard && parsedStep !== wizard.step) {
      updateWizard((w) => ({ ...w, step: parsedStep, maxStep: Math.max(w.maxStep, parsedStep) }), false);
    }
  }, [parsedStep, wizard, updateWizard]);

  const activeDays = useMemo(
    () => computeScheduleDays(draft.start, draft.end, draft.off),
    [draft.start, draft.end, draft.off]
  );

  const totalVisits = useMemo(() => {
    if (!activeDays.length) return 0;
    if (!draft.adv) return activeDays.length * draft.perDay * Math.max(1, draft.branches.length);
    return (
      activeDays.reduce((sum, d) => sum + (draft.dayT[d] ?? draft.perDay), 0) *
      Math.max(1, draft.branches.length)
    );
  }, [activeDays, draft.adv, draft.dayT, draft.perDay, draft.branches.length]);

  const matchingPool = useMemo(() => {
    return INFLUENCERS.filter((x) => {
      if (draft.plats.length && !draft.plats.some((p) => x.plats.some((xp) => xp[0] === p))) {
        return false;
      }
      if (draft.minF && x.followers < draft.minF) return false;
      if (draft.classes.length && !draft.classes.includes(x.cls)) return false;
      if (draft.gender !== 'all' && x.gender.toLowerCase() !== draft.gender.toLowerCase()) {
        return false;
      }
      return true;
    });
  }, [draft.plats, draft.minF, draft.classes, draft.gender]);

  const pickerPool = useMemo(() => {
    if (draft.isrc === 'picked') return draft.inf.map((id) => BY_ID[id]).filter(Boolean);
    if (draft.isrc === 'fav') return favIds.map((id) => BY_ID[id]).filter(Boolean);
    if (draft.isrc === 'top24') return TOP_BY_VIEWS.slice(0, 24);
    if (draft.isrc === 'all118') return REPORT_INFLUENCERS;
    return matchingPool.slice(0, 30);
  }, [draft.isrc, draft.inf, favIds, matchingPool]);

  const goStep = (next: number) => {
    if (next > parsedStep) {
      if (parsedStep === 1 && (!draft.svc || !draft.obj)) {
        toast('Choose both a service type and campaign objective first.', 'warn');
        return;
      }
      if (parsedStep === 2 && !draft.name.trim()) {
        toast('Enter a campaign name before continuing.', 'warn');
        return;
      }
      if (parsedStep === 3 && !draft.plats.length) {
        toast('Select at least one platform.', 'warn');
        return;
      }
      if (parsedStep === 4 && (!draft.branches.length || !activeDays.length)) {
        toast('Select at least one branch and valid active campaign dates.', 'warn');
        return;
      }
      if (parsedStep === 6 && !draft.inf.length) {
        toast('Pick at least one creator for your campaign.', 'warn');
        return;
      }
    }
    updateWizard((w) => ({ ...w, step: next, maxStep: Math.max(w.maxStep, next) }), false);
    navigate(`/create/${next}`);
  };

  const previewMessage = useMemo(() => {
    const branchName = branches.find((b) => draft.branches.includes(b.id))?.name || 'Ar Rabi';
    return draft.msg
      .replace(/\{first_name\}/g, 'Maha')
      .replace(/\{brand\}/g, BRAND.name)
      .replace(/\{branch\}/g, branchName)
      .replace(/\{campaign\}/g, draft.name || 'Winter Menu Launch')
      .replace(/\{start\}/g, draft.start)
      .replace(/\{end\}/g, draft.end);
  }, [draft.msg, draft.name, draft.start, draft.end, draft.branches, branches]);

  const handleSubmit = () => {
    if (!draft.agree) {
      toast('Please confirm the campaign terms before submitting.', 'warn');
      return;
    }
    submitCampaign(draft, Math.max(totalVisits, draft.inf.length));
    toast('Campaign request submitted to your TryGC account manager.');
    navigate('/submitted', { force: true });
  };

  const overQuota = Math.max(0, totalVisits - PACKAGE_INFO.remaining);

  return (
    <AppShell>
      {/* Top Wizard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1D1630]">Create campaign</h1>
          <p className="text-xs text-[#655E7A] mt-0.5">
            Step {parsedStep} of 8 · {STEPS[parsedStep - 1]}
            {wizardSaving ? ' · Saving draft…' : wizardSavedAt ? ` · Saved ${wizardSavedAt}` : ''}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              discardWizard();
              navigate('/campaigns', { force: true });
            }}
            className="px-3.5 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:bg-[#FAF9FC] text-xs font-bold text-[#655E7A] cursor-pointer"
          >
            Discard draft
          </button>
        </div>
      </div>

      {/* 8-step Stepper Bar */}
      <div className="bg-white border border-[#E6E1F0] rounded-2xl p-3 mb-6 overflow-x-auto">
        <div className="flex items-center gap-1.5 min-w-[760px]">
          {STEPS.map((label, idx) => {
            const num = idx + 1;
            const current = num === parsedStep;
            const done = num < parsedStep;
            const reachable = num <= draft.maxStep;
            return (
              <button
                key={label}
                type="button"
                disabled={!reachable}
                onClick={() => reachable && goStep(num)}
                className={`flex-1 flex items-center gap-2 px-2.5 py-2 rounded-xl text-left transition-colors ${
                  current
                    ? 'bg-[#52358C] text-white'
                    : done
                      ? 'bg-[#F3EEFB] text-[#52358C] cursor-pointer'
                      : reachable
                        ? 'hover:bg-[#FAF9FC] text-[#3A3350] cursor-pointer'
                        : 'text-[#A098B5] cursor-not-allowed'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full text-[11px] font-extrabold grid place-items-center shrink-0 tabular-nums ${
                    current
                      ? 'bg-white text-[#52358C]'
                      : done
                        ? 'bg-[#52358C] text-white'
                        : 'bg-[#EFEBF7] text-[#655E7A]'
                  }`}
                >
                  {done ? <Check className="w-3 h-3" /> : num}
                </span>
                <span className="text-[11.5px] font-bold truncate">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-column layout: Step Form + Sticky Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-white border border-[#E6E1F0] rounded-2xl p-6 shadow-[0_1px_2px_rgba(29,22,48,0.04)] space-y-6">
          {/* STEP 1: Service & Objective */}
          {parsedStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-extrabold text-[#1D1630]">Choose campaign type</h2>
                <p className="text-xs text-[#655E7A] mt-0.5">
                  Select how creators will experience {BRAND.name}.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                  {SERVICES.map((s) => {
                    const active = draft.svc === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => updateWizard((w) => ({ ...w, svc: s.id }))}
                        className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                          active
                            ? 'border-[#52358C] bg-[#F3EEFB] ring-2 ring-[#52358C]/15'
                            : 'border-[#E6E1F0] hover:border-[#9C85D6]'
                        }`}
                      >
                        <div className="text-sm font-extrabold text-[#1D1630]">{s.title}</div>
                        <p className="text-xs text-[#655E7A] mt-1 leading-relaxed">{s.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h2 className="text-base font-extrabold text-[#1D1630]">Primary objective</h2>
                <div className="flex flex-wrap gap-2 mt-3">
                  {OBJECTIVES.map((o) => {
                    const active = draft.obj === o;
                    return (
                      <button
                        key={o}
                        type="button"
                        onClick={() => updateWizard((w) => ({ ...w, obj: o }))}
                        className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#52358C] border-[#52358C] text-white'
                            : 'bg-white border-[#E6E1F0] text-[#3A3350] hover:border-[#9C85D6]'
                        }`}
                      >
                        {o}
                      </button>
                    );
                  })}
                </div>
                {draft.obj === 'Other' && (
                  <input
                    type="text"
                    value={draft.objOther}
                    onChange={(e) => updateWizard((w) => ({ ...w, objOther: e.target.value }))}
                    placeholder="Describe your campaign objective..."
                    className="mt-3 w-full h-10 px-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
                  />
                )}
              </div>
            </div>
          )}

          {/* STEP 2: Brief & Attachments */}
          {parsedStep === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-extrabold text-[#1D1630]">Campaign brief &amp; guidelines</h2>
                <p className="text-xs text-[#655E7A] mt-0.5">
                  Clear deliverables help creators publish on-brand content faster.
                </p>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-1.5">
                  Campaign name *
                </label>
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => updateWizard((w) => ({ ...w, name: e.target.value }))}
                  placeholder="e.g. Social Pizzeria · Winter Wood-Fired Menu"
                  className="w-full h-10 px-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-1.5">
                  Creator brief
                </label>
                <textarea
                  rows={4}
                  value={draft.brief}
                  onChange={(e) => updateWizard((w) => ({ ...w, brief: e.target.value }))}
                  placeholder="Describe the dining experience, hero dishes, and story angle..."
                  className="w-full p-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1D1630] mb-1.5">
                    Required hashtags &amp; mentions
                  </label>
                  <input
                    type="text"
                    value={draft.tags}
                    onChange={(e) => updateWizard((w) => ({ ...w, tags: e.target.value }))}
                    className="w-full h-10 px-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1D1630] mb-1.5">
                    Deliverable format
                  </label>
                  <div className="flex gap-2">
                    {['Story', 'Post', 'Reel'].map((ct) => {
                      const active = draft.ctype.includes(ct);
                      return (
                        <button
                          key={ct}
                          type="button"
                          onClick={() =>
                            updateWizard((w) => ({
                              ...w,
                              ctype: active
                                ? w.ctype.filter((c) => c !== ct)
                                : [...w.ctype, ct],
                            }))
                          }
                          className={`flex-1 h-10 rounded-xl border text-xs font-bold cursor-pointer ${
                            active
                              ? 'bg-[#52358C] border-[#52358C] text-white'
                              : 'bg-white border-[#E6E1F0] text-[#3A3350]'
                          }`}
                        >
                          {ct}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1D1630] mb-1.5">Must include</label>
                  <input
                    type="text"
                    value={draft.must}
                    onChange={(e) => updateWizard((w) => ({ ...w, must: e.target.value }))}
                    className="w-full h-10 px-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1D1630] mb-1.5">Avoid</label>
                  <input
                    type="text"
                    value={draft.avoid}
                    onChange={(e) => updateWizard((w) => ({ ...w, avoid: e.target.value }))}
                    className="w-full h-10 px-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-1.5">
                  Brand attachments
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const fname = `Social-Pizzeria-Menu-2027-${draft.attach.length + 1}.pdf`;
                      updateWizard((w) => ({ ...w, attach: [...w.attach, fname] }));
                      toast(`Attached ${fname}`);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-dashed border-[#9C85D6] bg-[#FAF9FC] hover:bg-[#F3EEFB] text-xs font-bold text-[#52358C] cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Attach menu PDF / brand guide
                  </button>
                  {draft.attach.map((f) => (
                    <span
                      key={f}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#F3EEFB] text-xs font-semibold text-[#52358C]"
                    >
                      {f}
                      <button
                        type="button"
                        onClick={() =>
                          updateWizard((w) => ({
                            ...w,
                            attach: w.attach.filter((x) => x !== f),
                          }))
                        }
                        className="cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Platforms & Audience */}
          {parsedStep === 3 && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-[#1D1630]">Platforms &amp; audience</h2>
                  <p className="text-xs text-[#655E7A] mt-0.5">
                    Target creators who match your preferred channels and tier.
                  </p>
                </div>
                <div className="px-3.5 py-2 rounded-xl bg-[#F3EEFB] text-xs font-extrabold text-[#52358C] tabular-nums">
                  {matchingPool.length} matching creators
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-2">Channels *</label>
                <div className="flex flex-wrap gap-2">
                  {PLATFORM_LIST.slice(0, 3).map(([code, name]) => {
                    const active = draft.plats.includes(code);
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() =>
                          updateWizard((w) => ({
                            ...w,
                            plats: active
                              ? w.plats.filter((p) => p !== code)
                              : [...w.plats, code],
                          }))
                        }
                        className={`px-4 py-2.5 rounded-xl border text-xs font-bold cursor-pointer ${
                          active
                            ? 'bg-[#52358C] border-[#52358C] text-white'
                            : 'bg-white border-[#E6E1F0] text-[#3A3350]'
                        }`}
                      >
                        {name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-[#1D1630]">Minimum followers</span>
                  <span className="text-[#52358C] tabular-nums">{fmtCompact(draft.minF)}</span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={500000}
                  step={5000}
                  value={draft.minF}
                  onChange={(e) => updateWizard((w) => ({ ...w, minF: Number(e.target.value) }))}
                  className="w-full accent-[#52358C]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1D1630] mb-2">Creator class</label>
                  <div className="flex gap-2">
                    {(['A', 'B', 'C'] as CreatorClass[]).map((c) => {
                      const active = draft.classes.includes(c);
                      return (
                        <button
                          key={c}
                          type="button"
                          onClick={() =>
                            updateWizard((w) => ({
                              ...w,
                              classes: active
                                ? w.classes.filter((x) => x !== c)
                                : [...w.classes, c],
                            }))
                          }
                          className={`flex-1 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                            active
                              ? 'bg-[#52358C] border-[#52358C] text-white'
                              : 'bg-white border-[#E6E1F0] text-[#3A3350]'
                          }`}
                        >
                          Class {c}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1D1630] mb-2">Gender</label>
                  <div className="flex gap-2">
                    {['all', 'Male', 'Female'].map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => updateWizard((w) => ({ ...w, gender: g }))}
                        className={`flex-1 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                          draft.gender === g
                            ? 'bg-[#52358C] border-[#52358C] text-white'
                            : 'bg-white border-[#E6E1F0] text-[#3A3350]'
                        }`}
                      >
                        {g === 'all' ? 'All' : g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-2">Categories</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => {
                    const active = draft.cats.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() =>
                          updateWizard((w) => ({
                            ...w,
                            cats: active ? w.cats.filter((c) => c !== cat) : [...w.cats, cat],
                          }))
                        }
                        className={`px-3.5 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                          active
                            ? 'bg-[#52358C] border-[#52358C] text-white'
                            : 'bg-white border-[#E6E1F0] text-[#3A3350]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Branches & Schedule */}
          {parsedStep === 4 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-extrabold text-[#1D1630]">Branches &amp; visit schedule</h2>
                <p className="text-xs text-[#655E7A] mt-0.5">
                  Control daily creator volume so your kitchen and host stand run smoothly.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-2">
                  Participating branches
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {branches.map((b) => {
                    const active = draft.branches.includes(b.id);
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() =>
                          updateWizard((w) => ({
                            ...w,
                            branches: active
                              ? w.branches.filter((x) => x !== b.id)
                              : [...w.branches, b.id],
                          }))
                        }
                        className={`p-3.5 rounded-xl border text-left flex items-center justify-between cursor-pointer ${
                          active
                            ? 'border-[#52358C] bg-[#F3EEFB]'
                            : 'border-[#E6E1F0] hover:border-[#9C85D6]'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-extrabold text-[#1D1630]">{b.name}</div>
                          <div className="text-xs text-[#655E7A]">{b.area}</div>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-md grid place-items-center ${
                            active ? 'bg-[#52358C] text-white' : 'border border-[#CFC5E2]'
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1D1630] mb-1.5">Start date</label>
                  <input
                    type="date"
                    value={draft.start}
                    onChange={(e) => updateWizard((w) => ({ ...w, start: e.target.value }))}
                    className="w-full h-10 px-3 rounded-xl border border-[#E6E1F0] text-sm tabular-nums focus:outline-none focus:border-[#52358C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1D1630] mb-1.5">End date</label>
                  <input
                    type="date"
                    value={draft.end}
                    onChange={(e) => updateWizard((w) => ({ ...w, end: e.target.value }))}
                    className="w-full h-10 px-3 rounded-xl border border-[#E6E1F0] text-sm tabular-nums focus:outline-none focus:border-[#52358C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-2">
                  Days off (no creator visits)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {DAYS.map((d, idx) => {
                    const isOff = draft.off.includes(idx);
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() =>
                          updateWizard((w) => ({
                            ...w,
                            off: isOff ? w.off.filter((x) => x !== idx) : [...w.off, idx],
                          }))
                        }
                        className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                          isOff
                            ? 'bg-[#FFF4EC] border-[#E8630C] text-[#C2410C]'
                            : 'bg-white border-[#E6E1F0] text-[#3A3350]'
                        }`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EFEBF7]">
                <div>
                  <div className="text-xs font-bold text-[#1D1630]">Visits per day (per branch)</div>
                  <div className="text-[11px] text-[#655E7A]">
                    {activeDays.length} active days · {totalVisits} total planned visits
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-[#E6E1F0] rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        updateWizard((w) => ({ ...w, perDay: Math.max(1, w.perDay - 1) }))
                      }
                      className="w-9 h-9 grid place-items-center hover:bg-[#F5F3FA] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm font-extrabold tabular-nums">
                      {draft.perDay}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateWizard((w) => ({ ...w, perDay: Math.min(20, w.perDay + 1) }))
                      }
                      className="w-9 h-9 grid place-items-center hover:bg-[#F5F3FA] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateWizard((w) => ({ ...w, adv: !w.adv }))}
                    className="text-xs font-bold text-[#52358C] hover:underline cursor-pointer"
                  >
                    {draft.adv ? 'Use flat daily cap' : 'Custom per-day caps'}
                  </button>
                </div>
              </div>

              {draft.adv && activeDays.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                  {activeDays.slice(0, 16).map((d) => (
                    <div key={d} className="bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl p-2.5">
                      <div className="text-[11px] font-semibold text-[#655E7A] tabular-nums">
                        {d}
                      </div>
                      <input
                        type="number"
                        min={0}
                        max={20}
                        value={draft.dayT[d] ?? draft.perDay}
                        onChange={(e) =>
                          updateWizard((w) => ({
                            ...w,
                            dayT: { ...w.dayT, [d]: Math.max(0, Number(e.target.value)) },
                          }))
                        }
                        className="mt-1 w-full h-8 px-2 rounded-lg border border-[#E6E1F0] bg-white text-xs font-bold tabular-nums"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* STEP 5: Package Quota */}
          {parsedStep === 5 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-[#1D1630]">Package quota check</h2>
                  <p className="text-xs text-[#655E7A] mt-0.5">
                    Visits are deducted from your active {PACKAGE_INFO.name} only after verified
                    check-in.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FFF4EC] border border-[#FFD9BF] text-[#C2410C] text-xs font-bold shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                  Expires {PACKAGE_INFO.expires}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  [
                    'Remaining in package',
                    `${PACKAGE_INFO.remaining} / ${PACKAGE_INFO.subscribed}`,
                    `${PACKAGE_INFO.used} used · Expires ${PACKAGE_INFO.expires}`,
                  ],
                  ['This campaign', String(totalVisits), `${activeDays.length} active days`],
                  [
                    'Balance after campaign',
                    String(Math.max(0, PACKAGE_INFO.remaining - totalVisits)),
                    overQuota > 0 ? `${overQuota} visits need top-up` : 'Covered by package',
                  ],
                ].map(([k, v, sub]) => (
                  <div key={k} className="bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl p-4">
                    <div className="text-xs font-semibold text-[#655E7A]">{k}</div>
                    <div className="text-2xl font-extrabold text-[#1D1630] tabular-nums mt-1">
                      {v}
                    </div>
                    <div className="text-xs text-[#655E7A] mt-0.5">{sub}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold tabular-nums">
                  <span className="text-[#655E7A]">Projected package utilization</span>
                  <span className="text-[#1D1630]">
                    {Math.min(
                      100,
                      Math.round(((PACKAGE_INFO.used + totalVisits) / PACKAGE_INFO.subscribed) * 100)
                    )}
                    %
                  </span>
                </div>
                <ProgressBar
                  pct={((PACKAGE_INFO.used + totalVisits) / PACKAGE_INFO.subscribed) * 100}
                  tone={overQuota > 0 ? 'orange' : 'plum'}
                />
              </div>

              {overQuota > 0 && (
                <div className="rounded-xl bg-[#FFF4EC] border border-[#FFD9BF] p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#E8630C] shrink-0 mt-0.5" />
                  <div className="text-xs text-[#3A3350] leading-relaxed">
                    <strong className="text-[#1D1630]">
                      Planned visits exceed your remaining quota by {overQuota}.
                    </strong>{' '}
                    You can still submit this request — your account manager Sara M. will attach a
                    top-up quote during review.
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 6: Influencers Picker */}
          {parsedStep === 6 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-[#1D1630]">Select influencers</h2>
                  <p className="text-xs text-[#655E7A] mt-0.5">
                    {draft.inf.length} creator{draft.inf.length === 1 ? '' : 's'} picked for this
                    campaign.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {draft.inf.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        openModal({
                          type: 'batch',
                          ids: draft.inf,
                          sourceLabel: draft.name || 'Campaign draft selection',
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E6E1F0] text-xs font-bold text-[#52358C] hover:bg-[#F3EEFB] cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      Batch analysis
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const ids = pickerPool.slice(0, 24).map((x) => x.id);
                      updateWizard((w) => ({
                        ...w,
                        inf: Array.from(new Set([...w.inf, ...ids])),
                      }));
                      toast(`Added ${ids.length} creators to campaign.`);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#52358C] text-white text-xs font-bold cursor-pointer"
                  >
                    Add visible
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  ['picked', `Picked (${draft.inf.length})`],
                  ['rec', 'Recommended'],
                  ['fav', `Favourites (${favIds.length})`],
                  ['top24', 'Top 24 views'],
                  ['all118', 'All 118 campaign'],
                ].map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => updateWizard((w) => ({ ...w, isrc: k }))}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                      draft.isrc === k
                        ? 'bg-[#52358C] border-[#52358C] text-white'
                        : 'bg-white border-[#E6E1F0] text-[#3A3350]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[420px] overflow-y-auto pr-1">
                {pickerPool.slice(0, 40).map((c) => {
                  const picked = draft.inf.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() =>
                        updateWizard((w) => ({
                          ...w,
                          inf: picked ? w.inf.filter((id) => id !== c.id) : [...w.inf, c.id],
                        }))
                      }
                      className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${
                        picked
                          ? 'border-[#E8630C] bg-[#FFF4EC]/60'
                          : 'border-[#E6E1F0] hover:border-[#9C85D6]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <CreatorAvatar creator={c} size={38} />
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#1D1630] truncate">
                            {c.name}
                          </div>
                          <div className="text-[11px] text-[#655E7A] tabular-nums truncate">
                            {fmtCompact(c.followers)} · {c.city}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-lg grid place-items-center shrink-0 ${
                          picked
                            ? 'bg-[#E8630C] text-white'
                            : 'border border-[#CFC5E2] text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 7: Invitation Message */}
          {parsedStep === 7 && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
              <div className="xl:col-span-7 space-y-4">
                <div>
                  <h2 className="text-lg font-extrabold text-[#1D1630]">Creator invitation</h2>
                  <p className="text-xs text-[#655E7A] mt-0.5">
                    Pick a proven template or customize variables sent to the TryGC creator app.
                  </p>
                </div>

                <div className="space-y-2">
                  {INVITATION_TEMPLATES.map((tpl) => {
                    const active = draft.tpl === tpl.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() =>
                          updateWizard((w) => ({ ...w, tpl: tpl.id, msg: tpl.txt }))
                        }
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-bold cursor-pointer ${
                          active
                            ? 'bg-[#F3EEFB] border-[#52358C] text-[#52358C]'
                            : 'bg-white border-[#E6E1F0] text-[#3A3350]'
                        }`}
                      >
                        {tpl.name}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {['{first_name}', '{brand}', '{branch}', '{campaign}', '{start}', '{end}'].map(
                      (v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() =>
                            updateWizard((w) => ({ ...w, msg: `${w.msg} ${v}` }))
                          }
                          className="px-2 py-1 rounded-md bg-[#F5F3FA] hover:bg-[#EDE6FB] text-[11px] font-mono font-bold text-[#52358C] cursor-pointer"
                        >
                          {v}
                        </button>
                      )
                    )}
                  </div>
                  <textarea
                    rows={7}
                    value={draft.msg}
                    onChange={(e) => updateWizard((w) => ({ ...w, msg: e.target.value }))}
                    className="w-full p-3.5 rounded-xl border border-[#E6E1F0] text-xs leading-relaxed focus:outline-none focus:border-[#52358C]"
                  />
                </div>
              </div>

              {/* Mobile Phone Preview */}
              <div className="xl:col-span-5 flex justify-center">
                <div className="w-full max-w-[270px] rounded-[28px] border-[6px] border-[#1D1630] bg-[#FAF9FC] overflow-hidden shadow-lg flex flex-col">
                  <div className="bg-[#52358C] text-white px-4 py-3 flex items-center gap-2">
                    <Smartphone className="w-4 h-4" />
                    <span className="text-xs font-bold">TryGC Creator App</span>
                  </div>
                  <div className="p-4 flex-1 space-y-3">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#E8630C]">
                      New Invitation · {BRAND.name}
                    </div>
                    <div className="bg-white border border-[#E6E1F0] rounded-xl p-3 text-[11.5px] text-[#3A3350] whitespace-pre-line leading-relaxed">
                      {previewMessage}
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div className="py-2 rounded-lg bg-[#E8630C] text-white text-center text-[11px] font-bold">
                        Accept slot
                      </div>
                      <div className="py-2 rounded-lg border border-[#E6E1F0] bg-white text-[#655E7A] text-center text-[11px] font-bold">
                        Decline
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 8: Review & Submit */}
          {parsedStep === 8 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-extrabold text-[#1D1630]">Review &amp; submit</h2>
                <p className="text-xs text-[#655E7A] mt-0.5">
                  Double-check your brief, schedule, and creator list before sending to TryGC.
                </p>
              </div>

              <div className="divide-y divide-[#EFEBF7] border border-[#E6E1F0] rounded-xl overflow-hidden">
                {[
                  { step: 1, label: 'Service & objective', val: `${draft.svc || 'Visit'} · ${draft.obj || 'Footfall'}` },
                  { step: 2, label: 'Campaign name', val: draft.name || 'Untitled campaign' },
                  { step: 3, label: 'Channels', val: draft.plats.map((p) => p.toUpperCase()).join(', ') },
                  {
                    step: 4,
                    label: 'Schedule',
                    val: `${draft.start} to ${draft.end} · ${totalVisits} visits across ${draft.branches.length} branch(es)`,
                  },
                  { step: 6, label: 'Influencers selected', val: `${draft.inf.length} creators` },
                ].map((row) => (
                  <div key={row.step} className="p-4 flex items-center justify-between gap-3 bg-white">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#655E7A]">
                        {row.label}
                      </div>
                      <div className="text-sm font-bold text-[#1D1630] mt-0.5">{row.val}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => goStep(row.step)}
                      className="text-xs font-bold text-[#52358C] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </div>

              <label className="flex items-start gap-2.5 p-4 rounded-xl bg-[#FAF9FC] border border-[#E6E1F0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.agree}
                  onChange={(e) => updateWizard((w) => ({ ...w, agree: e.target.checked }))}
                  className="mt-0.5 accent-[#52358C]"
                />
                <span className="text-xs text-[#3A3350] leading-relaxed">
                  I confirm the branch visit details and hosting allowance for{' '}
                  <strong>{BRAND.name}</strong> and authorize TryGC to review and dispatch
                  invitations.
                </span>
              </label>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="pt-5 border-t border-[#EFEBF7] flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={parsedStep === 1}
              onClick={() => goStep(parsedStep - 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E6E1F0] bg-white hover:bg-[#FAF9FC] text-xs font-bold text-[#1D1630] disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>

            {parsedStep < 8 ? (
              <button
                type="button"
                onClick={() => goStep(parsedStep + 1)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Continue
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#E8630C] hover:bg-[#C2410C] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Submit campaign request
              </button>
            )}
          </div>
        </div>

        {/* Sticky Summary Sidebar */}
        <aside className="lg:col-span-4 bg-white border border-[#E6E1F0] rounded-2xl p-5 sticky top-20 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-[#1D1630]">Live campaign summary</h3>
            <span className="text-[11px] font-bold text-[#52358C] bg-[#F3EEFB] px-2 py-0.5 rounded-md tabular-nums">
              {parsedStep}/8
            </span>
          </div>
          <dl className="space-y-2.5 text-xs">
            <div className="flex justify-between">
              <dt className="text-[#655E7A]">Campaign</dt>
              <dd className="font-bold text-[#1D1630] truncate max-w-[170px]">
                {draft.name || 'Not named yet'}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#655E7A]">Service</dt>
              <dd className="font-bold text-[#1D1630]">{draft.svc || '—'}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#655E7A]">Channels</dt>
              <dd className="flex gap-1">
                {draft.plats.map((p) => (
                  <PlatformBadge key={p} code={p} size="sm" />
                ))}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#655E7A]">Planned visits</dt>
              <dd className="font-bold text-[#1D1630] tabular-nums">{totalVisits}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#655E7A]">Selected creators</dt>
              <dd className="font-bold text-[#E8630C] tabular-nums">{draft.inf.length}</dd>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#EFEBF7]">
              <dt className="text-[#655E7A]">Package quota</dt>
              <dd className="font-extrabold text-[#52358C] tabular-nums">
                {PACKAGE_INFO.remaining} / {PACKAGE_INFO.subscribed} left
              </dd>
            </div>
            <div className="flex justify-between items-center">
              <dt className="text-[#655E7A]">Quota expiry</dt>
              <dd className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF4EC] border border-[#FFD9BF] text-[#C2410C] text-[11px] font-bold">
                <Calendar className="w-3 h-3" />
                Expires {PACKAGE_INFO.expires}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </AppShell>
  );
};

export const SubmittedPage: React.FC = () => {
  const { lastSubmitted, navigate } = useApp();
  const sub = lastSubmitted || { id: 'REQ-101', inf: 12, v: 36, over: 0 };

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto py-6">
        <div className="relative bg-white border border-[#E6E1F0] rounded-2xl p-8 text-center shadow-sm overflow-hidden">
          <div className="w-16 h-16 rounded-2xl bg-[#E7F7F0] text-[#158057] grid place-items-center mx-auto mb-4">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F3EEFB] text-[#52358C] text-xs font-extrabold tabular-nums">
            <Sparkles className="w-3.5 h-3.5" />
            Reference #{sub.id}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D1630] mt-3">
            Campaign request submitted
          </h1>
          <p className="text-sm text-[#655E7A] mt-2 max-w-md mx-auto">
            Your account manager Sara M. has received your brief and creator list. Expect
            confirmation within 4 business hours.
          </p>

          <div className="grid grid-cols-3 gap-3 my-6">
            {[
              ['Selected creators', fmtNum(sub.inf)],
              ['Planned visits', fmtNum(sub.v)],
              ['Status', 'In review'],
            ].map(([k, v]) => (
              <div key={k} className="bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl p-3.5">
                <div className="text-[11px] font-semibold text-[#655E7A]">{k}</div>
                <div className="text-lg font-extrabold text-[#1D1630] tabular-nums mt-0.5">{v}</div>
              </div>
            ))}
          </div>

          <div className="text-left bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl p-4 mb-6 space-y-2.5">
            <div className="text-xs font-extrabold text-[#1D1630]">What happens next</div>
            {[
              'TryGC reviews your brief and branch schedule (under 4 hours).',
              'Invitations go live to your chosen creators inside the TryGC app.',
              'Branch staff verify check-ins with the 6-digit QR scanner.',
              'Stories, Posts, and Reels populate automatically in your bilingual report.',
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs text-[#3A3350]">
                <span className="w-5 h-5 rounded-full bg-[#52358C] text-white text-[10px] font-bold grid place-items-center shrink-0">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate(`/campaign/${sub.id}`)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              View campaign
            </button>
            <button
              type="button"
              onClick={() => navigate('/campaigns')}
              className="px-5 py-2.5 rounded-xl border border-[#E6E1F0] bg-white hover:bg-[#FAF9FC] text-xs font-bold text-[#1D1630] cursor-pointer"
            >
              All campaigns
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
