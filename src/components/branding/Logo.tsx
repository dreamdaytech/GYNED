import React, { useState } from 'react';
import { brand } from '../../config/brand';

interface LogoProps {
  variant?: 'primary' | 'compact' | 'footer';
  className?: string;
  onClick?: () => void;
}

function BrandImage({ compact = false }: { compact?: boolean }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <span className="flex flex-col text-gyned-navy text-left leading-tight">
      <span className="font-heading font-extrabold text-xl tracking-tight">{brand.shortName}</span>
      {!compact && <span className="text-[10px] font-medium max-w-48">{brand.name}</span>}
    </span>
  ) : (
    <img
      src={compact ? brand.logos.compact : brand.logos.primary}
      alt={brand.name}
      onError={() => setFailed(true)}
      width={compact ? 250 : 1670}
      height={compact ? 250 : 370}
      className={compact ? 'w-12 h-12 object-contain' : 'w-auto h-auto max-h-14 max-w-full object-contain'}
    />
  );
}

export const Logo: React.FC<LogoProps> = ({ variant = 'primary', className = '', onClick }) => {
  const content = variant === 'compact' ? <BrandImage compact /> : (
    <>
      <span className={variant === 'primary' ? 'hidden sm:block' : 'block'}><BrandImage /></span>
      {variant === 'primary' && <span className="sm:hidden"><BrandImage compact /></span>}
    </>
  );
  const styles = 'inline-flex items-center min-w-0 max-w-[min(100%,280px)] shrink ' +
    (variant === 'footer' ? 'bg-white rounded-md p-3 ' : '') + className;
  return onClick ? (
    <button type="button" onClick={onClick} aria-label={brand.name + ' — Home'} className={styles}>{content}</button>
  ) : <div className={styles}>{content}</div>;
};
