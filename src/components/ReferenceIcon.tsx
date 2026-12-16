import type { ReactNode } from 'react';
import { colors } from '@/constants';

export type ReferenceIconName =
  | 'passport'
  | 'wheel'
  | 'car'
  | 'id'
  | 'shield'
  | 'home'
  | 'homeFilled'
  | 'doc'
  | 'docFilled'
  | 'grid'
  | 'gridFilled'
  | 'profile'
  | 'profileFilled'
  | 'bell'
  | 'help'
  | 'search'
  | 'qr'
  | 'refresh'
  | 'map'
  | 'health'
  | 'thumb'
  | 'csc';

type ReferenceIconProps = {
  name: ReferenceIconName;
  size?: number;
  color?: string;
  circle?: boolean;
};

export const ReferenceIcon = ({
  name,
  size = 28,
  color = colors.primary,
  circle = false,
}: ReferenceIconProps) => {
  if (!circle) {
    return <>{renderIcon(name, size, color)}</>;
  }

  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full bg-[#176BC6]"
      style={{ height: size, width: size }}
    >
      {renderIcon(name, size * 0.56, colors.surface)}
    </div>
  );
};

const renderIcon = (name: ReferenceIconName, size: number, color: string): ReactNode => {
  const stroke = Math.max(2, size * 0.08);

  switch (name) {
    case 'passport':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          <rect fill="none" height="24" rx="3" stroke={color} strokeWidth={stroke} width="18" x="7" y="4" />
          <circle cx="16" cy="14" fill="none" r="4" stroke={color} strokeWidth={stroke} />
          <line stroke={color} strokeLinecap="round" strokeWidth={stroke} x1="11" x2="21" y1="23" y2="23" />
        </svg>
      );
    case 'wheel':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          <circle cx="16" cy="16" fill="none" r="11" stroke={color} strokeWidth={stroke} />
          <circle cx="16" cy="16" fill={color} r="2.6" />
          <path d="M16 16 L9 12 M16 16 L23 12 M16 16 L16 25" stroke={color} strokeLinecap="round" strokeWidth={stroke} />
        </svg>
      );
    case 'car':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          <path d="M7 16l3-7h12l3 7" fill="none" stroke={color} strokeLinejoin="round" strokeWidth={stroke} />
          <rect fill="none" height="8" rx="2.5" stroke={color} strokeWidth={stroke} width="22" x="5" y="15" />
          <circle cx="10" cy="24" fill={color} r="2.2" />
          <circle cx="22" cy="24" fill={color} r="2.2" />
        </svg>
      );
    case 'id':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          <rect fill="none" height="19" rx="3" stroke={color} strokeWidth={stroke} width="24" x="4" y="7" />
          <circle cx="12" cy="15" fill={color} r="3" />
          <path d="M8 22c1.6-3 6.4-3 8 0" fill="none" stroke={color} strokeLinecap="round" strokeWidth={stroke} />
          <line stroke={color} strokeLinecap="round" strokeWidth={stroke} x1="19" x2="25" y1="14" y2="14" />
          <line stroke={color} strokeLinecap="round" strokeWidth={stroke} x1="19" x2="25" y1="20" y2="20" />
        </svg>
      );
    case 'shield':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          <path d="M16 4l10 4v7c0 6-4 10-10 13C10 25 6 21 6 15V8l10-4z" fill="none" stroke={color} strokeLinejoin="round" strokeWidth={stroke} />
          <path d="M11 16l3 3 7-7" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={stroke} />
        </svg>
      );
    case 'home':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          <path d="M5 16L16 6l11 10" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={stroke} />
          <path d="M9 15v11h14V15" fill="none" stroke={color} strokeLinejoin="round" strokeWidth={stroke} />
        </svg>
      );
    case 'homeFilled':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          <path d="M4 16.5L16 5.5l12 11-2.5 2.6-1.7-1.5V27h-6v-7.5h-3.6V27h-6v-9.4L6.5 19z" fill={color} />
        </svg>
      );
    case 'doc':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          <rect fill="none" height="23" rx="3" stroke={color} strokeWidth={stroke} width="17" x="8" y="5" />
          <line stroke={color} strokeLinecap="round" strokeWidth={stroke} x1="12" x2="20" y1="13" y2="13" />
          <line stroke={color} strokeLinecap="round" strokeWidth={stroke} x1="12" x2="18" y1="19" y2="19" />
        </svg>
      );
    case 'docFilled':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          <rect fill={color} height="23" rx="4" width="17" x="8" y="5" />
          <line stroke={colors.surface} strokeLinecap="round" strokeWidth={stroke} x1="12" x2="20" y1="13" y2="13" />
          <line stroke={colors.surface} strokeLinecap="round" strokeWidth={stroke} x1="12" x2="18" y1="19" y2="19" />
        </svg>
      );
    case 'grid':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          {[5, 18].map((x) =>
            [5, 18].map((y) => (
              <rect key={`${x}-${y}`} fill="none" height="9" rx="2" stroke={color} strokeWidth={stroke} width="9" x={x} y={y} />
            )),
          )}
        </svg>
      );
    case 'gridFilled':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          {[5, 18].map((x) =>
            [5, 18].map((y) => (
              <rect key={`${x}-${y}`} fill={color} height="9" rx="2.5" width="9" x={x} y={y} />
            )),
          )}
        </svg>
      );
    case 'profile':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          <circle cx="16" cy="16" fill="none" r="12" stroke={color} strokeWidth={stroke} />
          <circle cx="16" cy="12" fill="none" r="4" stroke={color} strokeWidth={stroke} />
          <path d="M9 25c2-5 12-5 14 0" fill="none" stroke={color} strokeLinecap="round" strokeWidth={stroke} />
        </svg>
      );
    case 'profileFilled':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          <circle cx="16" cy="16" fill={color} r="13" />
          <circle cx="16" cy="12" fill={colors.surface} r="4" />
          <path d="M8.5 25c2.2-5.3 12.8-5.3 15 0" fill="none" stroke={colors.surface} strokeLinecap="round" strokeWidth={stroke} />
        </svg>
      );
    case 'refresh':
      return (
        <svg height={size} viewBox="0 0 32 32" width={size}>
          <path d="M24 8v7h-7" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={stroke} />
          <path d="M23 15a8 8 0 1 0 1 6" fill="none" stroke={color} strokeLinecap="round" strokeWidth={stroke} />
        </svg>
      );
    default:
      return null;
  }
};
