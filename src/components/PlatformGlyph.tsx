import React, { useState } from 'react';
import {
  avatarUrlOf,
  BRAND,
  BRAND_LOGO_URL,
  CreatorClass,
  fmtCompact,
  fmtNum,
  GC_LOGO_URL,
  GRADIENTS,
  Influencer,
  initialsOf,
  PLATFORM_NAMES,
  PlatformCode,
} from '../data/trygcData';

export const PlatformIcon: React.FC<{ code: PlatformCode; className?: string }> = ({
  code,
  className = 'w-3.5 h-3.5',
}) => {
  switch (code) {
    case 'ig':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2.1" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2.1" />
          <circle cx="17.3" cy="6.7" r="1.25" fill="currentColor" />
        </svg>
      );
    case 'tt':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M14 3v11.5a3.5 3.5 0 1 1-3-3.46" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M14 3c.5 2.6 2.3 4.3 5 4.6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'sc':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 3c3 0 5 2.2 5 5.2v2.3l1.6-.4c.6 0 .8.7.3 1l-1.9 1c.6 1.6 1.9 2.8 3.5 3.3.4.1.4.7 0 .8l-1.7.5-.4 1.2-1.9-.1c-1 0-1.8 1.2-4.5 1.2s-3.5-1.2-4.5-1.2l-1.9.1-.4-1.2-1.7-.5c-.4-.1-.4-.7 0-.8 1.6-.5 2.9-1.7 3.5-3.3l-1.9-1c-.5-.3-.3-1 .3-1l1.6.4V8.2C7 5.2 9 3 12 3z"
            fill="#fff"
            stroke="#1D1630"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'yt':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="5.5" width="20" height="13" rx="4" fill="#fff" />
          <path d="M10 9v6l5.2-3z" fill="#E62117" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 4l16 16M20 4 4 20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'fb':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4A21 21 0 0 0 15.2 4c-2.3 0-3.8 1.4-3.8 3.9v2.6H8.8v3h2.6V21z"
            fill="currentColor"
          />
        </svg>
      );
  }
};

export function platformBgClass(code: PlatformCode): string {
  switch (code) {
    case 'ig':
      return 'bg-gradient-to-tr from-[#FDD56E] via-[#F56040] via-[#C13584] to-[#5851DB] text-white';
    case 'tt':
      return 'bg-[#111111] text-white';
    case 'sc':
      return 'bg-[#FFFC00] text-[#1D1630]';
    case 'yt':
      return 'bg-[#E62117] text-white';
    case 'x':
      return 'bg-[#111111] text-white';
    case 'fb':
      return 'bg-[#1877F2] text-white';
  }
}

export const PlatformBadge: React.FC<{
  code: PlatformCode;
  count?: number;
  size?: 'sm' | 'md';
}> = ({ code, count, size = 'sm' }) => {
  const title =
    count !== undefined
      ? `${PLATFORM_NAMES[code]}: ${count > 0 ? fmtNum(count) + ' followers' : 'followers not shared'}`
      : PLATFORM_NAMES[code];

  return (
    <span
      title={title}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#E6E1F0] bg-[#FAF9FC] text-[#1D1630] font-semibold tabular-nums ${
        size === 'md' ? 'px-2 py-1 text-xs' : 'px-1.5 py-0.5 text-[11.5px]'
      }`}
    >
      <span
        className={`inline-grid place-items-center rounded-md shrink-0 ${platformBgClass(code)} ${
          size === 'md' ? 'w-5 h-5' : 'w-4 h-4'
        }`}
      >
        <PlatformIcon code={code} className={size === 'md' ? 'w-3 h-3' : 'w-2.5 h-2.5'} />
      </span>
      <span>{count !== undefined ? (count > 0 ? fmtCompact(count) : '—') : PLATFORM_NAMES[code]}</span>
    </span>
  );
};

export const ClassTag: React.FC<{ cls: CreatorClass }> = ({ cls }) => {
  const styles: Record<CreatorClass, string> = {
    A: 'text-[#8A6100] bg-[#FEF5DC]',
    B: 'text-[#52358C] bg-[#F3EEFB]',
    C: 'text-[#0F6E5A] bg-[#E5F6F1]',
  };
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold tracking-tight ${styles[cls]}`}
    >
      Class {cls}
    </span>
  );
};

export const StatusLabel: React.FC<{ status: string }> = ({ status }) => {
  const map: Record<string, string> = {
    Live: 'bg-[#E7F7F0] text-[#158057]',
    Completed: 'bg-[#F3EEFB] text-[#52358C]',
    'In review': 'bg-[#FFF4EC] text-[#C2410C]',
    Scheduled: 'bg-[#EAF1FC] text-[#2E5AA8]',
    Draft: 'bg-[#F1EFF5] text-[#655E7A]',
    Open: 'bg-[#E7F7F0] text-[#158057]',
    'Opening soon': 'bg-[#EAF1FC] text-[#2E5AA8]',
    Confirmed: 'bg-[#E7F7F0] text-[#158057]',
    Rejected: 'bg-[#FDECEC] text-[#C62828]',
    Admin: 'bg-[#F3EEFB] text-[#52358C]',
    Editor: 'bg-[#EAF1FC] text-[#2E5AA8]',
    Viewer: 'bg-[#F1EFF5] text-[#655E7A]',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-2.5 py-0.5 text-xs font-bold ${
        map[status] || 'bg-[#F1EFF5] text-[#655E7A]'
      }`}
    >
      {status}
    </span>
  );
};

export const CreatorAvatar: React.FC<{
  creator: Influencer;
  size?: number;
  className?: string;
}> = ({ creator, size = 44, className = '' }) => {
  const [failed, setFailed] = useState(false);
  const url = avatarUrlOf(creator);
  const g = GRADIENTS[creator.gi % GRADIENTS.length];

  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-block rounded-full overflow-hidden shrink-0 bg-[#F3EEFB] ring-2 ring-white ${className}`}
    >
      {url && !failed ? (
        <img
          src={url}
          alt={creator.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover block"
        />
      ) : (
        <span
          style={{ background: `linear-gradient(135deg, ${g[0]}, ${g[1]})` }}
          className="w-full h-full flex items-center justify-center text-white font-extrabold select-none"
        >
          <span style={{ fontSize: Math.max(11, Math.round(size * 0.34)) }}>
            {initialsOf(creator.name)}
          </span>
        </span>
      )}
    </span>
  );
};

export const BrandAvatar: React.FC<{ size?: number; className?: string }> = ({
  size = 36,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);
  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 bg-gradient-to-br from-[#E8630C] to-[#F28B45] text-white font-extrabold ${className}`}
    >
      {BRAND_LOGO_URL && !failed ? (
        <img
          src={BRAND_LOGO_URL}
          alt={BRAND.name}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        BRAND.short
      )}
    </span>
  );
};

export const TryGCLogo: React.FC<{ light?: boolean; onClick?: () => void }> = ({
  light = false,
  onClick,
}) => {
  const [failed, setFailed] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 text-left shrink-0 whitespace-nowrap group cursor-pointer"
      aria-label="TryGC by Grand Community Home"
    >
      {!failed ? (
        <img
          src={GC_LOGO_URL}
          alt="TryGC"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-9 w-auto object-contain block"
        />
      ) : (
        <span
          className={`w-9 h-9 rounded-xl grid place-items-center font-extrabold text-sm tracking-tight ${
            light ? 'bg-white text-[#52358C]' : 'bg-[#52358C] text-white'
          }`}
        >
          gc
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span
          className={`font-extrabold text-[19px] tracking-tight ${
            light ? 'text-white' : 'text-[#1D1630]'
          }`}
        >
          TryGC
        </span>
        <span
          className={`text-[9px] font-extrabold tracking-[0.12em] uppercase mt-0.5 ${
            light ? 'text-[#F28B45]' : 'text-[#E8630C]'
          }`}
        >
          GRAND COMMUNITY
        </span>
      </span>
    </button>
  );
};
