import React, {useState} from 'react';
import {ExternalLink} from 'lucide-react';
import type {MediaAsset} from '../config/brandMedia';

interface EditorialImageProps {
  asset: MediaAsset;
  aspectClass?: string;
  showCaption?: boolean;
  tone?: 'dark' | 'light';
  parallax?: boolean;
  className?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  asset,
  aspectClass = 'aspect-[16/10]',
  showCaption = true,
  tone = 'dark',
  parallax = false,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`w-full m-0 ${className}`}>
      <div
        className={`relative w-full ${aspectClass} overflow-hidden ${
          tone === 'dark' ? 'bg-[#171A21]' : 'bg-[#E9EDF2]'
        }`}
      >
        {hasError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#167BFF]/20 via-[#813CDA]/15 to-[#101216]">
            <p className="font-display font-bold text-lg text-white">{asset.category}</p>
            <p className="font-body text-xs text-[#B9C2CC] mt-2 max-w-md">{asset.alt}</p>
          </div>
        ) : (
          <img
            src={asset.src}
            alt={asset.alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover ${parallax ? 'gsap-parallax scale-[1.06]' : ''}`}
          />
        )}
      </div>

      {showCaption && (
        <figcaption className="mt-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <p
            className={`font-body text-xs sm:text-sm leading-relaxed max-w-2xl ${
              tone === 'dark' ? 'text-[#B9C2CC]' : 'text-[#3A424E]'
            }`}
          >
            {asset.caption}
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <span
              className={`font-display font-bold uppercase tracking-[0.1em] text-[11px] ${
                asset.originType === 'verified_original'
                  ? 'text-[#35D5E8]'
                  : tone === 'dark'
                  ? 'text-white/60'
                  : 'text-[#5A6575]'
              }`}
            >
              {asset.originLabel}
            </span>
            {asset.sourceUrl && (
              <a
                href={asset.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#EB28A2] hover:underline"
              >
                <span>IG Post</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
          </div>
        </figcaption>
      )}
    </figure>
  );
};
