import React from 'react';
import roylIconSvg from '../assets/favicon.svg';
import roylLogoCompactSvg from '../assets/royl-logo-compact.svg';

interface BrandMarkProps {
  variant?: 'compact-dark' | 'compact-light' | 'primary-light' | 'header-lockup' | 'icon';
  className?: string;
}

/**
 * Official ROYL Supermarket Winged Cart emblem (crisp vector SVG).
 */
export const WingedCartIcon: React.FC<{className?: string; inverse?: boolean}> = ({
  className = 'w-10 h-8',
  inverse = false,
}) => {
  const img = (
    <img
      src={roylIconSvg}
      alt=""
      aria-hidden="true"
      className={`object-contain select-none ${inverse ? 'w-full h-full' : className}`}
    />
  );

  if (inverse) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-xl bg-white p-1 shadow-xs ${className}`}
      >
        {img}
      </span>
    );
  }

  return img;
};

export const RMonogram: React.FC<{className?: string}> = ({className = 'w-8 h-8'}) => (
  <span
    className={`inline-flex items-center justify-center rounded-xl bg-white border border-[#E2E8F0] p-1 shadow-xs ${className}`}
  >
    <img src={roylIconSvg} alt="" aria-hidden="true" className="w-full h-full object-contain" />
  </span>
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
      <img
        src={roylLogoCompactSvg}
        alt="ROYL Supermarket"
        className={`h-11 w-auto object-contain select-none shrink-0 ${className}`}
      />
    );
  }

  if (variant === 'primary-light') {
    return (
      <div className={`inline-flex flex-col items-start shrink-0 ${className}`}>
        <img
          src={roylLogoCompactSvg}
          alt="ROYL Supermarket"
          className="h-14 w-auto object-contain select-none"
        />
        <span className="text-[11px] font-medium text-[#64748B] mt-1">
          The fresher experience
        </span>
      </div>
    );
  }

  const inverse = variant === 'compact-dark';
  if (inverse) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-xl bg-white px-2.5 py-1 shadow-xs shrink-0 ${className}`}
      >
        <img
          src={roylLogoCompactSvg}
          alt="ROYL Supermarket"
          className="h-8 w-auto object-contain select-none"
        />
      </span>
    );
  }

  return (
    <img
      src={roylLogoCompactSvg}
      alt="ROYL Supermarket"
      className={`h-9 sm:h-10 w-auto object-contain select-none shrink-0 ${className}`}
    />
  );
};
