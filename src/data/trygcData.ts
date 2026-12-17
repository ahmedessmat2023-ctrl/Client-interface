import rawLive from './rawLiveData.json';
import imageManifest from './imageManifest.json';

export type PlatformCode = 'ig' | 'tt' | 'sc' | 'yt' | 'x' | 'fb';
export type ContentType = 'Story' | 'Post' | 'Reel';
export type CreatorClass = 'A' | 'B' | 'C';

export interface ContentItem {
  pl: PlatformCode;
  type: ContentType;
  d: string;
  v: number;
  l: number;
  c: number;
  s: number;
  th?: string;
}

export interface Influencer {
  id: number;
  src: 'report' | 'trygc';
  name: string;
  handle: string;
  handles: Partial<Record<PlatformCode, string>>;
  gender: string;
  country: string;
  city: string;
  cls: CreatorClass;
  active: boolean;
  plats: [PlatformCode, number][];
  followers: number;
  er: number;
  cats: string[];
  avgv: number;
  tl: number;
  tc: number;
  ts: number;
  items: ContentItem[];
  hero: string | null;
  date: string | null;
  mix: { Reel: number; Story: number; Post: number };
  uses: number;
  dist: number;
  region: string;
  brands: number[];
  verified: boolean;
  gi: number;
}

export interface TopContentRow {
  pl: 'tiktok' | 'instagram' | 'snapchat';
  user: string;
  inf: number;
  v: number;
  l: number;
  c: number;
  th?: string;
  mt: string;
}

export interface BranchItem {
  id: string;
  name: string;
  area: string;
  status: 'Open' | 'Opening soon';
  since: string;
  visits: number;
  manager: string;
  hours: string;
  x: number;
  y: number;
}

export interface CampaignItem {
  id: string;
  name: string;
  svc: string;
  status: 'Live' | 'In review' | 'Scheduled' | 'Draft' | 'Completed';
  start: string;
  end: string;
  where: string;
  inf: number[];
  target: number;
  done: number;
  missed: number;
  tier?: string;
  code?: string;
  isNew?: boolean;
}

export interface ShortlistItem {
  id: string;
  name: string;
  icon: string;
  color: string;
  note?: string;
  ids: number[];
}

export interface NotificationItem {
  id: string;
  t: string;
  d: string;
  ago: string;
  day: 'Recent' | 'Earlier';
  cat: 'Campaigns' | 'Package' | 'Influencers' | 'System';
  ic: string;
  c: string;
  to: string;
  unread: boolean;
  cta: string;
}

export interface ScanRecord {
  code: string;
  inf: number | null;
  br: string;
  t: string;
  ok: boolean;
}

export interface TeamMember {
  n: string;
  e: string;
  r: 'Admin' | 'Editor' | 'Viewer';
  p?: boolean;
}

// Raw live JSON structure
export const LIVE = rawLive as unknown as {
  brand: { name: string; handle: string };
  campaign: {
    id: number;
    name: string;
    type: string;
    start: string;
    end: string;
    from: string;
    to: string;
    tier: string;
    guests: number;
    brief: string;
    camp_code: string;
    target: { target_reach: number; target_total: number };
    days_logs: { days: string[]; influencers: number[]; followers: number[] };
  };
  agg: {
    total_influencers: number;
    achieved_influencers: number;
    missed_influencers: number;
    males: number;
    females: number;
    total_followers: number;
    total_followers_per_channels: number;
    impressions: number;
    reach: number;
    views: number;
    likes: number;
    comments: number;
    shares: number;
    saves: number;
    stories: number;
    posts: number;
    reels: number;
    total_media: number;
  };
  nat: { country_id: number; country_name: string; country_name_en: string; influencers_count: number; percentage: number }[];
  channels: { name: string; stories: number; posts: number; reels: number; total: number }[];
  inter: { name: string; data: { title: string; value: number }[] }[];
  top: TopContentRow[];
  branches: { id: number; name: string; count: number; percentage: number }[];
  states: { id: number; name: string; count: number; percentage: number }[];
  cities: { id: number; name: string; count: number; percentage: number }[];
  infs: {
    id: number;
    name: string;
    handle: string;
    gender: string;
    fol: number;
    plats: [PlatformCode, number][];
    handles: Partial<Record<PlatformCode, string>>;
    er?: number;
    tv: number;
    tl: number;
    tc: number;
    ts: number;
    items: ContentItem[];
    hero?: string;
    date?: string;
    campaigns?: number;
  }[];
};

export const IMG_MAP = imageManifest as Record<string, string>;
export const GC_LOGO_URL = '/assets/trygc/gc-logo.png';
export const BRAND_LOGO_URL = IMG_MAP.logo || '';

export const BRAND = {
  name: 'The Social Pizzeria',
  handle: '@social_pizzeriaa',
  short: 'SP',
  city: 'Riyadh',
  country: 'Saudi Arabia',
};

export const CLS_RULE = 'Class by total followers: A 500K+, B 50K–500K, C under 50K';

export const PLATFORM_NAMES: Record<PlatformCode, string> = {
  ig: 'Instagram',
  tt: 'TikTok',
  sc: 'Snapchat',
  yt: 'YouTube',
  x: 'X',
  fb: 'Facebook',
};

export const PLATFORM_LIST: [PlatformCode, string][] = [
  ['ig', 'Instagram'],
  ['tt', 'TikTok'],
  ['sc', 'Snapchat'],
  ['yt', 'YouTube'],
  ['x', 'X'],
  ['fb', 'Facebook'],
];

export const PLATFORM_COLORS: Record<PlatformCode, string> = {
  ig: '#C13584',
  tt: '#111111',
  sc: '#D9AD00',
  yt: '#E62117',
  x: '#262626',
  fb: '#1877F2',
};

export const GRADIENTS: [string, string][] = [
  ['#52358C', '#7255B5'],
  ['#E8630C', '#F28B45'],
  ['#6143A3', '#9C85D6'],
  ['#C2410C', '#F28B45'],
  ['#381F68', '#7255B5'],
  ['#0F6E5A', '#2BA585'],
  ['#7D3483', '#C463A2'],
  ['#2E5AA8', '#608FD6'],
  ['#9C5B14', '#D9943B'],
  ['#52358C', '#E8630C'],
];

const CITYLL: Record<string, [number, number]> = {
  Riyadh: [24.7136, 46.6753],
  "Ha'il": [27.5114, 41.7208],
  Dammam: [26.4207, 50.0888],
  Najran: [17.5656, 44.2289],
  Dhahran: [26.2361, 50.0393],
  Jubail: [27.0046, 49.646],
  'Al Ahsa': [25.3833, 49.5864],
  Jeddah: [21.4858, 39.1925],
  'Kuwait City': [29.3759, 47.9774],
  'Abdullah as-Salim': [29.3378, 48.013],
  Dubai: [25.2048, 55.2708],
  Doha: [25.2854, 51.531],
};

function kmToRiyadh(city: string): number {
  const a = CITYLL.Riyadh;
  const b = CITYLL[city] || a;
  const R = 6371;
  const r = Math.PI / 180;
  const dl = (b[0] - a[0]) * r;
  const dg = (b[1] - a[1]) * r;
  const h =
    Math.sin(dl / 2) * Math.sin(dl / 2) +
    Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dg / 2) * Math.sin(dg / 2);
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

export function clsOf(f: number): CreatorClass {
  return f >= 500000 ? 'A' : f >= 50000 ? 'B' : 'C';
}

const TGC_NEW: [string, string, string, string, string, [PlatformCode, number][], number][] = [
  ['Jousef', 'fatjousef.kw', 'Kuwait', 'Kuwait City', 'Male', [['ig', 58300], ['tt', 31400]], 89700],
  ['Nouf Aldousari', 'nonf502n', 'Saudi Arabia', 'Riyadh', 'Female', [['tt', 1800], ['sc', 0]], 1800],
  ['Mohamed', 'mo77su2', 'Saudi Arabia', "Ha'il", 'Male', [['tt', 1000]], 1000],
  ['zahra', 'zahrass50', 'Saudi Arabia', 'Dammam', 'Female', [['tt', 1000]], 1000],
  ['bayan jassas', 'bayan_jassas', 'Saudi Arabia', 'Riyadh', 'Female', [['tt', 59200]], 59200],
  ['YZN', 'y47.z', 'Saudi Arabia', 'Najran', 'Male', [['tt', 1000]], 1000],
  ['Durjoy Datta', 'durjoydatta', 'UAE', 'Dubai', '', [['ig', 1200000]], 1200000],
  ['SHAIMA', 'shimi_1995', 'Saudi Arabia', 'Riyadh', 'Female', [['tt', 8700]], 8900],
  ['gee.a77', 'gee.a77', 'Saudi Arabia', 'Dhahran', 'Female', [['tt', 71400]], 71400],
  ['blog_swary', 'swary.10', 'Qatar', 'Doha', 'Female', [['ig', 15400], ['tt', 1600], ['sc', 0]], 17000],
  ['hli.01l', 'hli.01l', 'Saudi Arabia', 'Jubail', 'Female', [['tt', 1200]], 1200],
  ['Hussain', 'byhussain.kh', 'Saudi Arabia', 'Al Ahsa', 'Male', [['tt', 1400], ['ig', 1300], ['sc', 0]], 2700],
  ['sarmad', 'sarmad', 'Kuwait', 'Abdullah as-Salim', 'Male', [['ig', 954400]], 954400],
  ['riyadh_roads', 'riyadh_roads', 'Saudi Arabia', 'Riyadh', 'Female', [['tt', 1300]], 1300],
  ['Teem', 'teemsl', 'Saudi Arabia', 'Jeddah', 'Female', [['tt', 3100]], 3100],
  ['Asma Ahmed', 'asmaahmedakl', 'Saudi Arabia', 'Riyadh', 'Female', [['tt', 10300], ['ig', 8700]], 19000],
  ['Hajar Thamer', 'j0j06i', 'Saudi Arabia', 'Riyadh', 'Female', [['tt', 18800]], 18800],
  ['Maram', 'mrmor46', 'Saudi Arabia', 'Riyadh', 'Female', [['tt', 7600]], 7600],
  ['MacMac', 'mafamac', 'Saudi Arabia', 'Riyadh', 'Male', [['tt', 5300]], 5300],
  ['Talal', 'tsq.25', 'Saudi Arabia', 'Riyadh', 'Male', [['tt', 2300]], 2300],
];

const TG_HANDLES: Record<string, Partial<Record<PlatformCode, string>>> = {
  'byhussain.kh': { ig: 'htk.45' },
  asmaahmedakl: { ig: 'asooo.m89' },
};

const REGION_MAP: Record<string, string> = {
  Riyadh: 'Central Region',
  "Ha'il": 'Northern Region',
  Najran: 'Southern Region',
  Jeddah: 'Western Region',
};

export const INFLUENCERS: Influencer[] = (() => {
  const list: Influencer[] = [];
  let gi = 0;

  for (const r of LIVE.infs) {
    let plats = r.plats
      .filter((p) => p[1] > 0 || r.items.some((it) => it.pl === p[0]))
      .sort((a, b) => b[1] - a[1]);
    if (!plats.length) plats = r.plats.slice(0, 1);

    const mix = { Reel: 0, Story: 0, Post: 0 };
    for (const it of r.items) {
      mix[it.type] = (mix[it.type] || 0) + 1;
    }

    list.push({
      id: r.id,
      src: 'report',
      name: r.name,
      handle: '@' + r.handle,
      handles: r.handles || {},
      gender: r.gender || '',
      country: 'Saudi Arabia',
      city: 'Riyadh',
      cls: clsOf(r.fol),
      active: true,
      plats,
      followers: r.fol,
      er: r.er || 0,
      cats: ['Food visits'],
      avgv: r.tv || 0,
      tl: r.tl || 0,
      tc: r.tc || 0,
      ts: r.ts || 0,
      items: r.items || [],
      hero: r.hero || null,
      date: r.date || (r.items[0] && r.items[0].d) || LIVE.campaign.start,
      mix,
      uses: r.campaigns || 1,
      dist: 0,
      region: 'Central Region',
      brands: [0],
      verified: false,
      gi: gi++ % 10,
    });
  }

  TGC_NEW.forEach((t, idx) => {
    const extraHandles = TG_HANDLES[t[1]] || {};
    const hs: Partial<Record<PlatformCode, string>> = {};
    t[5].forEach((p) => {
      hs[p[0]] = extraHandles[p[0]] || t[1];
    });
    list.push({
      id: 900001 + idx,
      src: 'trygc',
      name: t[0],
      handle: '@' + t[1],
      handles: hs,
      gender: t[4],
      country: t[2],
      city: t[3],
      cls: clsOf(t[6]),
      active: true,
      plats: t[5],
      followers: t[6],
      er: 0,
      cats: ['GCC creator'],
      avgv: 0,
      tl: 0,
      tc: 0,
      ts: 0,
      items: [],
      hero: null,
      date: null,
      mix: { Reel: 0, Story: 0, Post: 0 },
      uses: 0,
      dist: kmToRiyadh(t[3]),
      region: t[2] === 'Saudi Arabia' ? REGION_MAP[t[3]] || 'Eastern Region' : t[2],
      brands: [],
      verified: false,
      gi: idx % 10,
    });
  });

  return list;
})();

export const BY_ID: Record<number, Influencer> = Object.fromEntries(
  INFLUENCERS.map((x) => [x.id, x])
);

export const REPORT_INFLUENCERS = INFLUENCERS.filter((x) => x.src === 'report');
export const TOP_BY_VIEWS = [...REPORT_INFLUENCERS].sort(
  (a, b) => b.avgv - a.avgv || b.followers - a.followers
);

export const GEO_MAP: Record<string, string[]> = (() => {
  const m: Record<string, string[]> = {};
  for (const x of INFLUENCERS) {
    if (!m[x.country]) m[x.country] = [];
    if (!m[x.country].includes(x.city)) m[x.country].push(x.city);
  }
  return m;
})();

export const CATEGORIES = ['Food visits', 'GCC creator'];

export const LC = LIVE.campaign;
export const LA = LIVE.agg;

export const PACKAGE_INFO = {
  subscribed: LC.target.target_total,
  used: LA.achieved_influencers,
  remaining: Math.max(0, LC.target.target_total - LA.achieved_influencers),
  name: `${LC.tier} visit package`,
  expires: 'Feb 2027',
};

export const INITIAL_BRANCHES: BranchItem[] = [
  {
    id: 'rab',
    name: 'Ar Rabi',
    area: 'Ar Rabi, Riyadh',
    status: 'Open',
    since: 'Live',
    visits: LIVE.branches[0].count,
    manager: `Branch #${LIVE.branches[0].id}`,
    hours: '1:00 PM – 11:59 PM',
    x: 50,
    y: 44,
  },
];

// Helpers
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function fmtCompact(n: number): string {
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace(/\.0$/, '') + 'K';
  return String(Math.round(n));
}

export function fmtNum(n: number): string {
  return Number(n || 0).toLocaleString('en-US');
}

export function fmtDateLong(s: string | null | undefined): string {
  if (!s) return '—';
  const d = new Date(s.slice(0, 10) + 'T12:00:00');
  if (isNaN(d.getTime())) return s;
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function campTitle(n: string): string {
  return n
    .split(' - ')
    .map((w, i) =>
      i === 0
        ? w.replace(/\b\w/g, (c) => c.toUpperCase())
        : w.length <= 3
          ? w.toUpperCase()
          : w[0].toUpperCase() + w.slice(1)
    )
    .join(' · ');
}

export function initialsOf(n: string): string {
  const w = String(n || '?')
    .replace(/[._]/g, ' ')
    .trim()
    .split(/\s+/);
  return ((w[0] || '?')[0] + (w[1] ? w[1][0] : '')).toUpperCase();
}

export function avatarUrlOf(x: Influencer): string | null {
  return IMG_MAP['a' + x.id] || null;
}

export function heroUrlOf(x: Influencer): string | null {
  return x.hero && IMG_MAP[x.hero] ? IMG_MAP[x.hero] : null;
}

export function thumbUrlOf(it?: ContentItem | null): string | null {
  return it && it.th && IMG_MAP[it.th] ? IMG_MAP[it.th] : null;
}

export function erText(x: Influencer): string {
  return x.er > 0 ? x.er.toFixed(x.er < 1 ? 2 : 1) + '%' : '—';
}

export function covDate(x: Influencer): string {
  return x.date ? fmtDateLong(x.date) : '—';
}

export function mixText(x: Influencer): string {
  if (!x.items.length) return 'No TryGC campaign content yet';
  const m = x.mix;
  const o: string[] = [];
  if (m.Story) o.push(`${m.Story} stor${m.Story > 1 ? 'ies' : 'y'}`);
  if (m.Post) o.push(`${m.Post} post${m.Post > 1 ? 's' : ''}`);
  if (m.Reel) o.push(`${m.Reel} reel${m.Reel > 1 ? 's' : ''}`);
  return o.join(' · ');
}

export function whereText(x: Influencer): string {
  return x.src === 'report' ? 'Riyadh · visited Ar Rabi' : `${x.city}, ${x.country}`;
}

export function isTopPerformer(x: Influencer): boolean {
  return x.src === 'report' && x.avgv >= 50000;
}

export function isNewOnTryGC(x: Influencer): boolean {
  return x.src === 'trygc';
}

export function handleFor(x: Influencer, code: PlatformCode): string {
  const h = (x.handles && x.handles[code]) || x.handle.replace('@', '');
  return String(h).split('/')[0].split('?')[0];
}

export function interByCode(code: PlatformCode): Record<string, number> {
  const nm = { ig: 'instagram', tt: 'tiktok', sc: 'snapchat', x: 'twitter', fb: 'facebook', yt: 'youtube' }[code];
  const r = LIVE.inter.find((i) => i.name === nm);
  const o: Record<string, number> = {};
  (r ? r.data : []).forEach((d) => {
    o[d.title] = d.value;
  });
  return o;
}

export interface PlatformDeliveryStat {
  k: PlatformCode;
  n: string;
  cr: number;
  Story: number;
  Post: number;
  Reel: number;
  t: number;
  fol: number;
  sh: number;
}

export function getPlatformDeliveryStats(): PlatformDeliveryStat[] {
  const PLX: [PlatformCode, string][] = [
    ['sc', 'Snapchat'],
    ['ig', 'Instagram'],
    ['tt', 'TikTok'],
  ];
  return PLX.map(([k, n]) => {
    let cr = 0;
    let Story = 0;
    let Post = 0;
    let Reel = 0;
    let t = 0;
    for (const x of REPORT_INFLUENCERS) {
      let has = false;
      for (const it of x.items) {
        if (it.pl === k) {
          if (it.type === 'Story') Story++;
          if (it.type === 'Post') Post++;
          if (it.type === 'Reel') Reel++;
          t++;
          has = true;
        }
      }
      if (has) cr++;
    }
    const fol = interByCode(k)['Total Followers'] || 0;
    const sh = (t / LA.total_media) * 100;
    return { k, n, cr, Story, Post, Reel, t, fol, sh };
  });
}

export function getLookalikes(srcIds: number[]): (Influencer & { simScore: number })[] {
  const ss = srcIds.map((id) => BY_ID[id]).filter(Boolean);
  if (!ss.length) return [];
  const pl: Record<string, number> = {};
  const ci: Record<string, number> = {};
  const cl: Record<string, number> = {};
  let fs = 0;
  let er = 0;
  ss.forEach((s) => {
    s.plats.forEach((p) => {
      pl[p[0]] = 1;
    });
    ci[s.city] = 1;
    cl[s.cls] = 1;
    fs += Math.log(s.followers + 1);
    er += s.er;
  });
  const fa = fs / ss.length;
  const ea = er / ss.length;
  return INFLUENCERS.filter((x) => !srcIds.includes(x.id))
    .map((x) => {
      let s = 0;
      x.plats.forEach((p) => {
        if (pl[p[0]]) s += 1.2;
      });
      if (ci[x.city]) s += 1.5;
      if (cl[x.cls]) s += 2;
      s -= Math.abs(Math.log(x.followers + 1) - fa) * 0.9;
      if (ea && x.er) s -= Math.min(2, Math.abs(x.er - ea) / 4);
      const simScore = Math.max(52, Math.min(98, Math.round(70 + s * 4)));
      return { ...x, simScore, _s: s };
    })
    .sort((a, b) => b._s - a._s);
}

export interface BatchStats {
  xs: Influencer[];
  n: number;
  P: Record<PlatformCode, { n: number; f: number; v: number }>;
  tot: number;
  uniq: number;
  overlap: number;
  er: number;
  views: number;
  eng: number;
  del: number;
  act: number;
  proven: number;
  warn: { x: Influencer; title: string; kind: 'alert' | 'info'; desc: string }[];
  score: number;
  gender: [string, number][];
  city: [string, number][];
  cat: [string, number][];
  cls: [string, number][];
  top: Influencer[];
}

export function computeBatchStats(ids: number[]): BatchStats {
  const xs = ids.map((i) => BY_ID[i]).filter(Boolean);
  const n = xs.length;
  const P: Record<PlatformCode, { n: number; f: number; v: number }> = {
    ig: { n: 0, f: 0, v: 0 },
    tt: { n: 0, f: 0, v: 0 },
    sc: { n: 0, f: 0, v: 0 },
    yt: { n: 0, f: 0, v: 0 },
    x: { n: 0, f: 0, v: 0 },
    fb: { n: 0, f: 0, v: 0 },
  };
  xs.forEach((x) => {
    x.plats.forEach((p) => {
      if (P[p[0]]) {
        P[p[0]].n++;
        P[p[0]].f += p[1];
      }
    });
    x.items.forEach((it) => {
      if (P[it.pl]) P[it.pl].v += it.v;
    });
  });

  const tot = xs.reduce((s, x) => s + x.followers, 0);
  const cityN: Record<string, number> = {};
  xs.forEach((x) => {
    cityN[x.city] = (cityN[x.city] || 0) + 1;
  });
  const maxC = Math.max(0, ...Object.values(cityN));
  const overlap = n > 1 ? Math.min(0.45, 0.08 + 0.3 * (maxC / n) * Math.min(1, n / 30)) : 0;
  const uniq = Math.round(tot * (1 - overlap));
  const views = xs.reduce((s, x) => s + x.avgv, 0);
  const eng = xs.reduce((s, x) => s + x.tl + x.tc + x.ts, 0);
  const del = xs.reduce((s, x) => s + x.items.length, 0);
  const er = views ? (eng / views) * 100 : 0;
  const act = xs.filter((x) => x.active).length;
  const proven = xs.filter((x) => x.items.length > 0).length;

  const warn: BatchStats['warn'] = [];
  xs.forEach((x) => {
    if (x.src === 'report' && !x.avgv) {
      warn.push({
        x,
        title: 'No tracked views',
        kind: 'alert',
        desc: 'Stories only. Views are not shared by the platform.',
      });
    }
    if (x.src === 'trygc') {
      warn.push({
        x,
        title: 'No TryGC campaign yet',
        kind: 'info',
        desc: 'New on TryGC. No delivery history to compare yet.',
      });
    }
    if (x.er > 0 && x.er < 1) {
      warn.push({
        x,
        title: 'Low engagement',
        kind: 'alert',
        desc: `${erText(x)} is below 1% benchmark.`,
      });
    }
  });

  const score = Math.round(
    Math.min(1, er / 5) * 35 +
      (n ? act / n : 0) * 20 +
      (1 - overlap / 0.45) * 15 +
      (n ? proven / n : 0) * 30
  );

  const countBy = (fn: (x: Influencer) => string | string[]): [string, number][] => {
    const m: Record<string, number> = {};
    xs.forEach((x) => {
      const vals = fn(x);
      (Array.isArray(vals) ? vals : [vals]).forEach((k) => {
        if (k) m[k] = (m[k] || 0) + 1;
      });
    });
    return Object.entries(m).sort((a, b) => b[1] - a[1]);
  };

  const top = [...xs]
    .sort((a, b) => b.avgv - a.avgv || b.followers - a.followers)
    .slice(0, 3);

  return {
    xs,
    n,
    P,
    tot,
    uniq,
    overlap,
    er,
    views,
    eng,
    del,
    act,
    proven,
    warn,
    score: Math.max(5, Math.min(98, score)),
    gender: countBy((x) => x.gender || 'Not shared'),
    city: countBy((x) => x.city),
    cat: countBy((x) => x.cats),
    cls: countBy((x) => `Class ${x.cls}`),
    top,
  };
}

export function exportInfluencersCsv(ids: number[], filename = 'trygc-influencers.csv') {
  const header = [
    'Name',
    'Handle',
    'Class',
    'City',
    'Country',
    'Followers',
    'Instagram',
    'TikTok',
    'Snapchat',
    'Engagement %',
    'Campaign views',
    'Likes',
    'Comments',
    'Deliverables',
    'Coverage date',
  ];
  const rows = [
    header,
    ...ids
      .map((i) => BY_ID[i])
      .filter(Boolean)
      .map((x) => {
        const pf = (c: PlatformCode) => {
          const found = x.plats.find((q) => q[0] === c);
          return found ? String(found[1]) : '';
        };
        return [
          x.name,
          x.handle,
          x.cls,
          x.city,
          x.country,
          String(x.followers),
          pf('ig'),
          pf('tt'),
          pf('sc'),
          String(x.er),
          String(x.avgv),
          String(x.tl),
          String(x.tc),
          String(x.items.length),
          x.date || '',
        ];
      }),
  ];
  const csv = rows
    .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 500);
}

export const INITIAL_CAMPAIGNS: CampaignItem[] = [
  {
    id: String(LC.id),
    name: campTitle(LC.name),
    svc: LC.type,
    status: 'Completed',
    start: fmtDateLong(LC.start),
    end: fmtDateLong(LC.end),
    where: 'Ar Rabi · Riyadh',
    inf: REPORT_INFLUENCERS.map((x) => x.id),
    target: PACKAGE_INFO.subscribed,
    done: LA.achieved_influencers,
    missed: LA.missed_influencers,
    tier: LC.tier,
    code: LC.camp_code,
  },
];

export const INITIAL_LISTS: ShortlistItem[] = [
  {
    id: 'fav',
    name: 'Favourites',
    icon: 'heart',
    color: '#E8630C',
    note: 'Starred creators saved by your team',
    ids: TOP_BY_VIEWS.slice(0, 12).map((x) => x.id),
  },
  {
    id: 'ram',
    name: 'Top 24 by campaign views',
    icon: 'star',
    color: '#7255B5',
    note: 'Highest-viewed creators from The Social Pizzeria campaign',
    ids: TOP_BY_VIEWS.slice(0, 24).map((x) => x.id),
  },
  {
    id: 'bact',
    name: 'Class B · Active',
    icon: 'award',
    color: '#52358C',
    note: CLS_RULE,
    ids: INFLUENCERS.filter((x) => x.cls === 'B' && x.active).map((x) => x.id),
  },
  {
    id: 'jfood',
    name: 'Social Pizzeria · all 118 creators',
    icon: 'store',
    color: '#158057',
    note: 'Complete creator roster from Campaign #6707',
    ids: REPORT_INFLUENCERS.map((x) => x.id),
  },
  {
    id: 'gcc',
    name: 'New on TryGC · GCC creators',
    icon: 'globe',
    color: '#E8630C',
    note: 'Recently listed across Saudi Arabia, Kuwait, UAE, and Qatar',
    ids: INFLUENCERS.filter((x) => x.src === 'trygc').map((x) => x.id),
  },
];

const T1 = LIVE.top[0];
const T1X = BY_ID[T1.inf];

export const INITIAL_NOTIFS: NotificationItem[] = [
  {
    id: 'n1',
    t: 'Final report is ready',
    d: `${campTitle(LC.name)} · ${LA.achieved_influencers} influencers, ${fmtNum(LA.total_media)} coverages, ${fmtCompact(LA.views)} views.`,
    ago: '9 Dec',
    day: 'Recent',
    cat: 'Campaigns',
    ic: 'chart',
    c: '#52358C',
    to: `/report/${LC.id}`,
    unread: true,
    cta: 'Open report',
  },
  {
    id: 'n2',
    t: `${PACKAGE_INFO.remaining} visits left in your package`,
    d: `${PACKAGE_INFO.used} of ${PACKAGE_INFO.subscribed} subscribed visits used.`,
    ago: '8 Dec',
    day: 'Recent',
    cat: 'Package',
    ic: 'receipt',
    c: '#E8630C',
    to: '/billing',
    unread: true,
    cta: 'See package',
  },
  {
    id: 'n3',
    t: `Top post reached ${fmtCompact(T1.v)} views`,
    d: `${T1X ? T1X.name : '@' + T1.user} · TikTok · ${fmtNum(T1.l)} likes.`,
    ago: 'Nov',
    day: 'Recent',
    cat: 'Influencers',
    ic: 'trend',
    c: '#158057',
    to: `/report/${LC.id}`,
    unread: true,
    cta: 'See top content',
  },
  {
    id: 'n4',
    t: `${INFLUENCERS.filter((x) => x.src === 'trygc').length} new creators on TryGC`,
    d: 'Riyadh, Kuwait, Dubai, Doha and more.',
    ago: '17 Dec',
    day: 'Recent',
    cat: 'Influencers',
    ic: 'users',
    c: '#7255B5',
    to: '/shortlist/gcc',
    unread: false,
    cta: 'See creators',
  },
  {
    id: 'n5',
    t: `${LA.missed_influencers} invited influencers did not complete`,
    d: 'They did not visit within the campaign dates.',
    ago: '8 Dec',
    day: 'Earlier',
    cat: 'Campaigns',
    ic: 'alert',
    c: '#A87008',
    to: `/campaign/${LC.id}`,
    unread: false,
    cta: 'Open campaign',
  },
  {
    id: 'n6',
    t: 'Campaign started',
    d: `${campTitle(LC.name)} went live on ${fmtDateLong(LC.start)}.`,
    ago: '29 Oct',
    day: 'Earlier',
    cat: 'Campaigns',
    ic: 'rocket',
    c: '#2E5AA8',
    to: `/campaign/${LC.id}`,
    unread: false,
    cta: 'Open campaign',
  },
];

export const INITIAL_SCANS: ScanRecord[] = [...REPORT_INFLUENCERS]
  .filter((x) => x.date)
  .sort((a, b) => String(b.date).localeCompare(String(a.date)))
  .slice(0, 8)
  .map((x) => ({
    code: LC.camp_code,
    inf: x.id,
    br: 'Ar Rabi',
    t: covDate(x),
    ok: true,
  }));

export const AR_TRANSLATIONS: Record<string, string> = {
  'No coverage matches these filters': 'لا توجد تغطيات مطابقة',
  left: 'متبقية',
  'Show 12 more': 'عرض 12 إضافية',
  Media: 'الوسائط',
  Deliverables: 'المخرجات',
  Creator: 'المؤثر',
  View: 'عرض',
  'View coverage': 'عرض التغطية',
  List: 'قائمة',
  Cards: 'بطاقات',
  more: 'أخرى',
  Reel: 'ريل',
  Post: 'منشور',
  Story: 'ستوري',
  reel: 'ريل',
  reels: 'ريلز',
  post: 'منشور',
  posts: 'منشورات',
  story: 'ستوري',
  stories: 'ستوري',
  influencers: 'مؤثر',
  items: 'عنصر',
  'Followers vs. largest platform': 'المتابعون مقارنة بأكبر منصة',
  'coverages total': 'تغطية',
  'Share of all': 'الحصة من إجمالي',
  Coverages: 'التغطيات',
  'of coverages': 'من التغطيات',
  TikTok: 'تيك توك',
  Instagram: 'إنستغرام',
  Snapchat: 'سناب شات',
  Platforms: 'المنصات',
  'Combined followers': 'إجمالي المتابعين',
  'Creators posted': 'مؤثرون نشروا',
  'Creators, content and followers per platform': 'المؤثرون والمحتوى والمتابعون لكل منصة',
  'Delivery by platform': 'التنفيذ حسب المنصة',
  'Secondary · views, reach, impressions': 'ثانوي · المشاهدات والوصول والظهور',
  'Visibility & engagement': 'الظهور والتفاعل',
  'creators posted': 'مؤثر نشر',
  Followers: 'المتابعون',
  creators: 'مؤثر',
  'Most creators by platform': 'المنصة الأكثر مؤثرين',
  'Most coverages by platform': 'المنصة الأكثر تغطيات',
  coverages: 'تغطية',
  'Most coverages': 'الأكثر تغطيات',
  followers: 'متابع',
  'Most followed': 'الأكثر متابعة',
  'Branch visits': 'زيارات الفرع',
  'Campaign report': 'تقرير الحملة',
  'shared view': 'عرض مشترك',
  Filter: 'تصفية',
  Share: 'مشاركة',
  Export: 'تصدير',
  Reports: 'التقارير',
  Summary: 'الملخص',
  Overview: 'نظرة عامة',
  Locations: 'المواقع',
  Content: 'المحتوى',
  Influencers: 'المؤثرون',
  'Top content': 'أفضل محتوى',
  Coverage: 'التغطيات',
  'How we measure': 'طريقة القياس',
  'Visit campaign': 'حملة زيارة',
  'Riyadh, Saudi Arabia': 'الرياض، السعودية',
  '1 branch': 'فرع واحد',
  Completed: 'مكتملة',
  'Final report · campaign ended': 'تقرير نهائي · انتهت الحملة',
  'Your rating of this campaign': 'تقييمك للحملة',
  Achieved: 'المحقق',
  'of target': 'من المستهدف',
  Audience: 'الجمهور',
  Engagement: 'التفاعل',
  Delivery: 'التنفيذ',
  'Total followers': 'إجمالي المتابعين',
  'Followers on campaign channels': 'متابعون على قنوات الحملة',
  Reach: 'الوصول',
  Impressions: 'مرات الظهور',
  Views: 'المشاهدات',
  Likes: 'الإعجابات',
  Comments: 'التعليقات',
  Shares: 'المشاركات',
  Saves: 'الحفظ',
  'Engagement rate': 'معدل التفاعل',
  'Influencers delivered': 'مؤثرون نفذوا',
  'Male / Female': 'ذكور / إناث',
  Stories: 'ستوري',
  Posts: 'منشورات',
  Reels: 'ريلز',
  'Total coverages': 'إجمالي التغطيات',
  Missed: 'لم يكملوا',
  'By platform': 'حسب المنصة',
  Platform: 'المنصة',
  Branches: 'الفروع',
  Regions: 'المناطق',
  Cities: 'المدن',
  Nationality: 'الجنسية',
  'Verified visits per day': 'الزيارات الموثقة يومياً',
  'Search influencer': 'ابحث عن مؤثر',
  Sort: 'ترتيب',
  'Most views': 'الأكثر مشاهدة',
  'Most followers': 'الأكثر متابعين',
  'Most content': 'الأكثر محتوى',
  All: 'الكل',
  'View all': 'عرض الكل',
  Rate: 'قيّم',
  'Coverage date': 'تاريخ التغطية',
  'Powered by TryGC': 'مقدم من TryGC',
  'Data from the live TryGC report for campaign': 'بيانات من تقرير TryGC المباشر للحملة',
  Highlights: 'أبرز النتائج',
  Branch: 'الفرع',
  'Visit hours': 'ساعات الزيارة',
};

export interface JourneyStage {
  label: string;
  routeKey: string;
  icon: string;
  links: { label: string; path: string; triggerError?: boolean }[];
}

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    label: 'Sign in',
    routeKey: 'login',
    icon: 'lock',
    links: [
      { label: 'Sign in', path: '/login' },
      { label: 'Wrong password state', path: '/login', triggerError: true },
      { label: 'Forgot password', path: '/forgot' },
      { label: 'Create account', path: '/signup' },
    ],
  },
  {
    label: 'Onboarding',
    routeKey: 'onboarding',
    icon: 'rocket',
    links: [{ label: '4-step setup', path: '/onboarding' }],
  },
  {
    label: 'Account home',
    routeKey: 'account',
    icon: 'home',
    links: [{ label: 'Executive overview', path: '/account' }],
  },
  {
    label: 'Branches',
    routeKey: 'branches',
    icon: 'store',
    links: [{ label: 'Branches & map', path: '/branches' }],
  },
  {
    label: 'Discover',
    routeKey: 'influencers',
    icon: 'search',
    links: [
      { label: 'Search & filters', path: '/influencers' },
      { label: 'Map & radius', path: '/localize' },
      { label: 'Shortlist & lists', path: '/shortlist' },
      { label: 'Compare', path: '/compare' },
      { label: 'Lookalikes', path: '/similar' },
    ],
  },
  {
    label: 'Profile',
    routeKey: 'influencer',
    icon: 'user',
    links: [
      { label: 'Full profile', path: `/influencer/${TOP_BY_VIEWS[0].id}` },
      { label: 'Content tab', path: `/influencer/${TOP_BY_VIEWS[0].id}/content` },
      { label: 'Campaign history', path: `/influencer/${TOP_BY_VIEWS[0].id}/history` },
    ],
  },
  {
    label: 'Create campaign',
    routeKey: 'create',
    icon: 'plus',
    links: [{ label: '8-step wizard', path: '/create/1' }],
  },
  {
    label: 'Submitted',
    routeKey: 'submitted',
    icon: 'check2',
    links: [{ label: 'Confirmation screen', path: '/submitted' }],
  },
  {
    label: 'Campaigns',
    routeKey: 'campaigns',
    icon: 'mega',
    links: [{ label: 'All campaigns', path: '/campaigns' }],
  },
  {
    label: 'Live monitoring',
    routeKey: 'campaign',
    icon: 'zap',
    links: [
      { label: 'Overview', path: `/campaign/${LC.id}` },
      { label: 'Influencers', path: `/campaign/${LC.id}/influencers` },
      { label: 'Published content', path: `/campaign/${LC.id}/content` },
      { label: 'Visits log', path: `/campaign/${LC.id}/visits` },
      { label: 'Arabic brief', path: `/campaign/${LC.id}/brief` },
    ],
  },
  {
    label: 'Reports',
    routeKey: 'reports',
    icon: 'chart',
    links: [
      { label: 'Reports hub', path: '/reports' },
      { label: 'Campaign #6707 report', path: `/report/${LC.id}` },
      { label: 'Shared public view', path: `/share/${LC.id}/public-view` },
    ],
  },
  {
    label: 'Scanner',
    routeKey: 'scanner',
    icon: 'scan',
    links: [{ label: 'Visit verification', path: '/scanner' }],
  },
  {
    label: 'Package',
    routeKey: 'billing',
    icon: 'receipt',
    links: [{ label: 'Quota & usage', path: '/billing' }],
  },
  {
    label: 'Settings',
    routeKey: 'settings',
    icon: 'gear',
    links: [
      { label: 'Brand profile', path: '/settings/brand' },
      { label: 'Social accounts', path: '/settings/social' },
      { label: 'Team', path: '/settings/team' },
      { label: 'Security', path: '/settings/security' },
      { label: 'Notifications', path: '/settings/notif' },
    ],
  },
  {
    label: 'Notifications',
    routeKey: 'notifications',
    icon: 'bell',
    links: [{ label: 'All updates', path: '/notifications' }],
  },
  {
    label: 'Help',
    routeKey: 'help',
    icon: 'headset',
    links: [{ label: 'Help & account manager', path: '/help' }],
  },
];
