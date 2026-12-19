import React from 'react';

interface BrandMarkProps {
  variant?: 'compact-dark' | 'compact-light' | 'primary-light' | 'header-lockup' | 'icon';
  className?: string;
}

/**
 * Clean vector recreation of the official ROYL Supermarket Winged Cart emblem
 * from the Web Brand Kit: solid tilted Royal Blue cart frame, sweeping Warm
 * Amber multi-feather wing, paired wheels, and subtle motion streaks.
 * Zero interior crosshatch mesh.
 */
export const WingedCartIcon: React.FC<{className?: string; inverse?: boolean}> = ({
  className = 'w-10 h-8',
  inverse = false,
}) => {
  const cartColor = inverse ? '#FFFFFF' : '#0A4D92';
  const streakColor = inverse ? '#93C5FD' : '#64748B';

  return (
    <svg viewBox="0 0 84 60" fill="none" className={className} aria-hidden="true">
      {/* Subtle speed streaks behind wheels */}
      <path
        d="M15 47H23M17 51H24M19 55H24"
        stroke={streakColor}
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      {/* Horizontal dash between wheels */}
      <path
        d="M36 47H45M37 51H44"
        stroke={streakColor}
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Solid curved handle & tilted cart basket */}
      <path
        d="M9 10H18.5C20.5 10 22 11.2 22.8 13.2L30.5 34.5C31.2 36.2 32.8 37.2 34.7 37.2H58.5C61 37.2 63.2 35.6 64 33.2L68.8 18.8C69.6 16.4 67.8 14 65.2 14H28"
        stroke={cartColor}
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Curved lower chassis arc */}
      <path
        d="M27.5 29L25.5 38.5C25 41 26.9 43.2 29.4 43.2H56"
        stroke={cartColor}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bold sweeping Warm Amber wing */}
      <path
        d="M5 17C16 14 29 15.5 38.5 21C41 22.5 43.5 24.5 45.2 27C37 26.8 30 25 23.5 23C29.5 26.5 36.5 29.2 43.5 31.2C32 32.8 20.5 30 12.5 24C9 21.5 6.8 19.2 5 17Z"
        fill="#F9B233"
      />
      <path
        d="M8.5 21C16 20.5 25 22 33 25.5"
        stroke="#F57C00"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Wheels */}
      <circle cx="30" cy="49.5" r="4.8" fill={cartColor} />
      <circle cx="51" cy="49.5" r="4.8" fill={cartColor} />
    </svg>
  );
};

export const RMonogram: React.FC<{className?: string}> = ({className = 'w-8 h-8'}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <rect width="48" height="48" rx="12" fill="#0A4D92" />
    <path
      d="M15 35V13H26.5C30.6 13 33.5 15.6 33.5 19.6C33.5 22.9 31.6 25.1 28.4 25.8L34 35H28.3L23.4 26.5H19.9V35H15ZM19.9 22.4H26C27.9 22.4 29 21.4 29 19.7C29 18 27.9 17 26 17H19.9V22.4Z"
      fill="#FFFFFF"
    />
    <path d="M23 31C28 31 32 32 36 35C31 36 26 35 23 31Z" fill="#F9B233" />
  </svg>
);

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'header-lockup',
  className = '',
}) => {
  if (variant === 'icon') {
    return <WingedCartIcon className={className || 'w-11 h-8'} />;
  }

  if (variant === 'header-lockup') {
    return (
      <div className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
        <WingedCartIcon className="w-11 h-8" />
        <div className="flex flex-col items-start leading-none">
          <span className="font-brand-display text-[21px] font-extrabold tracking-[0.04em] text-[#0A4D92] leading-none">
            ROYL
          </span>
          <span className="text-[11px] font-semibold text-[#F57C00] tracking-tight leading-tight mt-0.5">
            Supermarket
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'primary-light') {
    return (
      <div className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
        <WingedCartIcon className="w-16 h-12" />
        <div className="flex flex-col items-start leading-none">
          <span className="font-brand-display text-[28px] font-extrabold tracking-[0.05em] text-[#0A4D92] leading-none">
            ROYL
          </span>
          <span className="text-[15px] font-semibold text-[#F57C00] tracking-tight leading-tight mt-0.5">
            Supermarket
          </span>
          <span className="text-[10.5px] font-medium text-[#64748B] mt-0.5">
            The fresher experience
          </span>
        </div>
      </div>
    );
  }

  const inverse = variant === 'compact-dark';
  return (
    <div className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
      <WingedCartIcon className="w-9 h-7" inverse={inverse} />
      <div className="flex flex-col items-start leading-none">
        <span
          className={`font-brand-display font-extrabold tracking-[0.04em] text-[17px] leading-none ${
            inverse ? 'text-white' : 'text-[#0A4D92]'
          }`}
        >
          ROYL
        </span>
        <span
          className={`text-[10px] font-semibold tracking-tight leading-tight mt-0.5 ${
            inverse ? 'text-[#F9B233]' : 'text-[#F57C00]'
          }`}
        >
          Supermarket
        </span>
      </div>
    </div>
  );
};
