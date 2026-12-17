import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  BranchItem,
  BY_ID,
  CampaignItem,
  INITIAL_BRANCHES,
  INITIAL_CAMPAIGNS,
  INITIAL_LISTS,
  INITIAL_NOTIFS,
  INITIAL_SCANS,
  LC,
  NotificationItem,
  PACKAGE_INFO,
  PlatformCode,
  ScanRecord,
  ShortlistItem,
  TeamMember,
  TOP_BY_VIEWS,
  BRAND,
} from '../data/trygcData';

export interface DiscoverFilters {
  q: string;
  countries: string[];
  cities: string[];
  plats: PlatformCode[];
  fmin: string;
  fmax: string;
  ermin: number;
  cats: string[];
  gender: string;
  classes: ('A' | 'B' | 'C')[];
  status: 'active' | 'inactive' | 'all';
  list: string | null;
}

export interface WizardDraft {
  step: number;
  maxStep: number;
  svc: string;
  obj: string;
  objOther: string;
  name: string;
  brief: string;
  tags: string;
  must: string;
  avoid: string;
  ctype: string[];
  plats: PlatformCode[];
  minF: number;
  classes: ('A' | 'B' | 'C')[];
  gender: string;
  cats: string[];
  branches: string[];
  start: string;
  end: string;
  off: number[];
  perDay: number;
  adv: boolean;
  dayT: Record<string, number>;
  inf: number[];
  isrc: string;
  tplMode: 'standard' | 'custom';
  tpl: string;
  msg: string;
  attach: string[];
  agree: boolean;
}

export interface ReportShareConfig {
  on: boolean;
  exp: string;
  hideFol: boolean;
}

export interface ToastItem {
  id: number;
  msg: string;
  kind: 'ok' | 'warn' | 'info';
}

export type ActiveModal =
  | null
  | { type: 'batch'; ids: number[]; sourceLabel: string }
  | { type: 'pfView'; infId: number; itemIndex: number }
  | { type: 'rpTop'; platformFilter: 'all' | 'tt' | 'ig'; index: number }
  | { type: 'toCampaign'; ids: number[] }
  | { type: 'toList'; ids: number[] }
  | { type: 'newList' }
  | { type: 'similar'; srcIds: number[] }
  | { type: 'savedSearches' }
  | { type: 'leaveGuard'; pendingPath: string }
  | { type: 'branchDetail'; branchId: string }
  | { type: 'addBranch' }
  | { type: 'contact' }
  | { type: 'invite' }
  | { type: 'chpw' }
  | { type: 'rpShare'; campId: string }
  | { type: 'rpExport'; campId: string; filteredIds: number[] }
  | { type: 'rpRate'; campId: string; infId: number }
  | { type: 'journey' }
  | { type: 'morePages' };

export const INVITATION_TEMPLATES = [
  {
    id: 'visit',
    name: 'Branch visit · warm & friendly',
    txt: 'Hi {first_name},\n\nWe would love to host you at {brand}, {branch}, for our "{campaign}" campaign. Come any day between {start} and {end} and enjoy our menu on us.\n\nWhat we ask: 1 Reel or 3 Stories within 48 hours of your visit, tagging @social_pizzeriaa.\n\nHosted visit for you and up to 3 guests. Tap Accept in the TryGC app to choose your day.',
  },
  {
    id: 'launch',
    name: 'New branch opening',
    txt: 'Hi {first_name},\n\n{brand} is hosting a special campaign at {branch} and you are on our guest list.\n\nVisit between {start} and {end}, show the QR code from the TryGC app at the counter, and share your authentic experience.\n\nHosted visit for you and up to 3 guests. Places are limited, so accept soon to pick your slot.',
  },
  {
    id: 'menu',
    name: 'Seasonal menu · food focus',
    txt: 'Hello {first_name},\n\nOur "{campaign}" menu just launched at {brand} and we think your audience will love it.\n\nPlease feature at least 2 signature dishes and tag @social_pizzeriaa. Visit our {branch} branch between {start} and {end}.\n\nHosted visit for you and up to 3 guests. Accept in the TryGC app.',
  },
];

export function createEmptyFilters(): DiscoverFilters {
  return {
    q: '',
    countries: [],
    cities: [],
    plats: [],
    fmin: '',
    fmax: '',
    ermin: 0,
    cats: [],
    gender: 'all',
    classes: [],
    status: 'active',
    list: null,
  };
}

export function createNewWizard(initialInf: number[] = []): WizardDraft {
  return {
    step: 1,
    maxStep: 1,
    svc: '',
    obj: '',
    objOther: '',
    name: '',
    brief: '',
    tags: '#social_pizzeriaa #الرياض',
    must: 'Show the menu board and tag the branch location.',
    avoid: 'No competitor brands in frame.',
    ctype: ['Reel'],
    plats: ['ig', 'tt'],
    minF: 1000,
    classes: [],
    gender: 'all',
    cats: ['Food visits'],
    branches: ['rab'],
    start: '2027-01-05',
    end: '2027-01-19',
    off: [5],
    perDay: 3,
    adv: false,
    dayT: {},
    inf: initialInf,
    isrc: initialInf.length ? 'picked' : 'rec',
    tplMode: 'standard',
    tpl: 'launch',
    msg: INVITATION_TEMPLATES[1].txt,
    attach: [],
    agree: false,
  };
}

interface AppContextValue {
  path: string;
  parts: string[];
  routeKey: string;
  navigate: (to: string, opts?: { force?: boolean; triggerLoginError?: boolean }) => void;
  loginErrorTrigger: boolean;
  clearLoginErrorTrigger: () => void;

  authed: boolean;
  setAuthed: (v: boolean) => void;
  onboarded: boolean;
  setOnboarded: (v: boolean) => void;

  selectedIds: number[];
  toggleSelect: (id: number) => void;
  selectMany: (ids: number[]) => void;
  clearSelection: () => void;

  favIds: number[];
  toggleFav: (id: number) => void;

  compareIds: number[];
  toggleCompare: (id: number) => void;
  setCompareIds: (ids: number[]) => void;

  lists: ShortlistItem[];
  createList: (name: string) => string;
  addToList: (listId: string, ids: number[]) => { added: number; dupes: number };

  savedSearches: { n: string; d: string }[];
  saveSearch: (name: string) => void;

  filters: DiscoverFilters;
  setFilters: React.Dispatch<React.SetStateAction<DiscoverFilters>>;
  resetFilters: () => void;

  campaigns: CampaignItem[];
  addInfluencersToCampaign: (campId: string, ids: number[]) => { added: number; dupes: number };
  submitCampaign: (draft: WizardDraft, totalVisits: number) => string;

  branches: BranchItem[];
  addBranch: (b: Omit<BranchItem, 'id' | 'visits' | 'since' | 'x' | 'y'>) => void;

  notifs: NotificationItem[];
  markNotifRead: (id: string) => void;
  markAllNotifsRead: () => void;

  scans: ScanRecord[];
  addScan: (rec: ScanRecord) => void;

  team: TeamMember[];
  inviteMember: (email: string, role: TeamMember['r']) => void;

  wizard: WizardDraft | null;
  wizardDirty: boolean;
  wizardSaving: boolean;
  wizardSavedAt: string | null;
  startWizard: (initialInf?: number[]) => void;
  updateWizard: (updater: (prev: WizardDraft) => WizardDraft, markDirty?: boolean) => void;
  discardWizard: () => void;
  lastSubmitted: { id: string; inf: number; v: number; over: number } | null;

  campaignRatings: Record<string, number>;
  setCampaignRating: (campId: string, stars: number) => void;
  creatorRatings: Record<number, number>;
  setCreatorRating: (infId: number, stars: number) => void;
  reportShares: Record<string, ReportShareConfig>;
  updateReportShare: (campId: string, patch: Partial<ReportShareConfig>) => void;

  modal: ActiveModal;
  openModal: (m: ActiveModal) => void;
  closeModal: () => void;

  toasts: ToastItem[];
  toast: (msg: string, kind?: ToastItem['kind']) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function parseHash(): string {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return '/account';
  return raw.startsWith('/') ? raw : '/' + raw;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<string>(() => parseHash());
  const [loginErrorTrigger, setLoginErrorTrigger] = useState(false);

  const [authed, setAuthed] = useState(true);
  const [onboarded, setOnboarded] = useState(true);

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [favIds, setFavIds] = useState<number[]>(() => TOP_BY_VIEWS.slice(0, 12).map((x) => x.id));
  const [compareIds, setCompareIds] = useState<number[]>(() =>
    TOP_BY_VIEWS.slice(0, 3).map((x) => x.id)
  );

  const [lists, setLists] = useState<ShortlistItem[]>(INITIAL_LISTS);
  const [savedSearches, setSavedSearches] = useState<{ n: string; d: string }[]>([
    { n: 'Riyadh · TikTok · Class B', d: 'Saved 2 Dec 2026' },
    { n: 'GCC creators · Instagram', d: 'Saved 18 Nov 2026' },
  ]);

  const [filters, setFilters] = useState<DiscoverFilters>(createEmptyFilters);
  const [campaigns, setCampaigns] = useState<CampaignItem[]>(INITIAL_CAMPAIGNS);
  const [branches, setBranches] = useState<BranchItem[]>(INITIAL_BRANCHES);
  const [notifs, setNotifs] = useState<NotificationItem[]>(INITIAL_NOTIFS);
  const [scans, setScans] = useState<ScanRecord[]>(INITIAL_SCANS);
  const [team, setTeam] = useState<TeamMember[]>([
    { n: BRAND.name, e: '@social_pizzeriaa · Brand owner', r: 'Admin' },
    { n: 'Sara Al Harbi', e: 'sara@socialpizzeria.sa', r: 'Editor' },
    { n: 'Ar Rabi Branch', e: 'arrabi@socialpizzeria.sa', r: 'Viewer' },
  ]);

  const [wizard, setWizard] = useState<WizardDraft | null>(null);
  const [wizardDirty, setWizardDirty] = useState(false);
  const [wizardSaving, setWizardSaving] = useState(false);
  const [wizardSavedAt, setWizardSavedAt] = useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = useState<{
    id: string;
    inf: number;
    v: number;
    over: number;
  } | null>(null);

  const [campaignRatings, setCampaignRatings] = useState<Record<string, number>>({});
  const [creatorRatings, setCreatorRatings] = useState<Record<number, number>>({});
  const [reportShares, setReportShares] = useState<Record<string, ReportShareConfig>>({
    [String(LC.id)]: { on: true, exp: '30 days', hideFol: false },
  });

  const [modal, setModal] = useState<ActiveModal>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastIdRef = useRef(1);
  const saveTimerRef = useRef<number | null>(null);

  const parts = path.replace(/^\//, '').split('/').filter(Boolean);
  const routeKey = parts[0] || 'account';

  const toast = useCallback((msg: string, kind: ToastItem['kind'] = 'ok') => {
    const id = toastIdRef.current++;
    setToasts((prev) => [...prev.slice(-2), { id, msg, kind }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  useEffect(() => {
    const onHash = () => {
      const next = parseHash();
      setPath(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modal && modal.type !== 'leaveGuard') {
        setModal(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal]);

  const navigate = useCallback(
    (to: string, opts?: { force?: boolean; triggerLoginError?: boolean }) => {
      const normalized = to.startsWith('#') ? to.slice(1) : to;
      const target = normalized.startsWith('/') ? normalized : '/' + normalized;
      const targetKey = target.replace(/^\//, '').split('/')[0] || 'account';

      if (routeKey === 'create' && targetKey !== 'create' && wizardDirty && !opts?.force) {
        setModal({ type: 'leaveGuard', pendingPath: target });
        return;
      }

      if (opts?.triggerLoginError) {
        setLoginErrorTrigger(true);
      }

      setModal(null);
      if (window.location.hash !== '#' + target) {
        window.location.hash = '#' + target;
      } else {
        setPath(target);
        window.scrollTo({ top: 0 });
      }
    },
    [routeKey, wizardDirty]
  );

  const toggleSelect = useCallback((id: number) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const selectMany = useCallback((ids: number[]) => {
    setSelectedIds((prev) => Array.from(new Set([...prev, ...ids])));
  }, []);

  const clearSelection = useCallback(() => setSelectedIds([]), []);

  const toggleFav = useCallback(
    (id: number) => {
      const creator = BY_ID[id];
      setFavIds((prev) => {
        const has = prev.includes(id);
        const next = has ? prev.filter((x) => x !== id) : [...prev, id];
        setLists((ls) => ls.map((l) => (l.id === 'fav' ? { ...l, ids: next } : l)));
        if (creator) {
          toast(
            has
              ? `${creator.name} removed from Favourites.`
              : `${creator.name} added to Favourites.`,
            has ? 'info' : 'ok'
          );
        }
        return next;
      });
    },
    [toast]
  );

  const toggleCompare = useCallback(
    (id: number) => {
      setCompareIds((prev) => {
        if (prev.includes(id)) {
          toast('Removed from compare.', 'info');
          return prev.filter((x) => x !== id);
        }
        if (prev.length >= 4) {
          toast('You can compare up to 4 influencers. Remove one first.', 'warn');
          return prev;
        }
        const next = [...prev, id];
        toast(`Added to compare (${next.length} of 4).`, 'ok');
        return next;
      });
    },
    [toast]
  );

  const createList = useCallback(
    (name: string) => {
      const id = 'l' + Date.now();
      setLists((prev) => [
        ...prev,
        { id, name, icon: 'list', color: '#E8630C', note: 'Saved by your team', ids: [] },
      ]);
      toast(`List "${name}" created.`);
      return id;
    },
    [toast]
  );

  const addToList = useCallback(
    (listId: string, ids: number[]) => {
      let added = 0;
      let dupes = 0;
      setLists((prev) =>
        prev.map((l) => {
          if (l.id !== listId) return l;
          const set = new Set(l.ids);
          ids.forEach((id) => {
            if (set.has(id)) dupes++;
            else {
              set.add(id);
              added++;
            }
          });
          const updated = Array.from(set);
          if (listId === 'fav') setFavIds(updated);
          return { ...l, ids: updated };
        })
      );
      return { added, dupes };
    },
    []
  );

  const saveSearch = useCallback(
    (name: string) => {
      setSavedSearches((prev) => [{ n: name, d: 'Saved just now' }, ...prev]);
      toast(`Search saved as "${name}".`);
    },
    [toast]
  );

  const resetFilters = useCallback(() => {
    setFilters({ ...createEmptyFilters(), status: 'all' });
    toast('All filters cleared.', 'info');
  }, [toast]);

  const addInfluencersToCampaign = useCallback((campId: string, ids: number[]) => {
    let added = 0;
    let dupes = 0;
    setCampaigns((prev) =>
      prev.map((c) => {
        if (c.id !== campId) return c;
        const set = new Set(c.inf);
        ids.forEach((id) => {
          if (set.has(id)) dupes++;
          else {
            set.add(id);
            added++;
          }
        });
        return { ...c, inf: Array.from(set) };
      })
    );
    return { added, dupes };
  }, []);

  const startWizard = useCallback((initialInf: number[] = []) => {
    setWizard(createNewWizard(initialInf));
    setWizardDirty(false);
    setWizardSavedAt(null);
  }, []);

  const updateWizard = useCallback(
    (updater: (prev: WizardDraft) => WizardDraft, markDirty = true) => {
      setWizard((prev) => {
        const base = prev || createNewWizard();
        return updater(base);
      });
      if (markDirty) {
        setWizardDirty(true);
        setWizardSaving(true);
        if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = window.setTimeout(() => {
          setWizardSaving(false);
          setWizardSavedAt('just now');
        }, 550);
      }
    },
    []
  );

  const discardWizard = useCallback(() => {
    setWizard(null);
    setWizardDirty(false);
    setWizardSavedAt(null);
  }, []);

  const submitCampaign = useCallback(
    (draft: WizardDraft, totalVisits: number) => {
      const id = `REQ-${100 + campaigns.length}`;
      const newCamp: CampaignItem = {
        id,
        name: draft.name.trim() || 'New Visit Campaign',
        svc: draft.svc || 'Visit',
        status: 'In review',
        start: draft.start,
        end: draft.end,
        where: `Riyadh · ${draft.branches.length} branch${draft.branches.length > 1 ? 'es' : ''}`,
        inf: draft.inf,
        target: totalVisits,
        done: 0,
        missed: 0,
        isNew: true,
      };
      setCampaigns((prev) => [newCamp, ...prev]);
      const over = Math.max(0, totalVisits - PACKAGE_INFO.remaining);
      setLastSubmitted({ id, inf: draft.inf.length, v: totalVisits, over });
      setWizard(null);
      setWizardDirty(false);
      return id;
    },
    [campaigns.length]
  );

  const addBranch = useCallback(
    (b: Omit<BranchItem, 'id' | 'visits' | 'since' | 'x' | 'y'>) => {
      const id = 'br' + Date.now();
      setBranches((prev) => [
        ...prev,
        {
          ...b,
          id,
          visits: 0,
          since: 'New',
          x: 28 + ((prev.length * 19) % 44),
          y: 30 + ((prev.length * 17) % 36),
        },
      ]);
      toast(`Branch "${b.name}" added.`);
    },
    [toast]
  );

  const markNotifRead = useCallback((id: string) => {
    setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  }, []);

  const markAllNotifsRead = useCallback(() => {
    setNotifs((prev) => prev.map((n) => ({ ...n, unread: false })));
    toast('All notifications marked as read.');
  }, [toast]);

  const addScan = useCallback((rec: ScanRecord) => {
    setScans((prev) => [rec, ...prev]);
  }, []);

  const inviteMember = useCallback(
    (email: string, role: TeamMember['r']) => {
      setTeam((prev) => [...prev, { n: email.split('@')[0], e: email, r: role, p: true }]);
      toast(`Invite sent to ${email}.`);
    },
    [toast]
  );

  const setCampaignRating = useCallback(
    (campId: string, stars: number) => {
      setCampaignRatings((prev) => ({ ...prev, [campId]: stars }));
      toast('Thank you. Your rating was shared with your account manager.');
    },
    [toast]
  );

  const setCreatorRating = useCallback(
    (infId: number, stars: number) => {
      setCreatorRatings((prev) => ({ ...prev, [infId]: stars }));
      toast('Creator rating saved.');
    },
    [toast]
  );

  const updateReportShare = useCallback((campId: string, patch: Partial<ReportShareConfig>) => {
    setReportShares((prev) => ({
      ...prev,
      [campId]: {
        ...(prev[campId] || { on: true, exp: '30 days', hideFol: false }),
        ...patch,
      },
    }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        path,
        parts,
        routeKey,
        navigate,
        loginErrorTrigger,
        clearLoginErrorTrigger: () => setLoginErrorTrigger(false),
        authed,
        setAuthed,
        onboarded,
        setOnboarded,
        selectedIds,
        toggleSelect,
        selectMany,
        clearSelection,
        favIds,
        toggleFav,
        compareIds,
        toggleCompare,
        setCompareIds,
        lists,
        createList,
        addToList,
        savedSearches,
        saveSearch,
        filters,
        setFilters,
        resetFilters,
        campaigns,
        addInfluencersToCampaign,
        submitCampaign,
        branches,
        addBranch,
        notifs,
        markNotifRead,
        markAllNotifsRead,
        scans,
        addScan,
        team,
        inviteMember,
        wizard,
        wizardDirty,
        wizardSaving,
        wizardSavedAt,
        startWizard,
        updateWizard,
        discardWizard,
        lastSubmitted,
        campaignRatings,
        setCampaignRating,
        creatorRatings,
        setCreatorRating,
        reportShares,
        updateReportShare,
        modal,
        openModal: setModal,
        closeModal: () => setModal(null),
        toasts,
        toast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
