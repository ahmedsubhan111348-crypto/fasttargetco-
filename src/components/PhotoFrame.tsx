import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { ImageAsset } from '../data/imageConfig';

interface PhotoFrameProps {
  asset: ImageAsset;
  className?: string;
  aspectClass?: string;
  caption?: string;
  secondaryTag?: string;
  priority?: boolean;
  hideCaption?: boolean;
}

/**
 * Framed photorealistic image with:
 * - Soft obsidian dark color grade matching the palette
 * - Gradient placeholder while loading + smooth fade-in
 * - Rounded 24px border, 1px translucent hairline frame, deep elevation
 * - Floating dark glass caption chips
 * - Guaranteed CSS fallback if an asset ever fails to load
 */
export const PhotoFrame: React.FC<PhotoFrameProps> = ({
  asset,
  className = '',
  aspectClass = 'h-48',
  caption,
  secondaryTag,
  priority = false,
  hideCaption = false,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const label = caption ?? asset.caption;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[24px] border border-[var(--line)] shadow-[var(--shadow-sm)] zg-photo-placeholder ${aspectClass} ${className}`}
      style={{ background: asset.fallbackGradient }}
    >
      {!failed ? (
        <img
          src={asset.src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{ objectPosition: asset.objectPosition || 'center center' }}
          className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-[var(--plat)]">
          <ImageIcon className="w-7 h-7 mb-1.5 opacity-80" />
          <span className="text-xs font-bold text-center text-[var(--ink)]">{label || asset.alt}</span>
        </div>
      )}

      {/* Subtle obsidian dim overlay + bottom legibility scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[var(--photo-overlay)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--photo-scrim)' }}
      />

      {/* Top / bottom glass caption chips */}
      {!hideCaption && (label || secondaryTag) && (
        <div className="pointer-events-none absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
          {label ? (
            <span className="px-3 py-1 rounded-full bg-[var(--chip-dark-bg)] backdrop-blur-md border border-[var(--line-strong)] text-[var(--ink)] text-[10px] sm:text-[11px] font-extrabold tracking-tight shadow-xs whitespace-nowrap truncate max-w-[72%]">
              {label}
            </span>
          ) : (
            <span />
          )}
          {secondaryTag && (
            <span className="px-2.5 py-1 rounded-full bg-[var(--card)]/85 backdrop-blur-md border border-[var(--plat-line)] text-[var(--plat2)] text-[10px] font-bold tabular-nums whitespace-nowrap shrink-0">
              {secondaryTag}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
