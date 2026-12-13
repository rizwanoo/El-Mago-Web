import React from 'react';
import {Instagram} from 'lucide-react';
import {BRAND_LOGO, BRAND_PROFILE, type AppRoute} from '../config/brandMedia';
import {BorderlessCta} from './BorderlessCta';

interface FooterProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({onNavigate}) => {
  return (
    <footer className="bg-[#0B0D10] text-white relative">
      <div className="h-[3px] w-full mago-spectrum-line" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Brand Column with Prominent Shield Logo */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35D5E8]"
            >
              <img
                src={BRAND_LOGO.src}
                alt={BRAND_LOGO.alt}
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain shrink-0"
              />
              <div>
                <p className="font-display font-black text-3xl sm:text-4xl tracking-[0.03em] text-white leading-none">
                  EL MAGO
                </p>
                <p className="font-body font-semibold text-xs tracking-[0.14em] uppercase text-[#35D5E8] mt-2">
                  FLAKE FLOORING &amp; PRESSURE WASHING
                </p>
                <p className="font-body text-sm text-[#B9C2CC] mt-1">
                  Las Vegas, Nevada
                </p>
              </div>
            </a>

            <p className="font-body text-sm sm:text-base text-[#B9C2CC] max-w-md leading-relaxed">
              Commercial &amp; Residential Pressure Washing · Garage Flake Floors ·
              Loading Docks · Driveways · Garages.
            </p>

            <div className="pt-2">
              <BorderlessCta
                label="GET YOUR FREE ESTIMATE — DM EL MAGO NOW"
                tone="yellow"
                size="md"
                href={BRAND_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="font-display font-bold text-xs tracking-[0.16em] uppercase text-[#B9C2CC]">
              NAVIGATION
            </h3>
            <ul className="flex flex-col gap-3 font-body font-semibold text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="bg-transparent border-0 p-0 text-white hover:text-[#35D5E8] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/flake-flooring')}
                  className="bg-transparent border-0 p-0 text-white hover:text-[#167BFF] transition-colors cursor-pointer"
                >
                  Garage Flake Flooring
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/pressure-washing')}
                  className="bg-transparent border-0 p-0 text-white hover:text-[#EB28A2] transition-colors cursor-pointer"
                >
                  Residential &amp; Commercial Pressure Washing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/our-work', '#owner')}
                  className="bg-transparent border-0 p-0 text-white hover:text-[#813CDA] transition-colors cursor-pointer"
                >
                  Owner &amp; Our Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/our-work', '#contact-form')}
                  className="bg-transparent border-0 p-0 text-[#F7D827] hover:text-white transition-colors cursor-pointer"
                >
                  Request Free Estimate
                </button>
              </li>
            </ul>
          </div>

          {/* Services & Direct Instagram Column */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="font-display font-bold text-xs tracking-[0.16em] uppercase text-[#B9C2CC]">
              LAS VEGAS SERVICES
            </h3>
            <p className="font-body text-sm text-white/85 leading-7">
              Garage Flake Flooring · Commercial Pressure Washing · Residential
              Pressure Washing · Loading Dock Cleaning · Driveway Pressure
              Washing · Garage Cleaning
            </p>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <span className="font-display font-bold text-xs tracking-[0.16em] uppercase text-[#B9C2CC]">
                OFFICIAL INSTAGRAM
              </span>
              <a
                href={BRAND_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 font-display font-extrabold text-lg text-white hover:text-[#EB28A2] transition-colors"
              >
                <Instagram className="w-5 h-5 text-[#EB28A2]" aria-hidden="true" />
                <span>@el_mago_lv · FREE Estimates – DM Us</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B9C2CC]">
          <p>© {new Date().getFullYear()} El Mago — Flake Flooring &amp; Pressure Washing. Las Vegas, Nevada.</p>
          <p>
            Official Profile:{' '}
            <a
              href={BRAND_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#35D5E8] underline underline-offset-4"
            >
              instagram.com/el_mago_lv
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
