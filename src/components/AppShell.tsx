import React, { useState, useRef, useEffect } from 'react';
import {
  Bell,
  Building2,
  ChartColumn,
  ChevronDown,
  Compass,
  CreditCard,
  Headphones,
  Heart,
  Home,
  LayoutGrid,
  LogOut,
  MapPin,
  Megaphone,
  Menu,
  Plus,
  QrCode,
  Route,
  Settings,
  Users,
  CheckCircle2,
  AlertTriangle,
  Info,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND, JOURNEY_STAGES } from '../data/trygcData';
import { BrandAvatar, TryGCLogo } from './PlatformGlyph';

const PRIMARY_NAV = [
  { key: 'account', label: 'Home', path: '/account', icon: Home },
  { key: 'influencers', label: 'Discover', path: '/influencers', icon: Users },
  { key: 'campaigns', label: 'Campaigns', path: '/campaigns', icon: Megaphone },
  { key: 'reports', label: 'Reports', path: '/reports', icon: ChartColumn },
];

const MORE_NAV = [
  { key: 'branches', label: 'Branches', shortLabel: 'Branches', desc: 'Locations & maps', path: '/branches', icon: Building2 },
  { key: 'scanner', label: 'Visit scanner', shortLabel: 'Scanner', desc: 'Verify branch visits', path: '/scanner', icon: QrCode },
  { key: 'shortlist', label: 'Shortlist & lists', shortLabel: 'Shortlist', desc: 'Saved creators', path: '/shortlist', icon: Heart },
  { key: 'billing', label: 'Package & usage', shortLabel: 'Package', desc: 'Quota & history', path: '/billing', icon: CreditCard },
  { key: 'settings', label: 'Settings', shortLabel: 'Settings', desc: 'Brand, team, security', path: '/settings/brand', icon: Settings },
  { key: 'help', label: 'Help & support', shortLabel: 'Help', desc: 'FAQ & account manager', path: '/help', icon: Headphones },
];

const NAV_ALIAS: Record<string, string> = {
  influencer: 'influencers',
  localize: 'influencers',
  compare: 'influencers',
  similar: 'influencers',
  campaign: 'campaigns',
  create: 'campaigns',
  submitted: 'campaigns',
  report: 'reports',
};

export const AppShell: React.FC<{ active?: string; children: React.ReactNode }> = ({
  active,
  children,
}) => {
  const { routeKey, navigate, notifs, openModal, setAuthed, toast, startWizard } = useApp();
  const [moreOpen, setMoreOpen] = useState(false);
  const [acctOpen, setAcctOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  const resolvedActive = NAV_ALIAS[active || routeKey] || active || routeKey;
  const inMore = MORE_NAV.find((m) => m.key === resolvedActive);
  const unreadCount = notifs.filter((n) => n.unread).length;

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
        setAcctOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const handleGo = (path: string) => {
    setMoreOpen(false);
    setAcctOpen(false);
    navigate(path);
  };

  const MoreActiveIcon = inMore ? inMore.icon : LayoutGrid;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9FC]">
      <header
        ref={headerRef}
        className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6E1F0] no-print"
      >
        <div className="max-w-[1440px] mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6 lg:gap-8 min-w-0">
            {/* Zone 1: Brand wordmark */}
            <TryGCLogo onClick={() => handleGo('/account')} />

            {/* Zone 2: Clean single-line navigation links with icons + active underline */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-1.5" aria-label="Main navigation">
              {PRIMARY_NAV.map((item) => {
                const Icon = item.icon;
                const isOn = resolvedActive === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleGo(item.path)}
                    className={`relative inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isOn
                        ? 'text-[#52358C] bg-[#F3EEFB]'
                        : 'text-[#5A5370] hover:text-[#1D1630] hover:bg-[#F5F3FA]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isOn ? 'text-[#52358C]' : 'text-[#655E7A]'}`} />
                    <span>{item.label}</span>
                    {isOn && (
                      <span
                        aria-hidden="true"
                        className="absolute left-3.5 right-3.5 -bottom-[11px] h-[2.5px] rounded-full bg-[#52358C]"
                      />
                    )}
                  </button>
                );
              })}

              {/* More / Workspace tools dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setMoreOpen((v) => !v);
                    setAcctOpen(false);
                  }}
                  aria-expanded={moreOpen}
                  className={`relative inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    inMore
                      ? 'text-[#52358C] bg-[#F3EEFB]'
                      : 'text-[#5A5370] hover:text-[#1D1630] hover:bg-[#F5F3FA]'
                  }`}
                >
                  <MoreActiveIcon className={`w-4 h-4 ${inMore ? 'text-[#52358C]' : 'text-[#655E7A]'}`} />
                  <span>{inMore ? inMore.shortLabel : 'More'}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${moreOpen ? 'rotate-180' : ''}`}
                  />
                  {inMore && (
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 right-3.5 -bottom-[11px] h-[2.5px] rounded-full bg-[#52358C]"
                    />
                  )}
                </button>

                {moreOpen && (
                  <div className="absolute left-0 top-[calc(100%+10px)] w-72 bg-white border border-[#E6E1F0] rounded-2xl shadow-xl shadow-[#1D1630]/10 p-2 z-50 animate-gc-pop">
                    {MORE_NAV.map((m) => {
                      const Icon = m.icon;
                      const isOn = resolvedActive === m.key;
                      return (
                        <button
                          key={m.key}
                          type="button"
                          onClick={() => handleGo(m.path)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                            isOn ? 'bg-[#F3EEFB] text-[#52358C]' : 'hover:bg-[#FAF9FC] text-[#1D1630]'
                          }`}
                        >
                          <span
                            className={`w-9 h-9 rounded-lg grid place-items-center shrink-0 ${
                              isOn ? 'bg-[#52358C] text-white' : 'bg-[#F3EEFB] text-[#52358C]'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-bold leading-tight">{m.label}</span>
                            <span className="block text-xs text-[#655E7A] mt-0.5">{m.desc}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Zone 3: Primary action + Account controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                startWizard();
                handleGo('/create/1');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E8630C] hover:bg-[#CF5408] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Create campaign</span>
            </button>

            <button
              type="button"
              onClick={() => handleGo('/notifications')}
              aria-label={`Notifications (${unreadCount} unread)`}
              className={`relative w-10 h-10 rounded-xl border grid place-items-center transition-colors shrink-0 cursor-pointer ${
                resolvedActive === 'notifications'
                  ? 'border-[#52358C] bg-[#F3EEFB] text-[#52358C]'
                  : 'border-[#E6E1F0] bg-white text-[#3A3350] hover:border-[#9C85D6] hover:bg-[#FAF9FC]'
              }`}
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E8630C] text-white text-[10px] font-extrabold grid place-items-center ring-2 ring-white tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAcctOpen((v) => !v);
                  setMoreOpen(false);
                }}
                aria-label="Account menu"
                aria-expanded={acctOpen}
                className="inline-flex items-center gap-2 p-1 pr-2 rounded-xl border border-[#E6E1F0] bg-white hover:border-[#9C85D6] transition-colors cursor-pointer shrink-0"
              >
                <BrandAvatar size={32} />
                <ChevronDown className="w-3.5 h-3.5 text-[#655E7A]" />
              </button>

              {acctOpen && (
                <div className="absolute right-0 top-[calc(100%+8px)] w-64 bg-white border border-[#E6E1F0] rounded-2xl shadow-xl shadow-[#1D1630]/10 p-2 z-50 animate-gc-pop">
                  <div className="flex items-center gap-3 px-2.5 py-2.5 border-b border-[#E6E1F0] mb-1.5">
                    <BrandAvatar size={38} />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#1D1630] truncate">{BRAND.name}</p>
                      <p className="text-xs text-[#655E7A] truncate">{BRAND.handle}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleGo('/settings/brand')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-[#1D1630] hover:bg-[#F3EEFB] hover:text-[#52358C] cursor-pointer"
                  >
                    <Settings className="w-4 h-4 text-[#655E7A]" />
                    Settings &amp; brand profile
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGo('/settings/team')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-[#1D1630] hover:bg-[#F3EEFB] hover:text-[#52358C] cursor-pointer"
                  >
                    <Users className="w-4 h-4 text-[#655E7A]" />
                    Team members
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGo('/billing')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-[#1D1630] hover:bg-[#F3EEFB] hover:text-[#52358C] cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4 text-[#655E7A]" />
                    Package &amp; usage
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGo('/branches')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-[#1D1630] hover:bg-[#F3EEFB] hover:text-[#52358C] cursor-pointer"
                  >
                    <MapPin className="w-4 h-4 text-[#655E7A]" />
                    Branches
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGo('/help')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-[#1D1630] hover:bg-[#F3EEFB] hover:text-[#52358C] cursor-pointer"
                  >
                    <Headphones className="w-4 h-4 text-[#655E7A]" />
                    Help &amp; support
                  </button>
                  <div className="my-1.5 border-t border-[#E6E1F0]" />
                  <button
                    type="button"
                    onClick={() => {
                      setAcctOpen(false);
                      setAuthed(false);
                      toast('You have signed out.', 'info');
                      navigate('/login', { force: true });
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-[#C62828] hover:bg-[#FDECEC] cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-28 animate-gc-enter">
        {children}
      </main>

      {/* Mobile bottom navigation bar (<= 15% viewport height) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E6E1F0] grid grid-cols-5 h-15 no-print"
      >
        {PRIMARY_NAV.map((item) => {
          const Icon = item.icon;
          const isOn = resolvedActive === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => handleGo(item.path)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold cursor-pointer ${
                isOn ? 'text-[#52358C]' : 'text-[#655E7A]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => openModal({ type: 'morePages' })}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold cursor-pointer ${
            inMore ? 'text-[#52358C]' : 'text-[#655E7A]'
          }`}
        >
          <Menu className="w-4 h-4" />
          <span>More</span>
        </button>
      </nav>
    </div>
  );
};

export const FloatingChrome: React.FC = () => {
  const { routeKey, openModal, toasts } = useApp();

  const currentIdx = JOURNEY_STAGES.findIndex(
    (s) =>
      s.routeKey === routeKey ||
      ((routeKey === 'forgot' || routeKey === 'signup') && s.routeKey === 'login') ||
      (['localize', 'shortlist', 'compare', 'similar'].includes(routeKey) &&
        s.routeKey === 'influencers') ||
      ((routeKey === 'report' || routeKey === 'share') && s.routeKey === 'reports')
  );

  return (
    <>
      {/* Floating Journey Map Trigger */}
      <button
        type="button"
        onClick={() => openModal({ type: 'journey' })}
        title={
          currentIdx >= 0
            ? `Journey Map · Stage ${currentIdx + 1}/${JOURNEY_STAGES.length} (${JOURNEY_STAGES[currentIdx].label})`
            : 'Open 16-stage client journey map'
        }
        className="group fixed right-5 bottom-20 md:bottom-5 z-30 inline-flex items-center gap-2 h-11 px-3 rounded-full bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold shadow-lg shadow-[#52358C]/35 transition-all cursor-pointer no-print"
        aria-label="Open 16-stage client journey map"
      >
        <Route className="w-5 h-5 shrink-0" />
        <span className="hidden group-hover:inline whitespace-nowrap pr-1">
          {currentIdx >= 0
            ? `Stage ${currentIdx + 1}/${JOURNEY_STAGES.length} · ${JOURNEY_STAGES[currentIdx].label}`
            : 'Journey map'}
        </span>
      </button>

      {/* Toasts */}
      <div
        className="fixed top-20 right-4 sm:right-6 z-50 flex flex-col gap-2 max-w-sm pointer-events-none no-print"
        aria-live="polite"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#1D1630] text-white text-sm font-medium shadow-xl shadow-[#1D1630]/25 animate-gc-pop"
          >
            {t.kind === 'warn' ? (
              <AlertTriangle className="w-4 h-4 text-[#F28B45] shrink-0" />
            ) : t.kind === 'info' ? (
              <Info className="w-4 h-4 text-[#9C85D6] shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" />
            )}
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </>
  );
};
