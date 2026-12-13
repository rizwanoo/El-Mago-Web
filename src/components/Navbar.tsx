import React, {useEffect, useRef, useState} from 'react';
import {ChevronDown, Menu, X} from 'lucide-react';
import {BRAND_LOGO, type AppRoute} from '../config/brandMedia';
import {BorderlessCta} from './BorderlessCta';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({currentRoute, onNavigate}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'flake' | 'washing' | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (route: AppRoute, hash?: string) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    onNavigate(route, hash);
  };

  const openMenu = (key: 'flake' | 'washing') => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(key);
  };

  const scheduleClose = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 160);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#101216]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#101216]/75 via-[#101216]/35 to-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-4 lg:gap-8 h-16 lg:h-28">
        {/* Zone 1: Extra-large original Shield Logo + Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('/');
          }}
          className="inline-flex items-center gap-3.5 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35D5E8]"
          aria-label="El Mago Home"
        >
          <img
            src={BRAND_LOGO.src}
            alt={BRAND_LOGO.alt}
            className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-24 lg:h-24 object-contain transition-transform duration-300 origin-left ${
              scrolled ? 'lg:scale-[0.82]' : 'lg:scale-100'
            }`}
          />
          <span className="font-display font-black tracking-[0.04em] text-lg sm:text-xl lg:text-2xl text-white whitespace-nowrap shrink-0">
            EL MAGO
          </span>
        </a>

        {/* Zone 2: Horizontal Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9 text-[13px] font-body font-bold tracking-[0.08em]"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className={`whitespace-nowrap shrink-0 py-2 transition-colors duration-200 ${
              currentRoute === '/'
                ? 'text-[#35D5E8]'
                : 'text-white/90 hover:text-white'
            }`}
          >
            HOME
          </a>

          {/* Flake Flooring with persistent hover bridge dropdown */}
          <div
            className="relative"
            onMouseEnter={() => openMenu('flake')}
            onMouseLeave={scheduleClose}
          >
            <a
              href="/flake-flooring"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/flake-flooring');
              }}
              onFocus={() => openMenu('flake')}
              aria-expanded={openDropdown === 'flake'}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-2 transition-colors duration-200 ${
                currentRoute === '/flake-flooring'
                  ? 'text-[#35D5E8]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              <span>FLAKE FLOORING</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'flake' ? 'rotate-180 text-[#35D5E8]' : ''
                }`}
                aria-hidden="true"
              />
            </a>

            {openDropdown === 'flake' && (
              <div
                onMouseEnter={() => openMenu('flake')}
                onMouseLeave={scheduleClose}
                className="absolute left-0 top-full pt-3 min-w-[260px]"
              >
                <div className="bg-[#101216]/98 backdrop-blur-lg py-4 px-5 border-t-2 border-[#167BFF] shadow-2xl flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => handleNavClick('/flake-flooring', '#flake-systems')}
                    className="text-left bg-transparent border-0 text-xs font-bold tracking-[0.06em] text-white/90 hover:text-[#35D5E8] transition-colors cursor-pointer py-1"
                  >
                    GARAGE FLAKE FLOORS
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/flake-flooring', '#two-car-environments')}
                    className="text-left bg-transparent border-0 text-xs font-bold tracking-[0.06em] text-white/90 hover:text-[#35D5E8] transition-colors cursor-pointer py-1"
                  >
                    TWO-CAR GARAGE SHOWCASE
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/flake-flooring', '#flake-before-after')}
                    className="text-left bg-transparent border-0 text-xs font-bold tracking-[0.06em] text-white/90 hover:text-[#35D5E8] transition-colors cursor-pointer py-1"
                  >
                    CONCRETE TRANSFORMATIONS
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/our-work', '#contact-form')}
                    className="text-left bg-transparent border-0 text-xs font-extrabold tracking-[0.06em] text-[#F7D827] hover:text-white transition-colors cursor-pointer pt-2 border-t border-white/10"
                  >
                    FREE GARAGE ESTIMATE →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Pressure Washing with persistent hover bridge dropdown */}
          <div
            className="relative"
            onMouseEnter={() => openMenu('washing')}
            onMouseLeave={scheduleClose}
          >
            <a
              href="/pressure-washing"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/pressure-washing');
              }}
              onFocus={() => openMenu('washing')}
              aria-expanded={openDropdown === 'washing'}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-2 transition-colors duration-200 ${
                currentRoute === '/pressure-washing'
                  ? 'text-[#35D5E8]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              <span>PRESSURE WASHING</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'washing' ? 'rotate-180 text-[#35D5E8]' : ''
                }`}
                aria-hidden="true"
              />
            </a>

            {openDropdown === 'washing' && (
              <div
                onMouseEnter={() => openMenu('washing')}
                onMouseLeave={scheduleClose}
                className="absolute left-0 top-full pt-3 min-w-[270px]"
              >
                <div className="bg-[#101216]/98 backdrop-blur-lg py-4 px-5 border-t-2 border-[#EB28A2] shadow-2xl flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => handleNavClick('/pressure-washing', '#residential-washing')}
                    className="text-left bg-transparent border-0 text-xs font-bold tracking-[0.06em] text-white/90 hover:text-[#35D5E8] transition-colors cursor-pointer py-1"
                  >
                    RESIDENTIAL &amp; DRIVEWAYS
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/pressure-washing', '#commercial-washing')}
                    className="text-left bg-transparent border-0 text-xs font-bold tracking-[0.06em] text-white/90 hover:text-[#EB28A2] transition-colors cursor-pointer py-1"
                  >
                    COMMERCIAL &amp; LOADING DOCKS
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/pressure-washing', '#washing-before-after')}
                    className="text-left bg-transparent border-0 text-xs font-bold tracking-[0.06em] text-white/90 hover:text-[#FF873C] transition-colors cursor-pointer py-1"
                  >
                    DIRTY VS. CLEAN REVEAL
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/our-work', '#contact-form')}
                    className="text-left bg-transparent border-0 text-xs font-extrabold tracking-[0.06em] text-[#F7D827] hover:text-white transition-colors cursor-pointer pt-2 border-t border-white/10"
                  >
                    BOOK PRESSURE WASHING →
                  </button>
                </div>
              </div>
            )}
          </div>

          <a
            href="/our-work#gallery"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/our-work', '#gallery');
            }}
            className={`whitespace-nowrap shrink-0 py-2 transition-colors duration-200 ${
              currentRoute === '/our-work'
                ? 'text-[#35D5E8]'
                : 'text-white/90 hover:text-white'
            }`}
          >
            OUR WORK
          </a>

          <a
            href="/our-work#contact-form"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/our-work', '#contact-form');
            }}
            className="whitespace-nowrap shrink-0 py-2 text-white/90 hover:text-[#F7D827] transition-colors duration-200"
          >
            CONTACT
          </a>
        </nav>

        {/* Zone 3: Single Primary Borderless CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden xl:block">
            <BorderlessCta
              label="GET YOUR FREE ESTIMATE"
              tone="yellow"
              size="sm"
              onClick={() => handleNavClick('/our-work', '#contact-form')}
            />
          </div>
          <div className="hidden lg:block xl:hidden">
            <BorderlessCta
              label="FREE ESTIMATE"
              tone="yellow"
              size="sm"
              onClick={() => handleNavClick('/our-work', '#contact-form')}
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 bg-transparent border-0 text-white hover:text-[#35D5E8] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#35D5E8]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Width Editorial Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#101216] border-t border-white/10 px-6 py-8 flex flex-col gap-6 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => handleNavClick('/')}
              className="text-left bg-transparent border-0 font-display font-extrabold text-2xl text-white hover:text-[#35D5E8] cursor-pointer py-1"
            >
              HOME
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('/flake-flooring')}
              className="text-left bg-transparent border-0 font-display font-extrabold text-2xl text-white hover:text-[#35D5E8] cursor-pointer py-1"
            >
              FLAKE FLOORING
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('/pressure-washing')}
              className="text-left bg-transparent border-0 font-display font-extrabold text-2xl text-white hover:text-[#EB28A2] cursor-pointer py-1"
            >
              PRESSURE WASHING
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('/our-work', '#gallery')}
              className="text-left bg-transparent border-0 font-display font-extrabold text-2xl text-white hover:text-[#167BFF] cursor-pointer py-1"
            >
              OUR WORK &amp; OWNER
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('/our-work', '#contact-form')}
              className="text-left bg-transparent border-0 font-display font-extrabold text-2xl text-[#F7D827] hover:text-white cursor-pointer py-1"
            >
              CONTACT
            </button>
          </div>

          <div className="pt-4 border-t border-white/10">
            <BorderlessCta
              label="GET YOUR FREE ESTIMATE"
              tone="yellow"
              size="lg"
              onClick={() => handleNavClick('/our-work', '#contact-form')}
            />
          </div>
        </div>
      )}
    </header>
  );
};
