import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'NexusFlow AI',
  fallbackIcon = 'auto_awesome',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0d111b] via-[#131928] to-[#1a2236] text-on-surface p-4 select-none border border-white/[0.06] ${className}`}
      >
        <span className="material-symbols-outlined text-primary text-[32px] mb-1.5">
          {fallbackIcon}
        </span>
        <span className="font-display text-xs font-semibold tracking-tight text-on-surface text-center line-clamp-2">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};

export const BrandLogoMark: React.FC<{ src: string; className?: string }> = ({
  src,
  className = 'h-8 w-8',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`${className} rounded-lg bg-[#101420] border border-[var(--accent-ring)] text-primary flex items-center justify-center font-display font-extrabold text-sm tracking-tight shrink-0 shadow-sm`}
        aria-hidden="true"
      >
        NF
      </div>
    );
  }

  return (
    <img
      src={src}
      alt="NexusFlow AI Logo"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-contain shrink-0`}
    />
  );
};
