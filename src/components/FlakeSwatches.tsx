import React from 'react';

interface FlakeBlend {
  name: string;
  subtitle: string;
  base: string;
  specks: Array<{x: number; y: number; r: number; fill: string}>;
}

const FLAKE_BLENDS: FlakeBlend[] = [
  {
    name: 'Obsidian Graphite',
    subtitle: 'Deep charcoal base · Silver & bright white architectural contrast',
    base: '#171A21',
    specks: [
      {x: 12, y: 18, r: 3.2, fill: '#B9C2CC'},
      {x: 28, y: 42, r: 2.4, fill: '#FFFFFF'},
      {x: 46, y: 14, r: 3.6, fill: '#4A5260'},
      {x: 64, y: 36, r: 2.8, fill: '#E9EDF2'},
      {x: 84, y: 22, r: 3.1, fill: '#35D5E8'},
      {x: 22, y: 74, r: 3.5, fill: '#6C7685'},
      {x: 52, y: 68, r: 2.6, fill: '#FFFFFF'},
      {x: 78, y: 78, r: 3.4, fill: '#B9C2CC'},
      {x: 92, y: 54, r: 2.2, fill: '#167BFF'},
    ],
  },
  {
    name: 'Titanium Mist',
    subtitle: 'Cool concrete neutral · Fine slate, pewter & crisp ice speckles',
    base: '#4A5260',
    specks: [
      {x: 14, y: 24, r: 3.4, fill: '#F5F7FA'},
      {x: 34, y: 16, r: 2.5, fill: '#101216'},
      {x: 54, y: 38, r: 3.8, fill: '#E9EDF2'},
      {x: 76, y: 19, r: 2.8, fill: '#B9C2CC'},
      {x: 88, y: 46, r: 3.0, fill: '#FFFFFF'},
      {x: 20, y: 66, r: 3.2, fill: '#171A21'},
      {x: 44, y: 78, r: 2.7, fill: '#FFFFFF'},
      {x: 68, y: 68, r: 3.5, fill: '#D0D7E0'},
      {x: 86, y: 82, r: 2.4, fill: '#35D5E8'},
    ],
  },
  {
    name: 'Midnight Cobalt',
    subtitle: 'Dark automotive bay finish · Electric blue & steel metallic accents',
    base: '#111622',
    specks: [
      {x: 16, y: 20, r: 3.4, fill: '#167BFF'},
      {x: 38, y: 32, r: 2.6, fill: '#B9C2CC'},
      {x: 58, y: 16, r: 3.2, fill: '#35D5E8'},
      {x: 80, y: 30, r: 2.9, fill: '#FFFFFF'},
      {x: 26, y: 60, r: 3.6, fill: '#2B3548'},
      {x: 48, y: 74, r: 2.7, fill: '#167BFF'},
      {x: 72, y: 62, r: 3.3, fill: '#E9EDF2'},
      {x: 90, y: 76, r: 2.5, fill: '#813CDA'},
      {x: 12, y: 84, r: 2.8, fill: '#FFFFFF'},
    ],
  },
  {
    name: 'Mojave Concrete',
    subtitle: 'Las Vegas desert neutral · Warm granite, basalt & quartz broadcast',
    base: '#5C5750',
    specks: [
      {x: 18, y: 22, r: 3.5, fill: '#E9EDF2'},
      {x: 36, y: 44, r: 2.8, fill: '#23201C'},
      {x: 56, y: 20, r: 3.1, fill: '#D7CFC4'},
      {x: 78, y: 38, r: 3.4, fill: '#8C8479'},
      {x: 24, y: 72, r: 2.9, fill: '#F5F7FA'},
      {x: 48, y: 70, r: 3.5, fill: '#1A1815'},
      {x: 70, y: 80, r: 2.6, fill: '#FF873C'},
      {x: 88, y: 66, r: 3.0, fill: '#E9EDF2'},
      {x: 12, y: 50, r: 2.4, fill: '#B9C2CC'},
    ],
  },
];

export const FlakeSwatches: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
      {FLAKE_BLENDS.map((blend, idx) => (
        <div key={blend.name} className="gsap-reveal flex flex-col gap-4 pb-8 border-b border-[#101216]/12">
          <div className="w-full h-40 sm:h-48 overflow-hidden relative" style={{backgroundColor: blend.base}}>
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id={`flake-pat-${idx}`}
                  width="32"
                  height="32"
                  patternUnits="userSpaceOnUse"
                >
                  {blend.specks.map((s, sIdx) => (
                    <polygon
                      key={sIdx}
                      points={`${s.x * 0.32},${s.y * 0.32} ${s.x * 0.32 + s.r},${s.y * 0.32 + s.r * 0.4} ${s.x * 0.32 + s.r * 0.3},${s.y * 0.32 + s.r * 1.1}`}
                      fill={s.fill}
                      opacity="0.9"
                    />
                  ))}
                </pattern>
              </defs>
              <rect width="100" height="100" fill={`url(#flake-pat-${idx})`} />
              <rect width="100" height="100" fill={`url(#flake-pat-${idx})`} transform="translate(11,14) rotate(24 50 50)" opacity="0.72" />
            </svg>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display font-extrabold text-2xl text-[#101216] tracking-tight">
              0{idx + 1}. {blend.name}
            </h3>
            <span className="font-body font-semibold text-xs uppercase tracking-[0.12em] text-[#167BFF]">
              Flake Concept
            </span>
          </div>
          <p className="font-body text-sm text-[#3A424E]">{blend.subtitle}</p>
        </div>
      ))}
    </div>
  );
};
