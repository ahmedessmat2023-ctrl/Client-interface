import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Calendar,
  Clock,
  Layers,
  MapPin,
  Plus,
  Users,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import {
  CreatorAvatar,
  PlatformBadge,
  StatusLabel,
} from '../components/PlatformGlyph';
import {
  Breadcrumbs,
  ContentTile,
  DailyVisitsChart,
  InfluencerCollection,
  PageHeader,
  PlatformDeliveryGrid,
  ProgressBar,
} from '../components/SharedUI';
import {
  BY_ID,
  covDate,
  fmtCompact,
  fmtDateLong,
  fmtNum,
  LA,
  LC,
  mixText,
  PLATFORM_NAMES,
  PlatformCode,
  REPORT_INFLUENCERS,
  TOP_BY_VIEWS,
} from '../data/trygcData';
import { useApp } from '../context/AppContext';

export const CampaignsPage: React.FC = () => {
  const { campaigns, wizard, navigate, startWizard } = useApp();
  const [statusTab, setStatusTab] = useState<'All' | 'Live' | 'In review' | 'Completed'>('All');

  const list = useMemo(() => {
    if (statusTab === 'All') return campaigns;
    return campaigns.filter((c) => c.status === statusTab);
  }, [campaigns, statusTab]);

  const counts = {
    All: campaigns.length,
    Live: campaigns.filter((c) => c.status === 'Live').length,
    'In review': campaigns.filter((c) => c.status === 'In review').length,
    Completed: campaigns.filter((c) => c.status === 'Completed').length,
  };

  return (
    <AppShell>
      <PageHeader
        title="Campaigns"
        subtitle="Manage branch visit requests, live monitoring, and completed campaign reports."
        actions={
          <button
            type="button"
            onClick={() => {
              startWizard();
              navigate('/create/1');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E8630C] hover:bg-[#C2410C] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            Create campaign
          </button>
        }
      />

      {wizard && (
        <div className="mb-5 bg-[#FFF4EC] border border-[#FFD9BF] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-sm font-extrabold text-[#1D1630]">
              Draft in progress: {wizard.name || 'Untitled campaign'}
            </div>
            <div className="text-xs text-[#655E7A] mt-0.5">
              Step {wizard.step} of 8 · {wizard.inf.length} creator{wizard.inf.length === 1 ? '' : 's'}{' '}
              selected
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate(`/create/${wizard.step}`)}
            className="px-4 py-2 rounded-xl bg-[#E8630C] hover:bg-[#C2410C] text-white text-xs font-bold shrink-0 cursor-pointer"
          >
            Resume draft
          </button>
        </div>
      )}

      {/* Status filter tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        {(['All', 'Live', 'In review', 'Completed'] as const).map((tab) => {
          const active = statusTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusTab(tab)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#52358C] border-[#52358C] text-white'
                  : 'bg-white border-[#E6E1F0] text-[#3A3350] hover:border-[#9C85D6]'
              }`}
            >
              <span>{tab}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10.5px] tabular-nums ${
                  active ? 'bg-white/20 text-white' : 'bg-[#F5F3FA] text-[#655E7A]'
                }`}
              >
                {counts[tab]}
              </span>
            </button>
          );
        })}
      </div>

      {!list.length ? (
        <div className="bg-white border border-[#E6E1F0] rounded-2xl p-12 text-center">
          <p className="text-base font-extrabold text-[#1D1630]">
            No campaigns in “{statusTab}” right now
          </p>
          <p className="text-xs text-[#655E7A] mt-1">
            Launch a new branch visit campaign or switch back to All campaigns.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {list.map((c) => {
            const pct = c.target ? Math.min(100, Math.round((c.done / c.target) * 100)) : 0;
            const isMain = c.id === String(LC.id);
            return (
              <div
                key={c.id}
                className="bg-white border border-[#E6E1F0] rounded-2xl p-5 shadow-[0_1px_2px_rgba(29,22,48,0.04)] flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusLabel status={c.status} />
                    <span className="text-xs font-bold text-[#655E7A]">#{c.id}</span>
                    <span className="text-xs text-[#655E7A]">· {c.svc} campaign</span>
                    <span className="text-xs text-[#655E7A]">
                      · {c.start} – {c.end}
                    </span>
                  </div>
                  <h2 className="text-base font-extrabold text-[#1D1630] truncate">{c.name}</h2>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#655E7A] tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#E8630C]" />
                      {c.where}
                    </span>
                    <span>
                      <strong className="text-[#1D1630]">{c.inf.length}</strong> creators
                    </span>
                    {isMain && (
                      <>
                        <span>
                          <strong className="text-[#1D1630]">{fmtCompact(LA.total_followers)}</strong>{' '}
                          followers
                        </span>
                        <span>
                          <strong className="text-[#1D1630]">{fmtNum(LA.total_media)}</strong>{' '}
                          coverages
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="w-full lg:w-52 shrink-0 space-y-1.5">
                  <div className="flex justify-between text-xs font-bold tabular-nums">
                    <span className="text-[#655E7A]">
                      {c.done} / {c.target} visits
                    </span>
                    <span className="text-[#1D1630]">{pct}%</span>
                  </div>
                  <ProgressBar pct={pct} tone={c.status === 'Completed' ? 'plum' : 'orange'} />
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {isMain && (
                    <button
                      type="button"
                      onClick={() => navigate(`/report/${c.id}`)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <BarChart3 className="w-3.5 h-3.5" />
                      View report
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => navigate(`/campaign/${c.id}`)}
                    className="px-4 py-2 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] hover:bg-[#F3EEFB] text-xs font-bold text-[#1D1630] transition-colors cursor-pointer"
                  >
                    Open
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AppShell>
  );
};

export const CampaignDetailPage: React.FC<{ idParam?: string; tabParam?: string }> = ({
  idParam,
  tabParam,
}) => {
  const { campaigns, navigate, openModal } = useApp();
  const camp = campaigns.find((c) => c.id === idParam) || campaigns[0];
  const isMain = camp.id === String(LC.id);

  const tab: 'overview' | 'influencers' | 'content' | 'visits' | 'brief' =
    tabParam === 'influencers' ||
    tabParam === 'content' ||
    tabParam === 'visits' ||
    tabParam === 'brief'
      ? tabParam
      : 'overview';

  const [contentPl, setContentPl] = useState<'all' | PlatformCode>('all');
  const [contentLimit, setContentLimit] = useState(24);

  const creators = useMemo(
    () => camp.inf.map((id) => BY_ID[id]).filter(Boolean),
    [camp.inf]
  );

  const allContent = useMemo(() => {
    const arr: { creator: (typeof creators)[number]; item: (typeof creators)[number]['items'][number]; idx: number }[] = [];
    creators.forEach((c) => {
      c.items.forEach((it, idx) => {
        if (contentPl === 'all' || it.pl === contentPl) {
          arr.push({ creator: c, item: it, idx });
        }
      });
    });
    return arr.sort((a, b) => b.item.v - a.item.v);
  }, [creators, contentPl]);

  const top5 = isMain ? TOP_BY_VIEWS.slice(0, 5) : creators.slice(0, 5);
  const visitedList = useMemo(
    () =>
      (isMain ? REPORT_INFLUENCERS : creators)
        .filter((x) => x.date)
        .sort((a, b) => String(b.date).localeCompare(String(a.date))),
    [isMain, creators]
  );

  return (
    <AppShell>
      <Breadcrumbs items={[{ label: 'Campaigns', to: '/campaigns' }, { label: camp.name }]} />

      {/* Campaign Header */}
      <section className="bg-white border border-[#E6E1F0] rounded-2xl p-6 shadow-[0_1px_2px_rgba(29,22,48,0.04)] mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <StatusLabel status={camp.status} />
              <span className="text-xs font-bold text-[#655E7A]">#{camp.id}</span>
              <span className="text-xs text-[#655E7A]">· {camp.svc} campaign</span>
              <span className="text-xs text-[#655E7A]">· {camp.where}</span>
            </div>
            <h1 className="text-2xl font-extrabold text-[#1D1630]">{camp.name}</h1>
            <p className="text-xs text-[#655E7A] flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#52358C]" />
                {camp.start} – {camp.end}
              </span>
              {isMain && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#E8630C]" />
                  {LC.from} – {LC.to} · up to {LC.guests} guests
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                openModal({
                  type: 'batch',
                  ids: creators.map((x) => x.id),
                  sourceLabel: camp.name,
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] text-xs font-bold text-[#52358C] cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              Batch analysis
            </button>
            {isMain && (
              <button
                type="button"
                onClick={() => navigate(`/report/${camp.id}`)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                Open full report
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto border-b border-[#E6E1F0] mb-6">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'influencers', label: `Influencers (${creators.length})` },
          { id: 'content', label: `Published content (${allContent.length})` },
          { id: 'visits', label: `Visits log (${visitedList.length})` },
          { id: 'brief', label: 'Brief' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() =>
              navigate(t.id === 'overview' ? `/campaign/${camp.id}` : `/campaign/${camp.id}/${t.id}`)
            }
            className={`px-4 py-3 text-sm font-bold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
              tab === t.id
                ? 'border-[#52358C] text-[#52358C]'
                : 'border-transparent text-[#655E7A] hover:text-[#1D1630]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* OVERVIEW TAB */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              [
                'Influencers delivered',
                `${camp.done} / ${camp.target}`,
                `${camp.missed} missed · ${Math.round((camp.done / Math.max(1, camp.target)) * 100)}% target`,
              ],
              [
                'Combined followers',
                isMain
                  ? fmtCompact(LA.total_followers)
                  : fmtCompact(creators.reduce((s, x) => s + x.followers, 0)),
                'Across all campaign channels',
              ],
              [
                'Total coverages',
                isMain ? fmtNum(LA.total_media) : String(allContent.length),
                isMain ? `${LA.stories} stories · ${LA.posts} posts · ${LA.reels} reels` : 'Verified media',
              ],
              [
                'Verified visits',
                isMain ? '111' : String(camp.done),
                'Ar Rabi branch check-ins',
              ],
            ].map(([k, v, sub]) => (
              <div key={k} className="bg-white border border-[#E6E1F0] rounded-2xl p-5">
                <div className="text-xs font-semibold text-[#655E7A]">{k}</div>
                <div className="text-2xl font-extrabold text-[#1D1630] tabular-nums mt-1.5">{v}</div>
                <div className="text-xs text-[#655E7A] mt-1">{sub}</div>
              </div>
            ))}
          </div>

          {isMain && <PlatformDeliveryGrid />}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 bg-white border border-[#E6E1F0] rounded-2xl p-6 flex flex-col justify-between">
              <div className="mb-4">
                <h2 className="text-base font-extrabold text-[#1D1630]">Daily verified visits</h2>
                <p className="text-xs text-[#655E7A] mt-0.5">
                  Creator check-ins recorded at Ar Rabi across the campaign window.
                </p>
              </div>
              <DailyVisitsChart />
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E6E1F0] rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-extrabold text-[#1D1630]">Top 5 performers</h2>
                <button
                  type="button"
                  onClick={() => navigate(`/campaign/${camp.id}/influencers`)}
                  className="text-xs font-bold text-[#52358C] hover:underline cursor-pointer"
                >
                  View all
                </button>
              </div>
              <div className="space-y-3">
                {top5.map((x, idx) => (
                  <button
                    key={x.id}
                    type="button"
                    onClick={() => navigate(`/influencer/${x.id}`)}
                    className="w-full flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-[#FAF9FC] border border-transparent hover:border-[#EFEBF7] text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xs font-extrabold text-[#9C85D6] w-4 tabular-nums">
                        #{idx + 1}
                      </span>
                      <CreatorAvatar creator={x} size={36} />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#1D1630] truncate">{x.name}</div>
                        <div className="text-[11px] text-[#655E7A] truncate">{mixText(x)}</div>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs font-extrabold text-[#1D1630] tabular-nums">
                        {fmtCompact(x.avgv || x.followers)}
                      </div>
                      <div className="text-[10.5px] text-[#655E7A]">
                        {x.avgv ? 'views' : 'followers'}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* INFLUENCERS TAB */}
      {tab === 'influencers' && (
        <InfluencerCollection
          creators={creators}
          label={`${camp.name} influencers`}
          initialLimit={24}
          cols={3}
          showCsv
        />
      )}

      {/* CONTENT TAB */}
      {tab === 'content' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex p-1 rounded-xl bg-[#F3EEFB] border border-[#E6E1F0]">
              {[
                ['all', 'All'],
                ['tt', 'TikTok'],
                ['ig', 'Instagram'],
                ['sc', 'Snapchat'],
              ].map(([code, lbl]) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setContentPl(code as 'all' | PlatformCode);
                    setContentLimit(24);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    contentPl === code ? 'bg-[#52358C] text-white' : 'text-[#655E7A]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <span className="text-xs font-bold text-[#655E7A] tabular-nums">
              {fmtNum(allContent.length)} items
            </span>
          </div>

          {!allContent.length ? (
            <div className="bg-white border border-[#E6E1F0] rounded-2xl p-12 text-center text-sm font-bold text-[#655E7A]">
              No published content recorded yet for this filter.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
                {allContent.slice(0, contentLimit).map((row, i) => (
                  <ContentTile
                    key={`${row.creator.id}-${row.idx}-${i}`}
                    item={row.item}
                    creator={row.creator}
                    itemIndex={row.idx}
                  />
                ))}
              </div>
              {allContent.length > contentLimit && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setContentLimit((l) => l + 24)}
                    className="px-5 py-2.5 rounded-xl border border-[#E6E1F0] bg-white hover:bg-[#F3EEFB] text-xs font-bold text-[#52358C] cursor-pointer"
                  >
                    Show {Math.min(24, allContent.length - contentLimit)} more
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* VISITS TAB */}
      {tab === 'visits' && (
        <div className="space-y-5">
          <div className="bg-white border border-[#E6E1F0] rounded-2xl p-6">
            <h2 className="text-base font-extrabold text-[#1D1630] mb-4">
              Verified branch check-ins by day
            </h2>
            <DailyVisitsChart />
          </div>

          <div className="bg-white border border-[#E6E1F0] rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-[#E6E1F0] bg-[#FAF9FC] text-[11px] font-bold uppercase tracking-wider text-[#655E7A]">
                    <th className="py-3 px-4">Influencer</th>
                    <th className="py-3 px-3">Branch</th>
                    <th className="py-3 px-3">Platforms</th>
                    <th className="py-3 px-3">Deliverables</th>
                    <th className="py-3 px-4 text-right">Visit / coverage date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEBF7] text-sm">
                  {visitedList.slice(0, 30).map((x) => (
                    <tr key={x.id} className="hover:bg-[#FAF9FC]">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <CreatorAvatar creator={x} size={36} />
                          <div>
                            <button
                              type="button"
                              onClick={() => navigate(`/influencer/${x.id}`)}
                              className="font-bold text-[#1D1630] hover:text-[#52358C] cursor-pointer"
                            >
                              {x.name}
                            </button>
                            <div className="text-xs text-[#655E7A]">{x.handle}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-xs font-semibold text-[#3A3350]">Ar Rabi</td>
                      <td className="py-3 px-3">
                        <div className="flex flex-wrap gap-1">
                          {x.plats.map(([c]) => (
                            <PlatformBadge key={c} code={c} size="sm" />
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-xs text-[#655E7A]">{mixText(x)}</td>
                      <td className="py-3 px-4 text-right text-xs font-semibold text-[#1D1630] tabular-nums">
                        {covDate(x)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* BRIEF TAB */}
      {tab === 'brief' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 bg-white border border-[#E6E1F0] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#1D1630]">Campaign brief</h2>
              <span className="text-xs font-bold text-[#52358C] bg-[#F3EEFB] px-2.5 py-1 rounded-lg">
                Original Arabic brief
              </span>
            </div>
            <div
              dir="rtl"
              className="font-ar bg-[#FAF9FC] border border-[#EFEBF7] rounded-xl p-5 text-sm text-[#1D1630] leading-8 whitespace-pre-line"
            >
              {LC.brief}
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-[#E6E1F0] rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-extrabold text-[#1D1630]">Campaign logistics</h2>
            <dl className="space-y-3 text-xs">
              {[
                ['Campaign code', LC.camp_code],
                ['Package tier', `${LC.tier} visit package`],
                ['Window', `${fmtDateLong(LC.start)} – ${fmtDateLong(LC.end)}`],
                ['Visit hours', `${LC.from} – ${LC.to}`],
                ['Allowed guests', `Up to ${LC.guests} guests per visit`],
                ['Channels', (['sc', 'ig', 'tt'] as PlatformCode[]).map((c) => PLATFORM_NAMES[c]).join(', ')],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between py-2 border-b border-[#EFEBF7] last:border-0">
                  <dt className="text-[#655E7A] font-medium">{k}</dt>
                  <dd className="font-bold text-[#1D1630] tabular-nums text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/scanner')}
                className="w-full py-2.5 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Users className="w-3.5 h-3.5" />
                Open visit scanner
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
};
