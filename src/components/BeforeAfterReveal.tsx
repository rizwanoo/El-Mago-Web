import React, {useState} from 'react';
import {MoveHorizontal} from 'lucide-react';

interface BeforeAfterRevealProps {
  beforeSrc: string;
  beforeAlt: string;
  beforeLabel: string;
  afterSrc: string;
  afterAlt: string;
  afterLabel: string;
  caption?: string;
}

export const BeforeAfterReveal: React.FC<BeforeAfterRevealProps> = ({
  beforeSrc,
  beforeAlt,
  beforeLabel,
  afterSrc,
  afterAlt,
  afterLabel,
  caption,
}) => {
  const [splitPercent, setSplitPercent] = useState(52);
  const [beforeError, setBeforeError] = useState(false);
  const [afterError, setAfterError] = useState(false);

  return (
    <div className="w-full">
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#171A21] select-none">
        {/* After Layer (Full Base) */}
        {afterError ? (
          <div className="absolute inset-0 bg-gradient-to-br from-[#171A21] to-[#101216] flex items-center justify-center p-8 text-center">
            <span className="font-display font-bold text-xl text-[#B9C2CC]">{afterAlt}</span>
          </div>
        ) : (
          <img
            src={afterSrc}
            alt={afterAlt}
            referrerPolicy="no-referrer"
            onError={() => setAfterError(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Before Layer (Clipped by Slider Percentage) */}
        <div
          className="absolute inset-0"
          style={{clipPath: `inset(0 ${100 - splitPercent}% 0 0)`}}
        >
          {beforeError ? (
            <div className="w-full h-full bg-gradient-to-br from-[#20242D] to-[#101216] flex items-center justify-center p-8 text-center">
              <span className="font-display font-bold text-xl text-[#B9C2CC]">{beforeAlt}</span>
            </div>
          ) : (
            <img
              src={beforeSrc}
              alt={beforeAlt}
              referrerPolicy="no-referrer"
              onError={() => setBeforeError(true)}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Minimal Editorial Scrims for Legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
        />

        {/* Hairline Vertical Spectrum Divider */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-[3px] -translate-x-1/2 bg-gradient-to-b from-[#35D5E8] via-[#EB28A2] to-[#F7D827]"
          style={{left: `${splitPercent}%`}}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#101216]/90 text-white flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-5 h-5 text-[#F7D827]" />
          </div>
        </div>

        {/* Unboxed Editorial Labels */}
        <div className="pointer-events-none absolute bottom-4 left-5 sm:bottom-6 sm:left-8">
          <span className="font-display font-extrabold uppercase tracking-[0.12em] text-xs sm:text-sm text-[#FF873C]">
            {beforeLabel}
          </span>
        </div>
        <div className="pointer-events-none absolute bottom-4 right-5 sm:bottom-6 sm:right-8 text-right">
          <span className="font-display font-extrabold uppercase tracking-[0.12em] text-xs sm:text-sm text-[#35D5E8]">
            {afterLabel}
          </span>
        </div>

        {/* Accessible Range Input Covering Interactive Viewport */}
        <input
          type="range"
          min={8}
          max={92}
          value={splitPercent}
          aria-label="Before and after comparison slider"
          onChange={(e) => setSplitPercent(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />
      </div>

      {caption && (
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-[#B9C2CC]">
          <span>{caption}</span>
          <span className="font-semibold tracking-wide text-white/80 shrink-0 tabular-nums">
            DRAG TO COMPARE · {splitPercent}%
          </span>
        </div>
      )}
    </div>
  );
};
