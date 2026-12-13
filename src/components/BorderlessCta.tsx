import React from 'react';
import {ArrowRight} from 'lucide-react';

type CtaTone = 'yellow' | 'blue' | 'magenta' | 'orange' | 'white' | 'dark';

interface BorderlessCtaProps {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  tone?: CtaTone;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}

const TONE_CLASSES: Record<CtaTone, {text: string; line: string; arrow: string}> = {
  yellow: {
    text: 'text-[#F7D827] hover:text-white',
    line: 'bg-gradient-to-r from-[#F7D827] via-[#FF873C] to-[#EB28A2]',
    arrow: 'text-[#F7D827]',
  },
  blue: {
    text: 'text-[#35D5E8] hover:text-white',
    line: 'bg-gradient-to-r from-[#35D5E8] via-[#167BFF] to-[#813CDA]',
    arrow: 'text-[#35D5E8]',
  },
  magenta: {
    text: 'text-[#EB28A2] hover:text-white',
    line: 'bg-gradient-to-r from-[#EB28A2] via-[#813CDA] to-[#167BFF]',
    arrow: 'text-[#EB28A2]',
  },
  orange: {
    text: 'text-[#FF873C] hover:text-white',
    line: 'bg-gradient-to-r from-[#FF873C] to-[#F7D827]',
    arrow: 'text-[#FF873C]',
  },
  white: {
    text: 'text-white hover:text-[#35D5E8]',
    line: 'bg-gradient-to-r from-white via-[#35D5E8] to-[#167BFF]',
    arrow: 'text-[#35D5E8]',
  },
  dark: {
    text: 'text-[#101216] hover:text-[#167BFF]',
    line: 'bg-gradient-to-r from-[#167BFF] via-[#813CDA] to-[#EB28A2]',
    arrow: 'text-[#167BFF]',
  },
};

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
  sm: 'text-xs sm:text-sm tracking-[0.06em] py-2',
  md: 'text-sm sm:text-base tracking-[0.05em] py-2.5',
  lg: 'text-base sm:text-xl tracking-[0.04em] py-3',
  xl: 'text-xl sm:text-2xl lg:text-[1.75rem] tracking-[0.03em] py-3.5',
};

export const BorderlessCta: React.FC<BorderlessCtaProps> = ({
  label,
  onClick,
  href,
  target,
  rel,
  tone = 'yellow',
  size = 'md',
  type = 'button',
  disabled = false,
  className = '',
}) => {
  const palette = TONE_CLASSES[tone];
  const sizing = SIZE_CLASSES[size];

  const inner = (
    <>
      <span className="inline-flex items-center gap-3 whitespace-nowrap">
        <span>{label}</span>
        <ArrowRight
          className={`mago-cta-arrow shrink-0 ${
            size === 'xl' ? 'w-6 h-6' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'
          } ${palette.arrow}`}
          aria-hidden="true"
        />
      </span>
      <span
        aria-hidden="true"
        className={`mago-cta-line block h-[2px] w-full mt-1.5 ${palette.line}`}
      />
    </>
  );

  const sharedClasses = `group inline-flex flex-col items-start bg-transparent border-0 rounded-none cursor-pointer font-display font-extrabold uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35D5E8] disabled:opacity-50 disabled:cursor-not-allowed ${palette.text} ${sizing} ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={sharedClasses}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={sharedClasses}>
      {inner}
    </button>
  );
};
