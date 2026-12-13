import React from 'react';
import {BRAND_PROFILE, MEDIA_ASSETS, type AppRoute} from '../config/brandMedia';
import {useGsapScrollAnimations} from '../hooks/useGsapScrollAnimations';
import {BeforeAfterReveal} from '../components/BeforeAfterReveal';
import {BorderlessCta} from '../components/BorderlessCta';
import {EditorialImage} from '../components/EditorialImage';

interface HomePageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({onNavigate}) => {
  useGsapScrollAnimations('home');

  return (
    <div>
      {/* 1. CINEMATIC FULL-WIDTH HERO — Bright daylight photography kept naturally visible */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-end overflow-hidden bg-[#101216]">
        <img
          src={MEDIA_ASSETS.heroGarageShowcase.src}
          alt={MEDIA_ASSETS.heroGarageShowcase.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured readability scrim: keeps center/right garage sunlit while protecting left-side copy & transparent navbar */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#101216]/85 via-[#101216]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#101216] via-[#101216]/55 to-transparent"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 pt-36 pb-16 sm:pb-24">
          <div className="max-w-4xl">
            <p className="gsap-hero-stagger font-body font-bold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#35D5E8] mb-4">
              LAS VEGAS, NEVADA · {BRAND_PROFILE.handle}
            </p>

            <h1 className="gsap-hero-stagger font-display font-black uppercase text-[clamp(2.75rem,7.2vw,6.15rem)] leading-[0.94] tracking-[-0.02em] text-white text-balance">
              CLEAN SURFACES.
              <br />
              <span className="mago-spectrum-text">ELITE FLOORS.</span>
              <br />
              <span className="text-[#F7D827]">EL MAGO.</span>
            </h1>

            <p className="gsap-hero-stagger font-body text-base sm:text-xl text-[#E9EDF2] max-w-2xl mt-6 leading-relaxed">
              Professional garage flake flooring and residential &amp; commercial
              pressure washing in Las Vegas, Nevada. Transform your space with
              El Mago.
            </p>

            <div className="gsap-hero-stagger mt-10 flex flex-wrap items-center gap-8 sm:gap-12">
              <BorderlessCta
                label="GET YOUR FREE ESTIMATE"
                tone="yellow"
                size="lg"
                onClick={() => onNavigate('/our-work', '#contact-form')}
              />
              <BorderlessCta
                label="EXPLORE OUR WORK"
                tone="white"
                size="lg"
                onClick={() => onNavigate('/our-work', '#gallery')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRIGHT ARCHITECTURAL BRAND STATEMENT */}
      <section className="bg-[#F5F7FA] text-[#101216] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 gsap-reveal">
              <p className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#167BFF] mb-4">
                COMMERCIAL &amp; RESIDENTIAL SURFACE SPECIALISTS
              </p>
              <h2 className="font-display font-extrabold uppercase text-[clamp(2.25rem,4.5vw,4.25rem)] leading-[0.98] tracking-[-0.015em] text-[#101216] text-balance">
                FROM DIRTY DRIVEWAYS TO{' '}
                <span className="text-[#813CDA]">SHOWROOM-READY</span> GARAGES.
              </h2>
            </div>

            <div className="lg:col-span-5 gsap-reveal flex flex-col gap-6 pt-2">
              <p className="font-body text-base sm:text-lg text-[#2C333E] leading-relaxed">
                Serving Las Vegas homeowners, commercial facilities, and vehicle
                enthusiasts with direct, detail-driven execution across decorative
                garage flake floors and exterior pressure washing.
              </p>

              <div className="border-t border-[#101216]/15 pt-6 grid grid-cols-2 gap-x-6 gap-y-3 font-body font-semibold text-sm text-[#101216]">
                <span>01. Garage Flake Floors</span>
                <span>04. Loading Docks</span>
                <span>02. Residential Washing</span>
                <span>05. Driveways</span>
                <span>03. Commercial Washing</span>
                <span>06. Garage Cleaning</span>
              </div>

              <div className="pt-2">
                <BorderlessCta
                  label="REQUEST YOUR FREE ESTIMATE"
                  tone="dark"
                  size="md"
                  onClick={() => onNavigate('/our-work', '#contact-form')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. GARAGE FLAKE FLOORING — ASYMMETRIC DARK SPLIT */}
      <section className="bg-[#101216] text-white py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 gsap-reveal">
              <EditorialImage
                asset={MEDIA_ASSETS.flakeCloseTexture}
                aspectClass="aspect-[4/3]"
                tone="dark"
                parallax
              />
            </div>

            <div className="lg:col-span-5 gsap-reveal flex flex-col items-start gap-6">
              <span className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#35D5E8]">
                GARAGE FLAKE FLOORING · LAS VEGAS
              </span>
              <h2 className="font-display font-extrabold uppercase text-[clamp(2rem,3.8vw,3.5rem)] leading-[0.98] text-white text-balance">
                UPGRADE BARE CONCRETE INTO AN{' '}
                <span className="text-[#167BFF]">ARCHITECTURAL</span> GARAGE FLOOR.
              </h2>
              <p className="font-body text-base text-[#B9C2CC] leading-relaxed">
                Full decorative flake blends built for modern residential garages
                in Las Vegas—turning dusty, oil-spotted slabs into crisp,
                easy-to-clean spaces.
              </p>
              <div className="pt-2 flex flex-col gap-5">
                <BorderlessCta
                  label="UPGRADE YOUR FLOOR WITH FLAKE FINISHES"
                  tone="blue"
                  size="md"
                  onClick={() => onNavigate('/flake-flooring')}
                />
                <BorderlessCta
                  label="TRANSFORM YOUR GARAGE"
                  tone="yellow"
                  size="sm"
                  onClick={() => onNavigate('/our-work', '#contact-form')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AUTHENTIC VERIFIED OWNER & REAL INSTAGRAM PROJECT SHOWCASE */}
      <section className="bg-[#FFFFFF] text-[#101216] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 gsap-reveal flex flex-col items-start gap-6">
              <span className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#EB28A2]">
                AUTHENTIC EL MAGO WORK · {BRAND_PROFILE.handle}
              </span>
              <h2 className="font-display font-extrabold uppercase text-[clamp(2rem,3.8vw,3.5rem)] leading-[0.98] text-[#101216] text-balance">
                REAL LAS VEGAS PROJECTS.{' '}
                <span className="text-[#813CDA]">DIRECT OWNER PRIDE.</span>
              </h2>
              <p className="font-body text-base text-[#2C333E] leading-relaxed">
                Featured directly from El Mago&apos;s official Instagram showcase—a
                custom residential garage flake floor installation in Las Vegas
                opening onto a stone-framed desert driveway.
              </p>
              <div className="border-t border-[#101216]/12 pt-5 w-full flex flex-wrap gap-8 text-xs font-body font-semibold text-[#3A424E] tabular-nums">
                <span>{BRAND_PROFILE.instagramStats.posts} Posts</span>
                <span>{BRAND_PROFILE.instagramStats.followers} Followers</span>
                <span>Las Vegas, Nevada</span>
              </div>
              <div className="pt-2 flex flex-col gap-5">
                <BorderlessCta
                  label="MEET THE OWNER & VIEW OUR WORK"
                  tone="dark"
                  size="md"
                  onClick={() => onNavigate('/our-work', '#owner')}
                />
                <BorderlessCta
                  label="DM EL MAGO TODAY"
                  tone="magenta"
                  size="sm"
                  href={BRAND_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 gsap-reveal">
              <EditorialImage
                asset={MEDIA_ASSETS.ownerShowcase}
                aspectClass="aspect-[1284/974]"
                tone="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. RESIDENTIAL & COMMERCIAL PRESSURE WASHING — STAGGERED EDITORIAL SEQUENCE */}
      <section className="bg-[#E9EDF2] text-[#101216] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col gap-20 lg:gap-28">
          <div className="gsap-reveal max-w-4xl">
            <p className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#FF873C] mb-3">
              RESIDENTIAL &amp; COMMERCIAL PRESSURE WASHING
            </p>
            <h2 className="font-display font-extrabold uppercase text-[clamp(2.25rem,4.4vw,4.15rem)] leading-[0.98] text-[#101216] text-balance">
              DRIVEWAYS. GARAGES.{' '}
              <span className="text-[#167BFF]">LOADING DOCKS.</span>
            </h2>
          </div>

          {/* Residential Feature */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end gsap-reveal">
            <div className="lg:col-span-8">
              <EditorialImage
                asset={MEDIA_ASSETS.drivewayWashingActive}
                aspectClass="aspect-[16/9]"
                tone="light"
                parallax
              />
            </div>
            <div className="lg:col-span-4 flex flex-col items-start gap-4 pb-6">
              <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-[#101216]">
                Residential Driveways &amp; Garages
              </h3>
              <p className="font-body text-sm sm:text-base text-[#2C333E] leading-relaxed">
                Restore weathered concrete driveways, residential garage slabs, and
                walkways across Las Vegas back to clean, uniform appearance.
              </p>
              <BorderlessCta
                label="BRING YOUR DRIVEWAY BACK TO LIFE"
                tone="dark"
                size="md"
                onClick={() => onNavigate('/pressure-washing', '#residential-washing')}
              />
            </div>
          </div>

          {/* Commercial Feature (Reversed Offset) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end gsap-reveal">
            <div className="lg:col-span-4 order-2 lg:order-1 flex flex-col items-start gap-4 pb-6">
              <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-[#101216]">
                Commercial Loading Docks &amp; Aprons
              </h3>
              <p className="font-body text-sm sm:text-base text-[#2C333E] leading-relaxed">
                Keep Las Vegas warehouse bays, commercial loading docks, and
                exterior concrete aprons crisp, clean, and well-maintained.
              </p>
              <BorderlessCta
                label="COMMERCIAL OR RESIDENTIAL — LET'S GET IT DONE"
                tone="dark"
                size="md"
                onClick={() => onNavigate('/pressure-washing', '#commercial-washing')}
              />
            </div>
            <div className="lg:col-span-8 order-1 lg:order-2">
              <EditorialImage
                asset={MEDIA_ASSETS.commercialLoadingDock}
                aspectClass="aspect-[16/9]"
                tone="light"
                parallax
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. BEFORE & AFTER TRANSFORMATION REVEAL */}
      <section className="bg-[#101216] text-white py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 gsap-reveal">
            <div>
              <p className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#F7D827] mb-3">
                SURFACE TRANSFORMATION STUDY
              </p>
              <h2 className="font-display font-extrabold uppercase text-[clamp(2rem,4vw,3.5rem)] leading-[0.98] text-white">
                SEE THE CONTRAST.
              </h2>
            </div>
            <BorderlessCta
              label="BOOK YOUR PRESSURE WASHING"
              tone="orange"
              size="md"
              onClick={() => onNavigate('/our-work', '#contact-form')}
            />
          </div>

          <div className="gsap-reveal">
            <BeforeAfterReveal
              beforeSrc={MEDIA_ASSETS.drivewayBeforeWeathered.src}
              beforeAlt={MEDIA_ASSETS.drivewayBeforeWeathered.alt}
              beforeLabel="Weathered Concrete"
              afterSrc={MEDIA_ASSETS.drivewayWashingActive.src}
              afterAlt={MEDIA_ASSETS.drivewayWashingActive.alt}
              afterLabel="Surface-Cleaned Concrete"
              caption="Editorial surface study illustrating Las Vegas driveway buildup versus rotary surface-cleaned concrete."
            />
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE EL MAGO + FINAL CONVERSION */}
      <section className="bg-[#F5F7FA] text-[#101216] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="gsap-reveal mb-14 max-w-3xl">
            <p className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#167BFF] mb-3">
              WHY LAS VEGAS PROPERTY OWNERS CALL EL MAGO
            </p>
            <h2 className="font-display font-extrabold uppercase text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[0.98] text-[#101216]">
              BUILT ON DIRECT WORK ETHIC &amp; VISIBLE RESULTS.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 gsap-reveal">
            <div className="pt-6 border-t border-[#101216]/15">
              <span className="font-display font-black text-3xl text-[#167BFF] tabular-nums">01</span>
              <h3 className="font-display font-extrabold uppercase text-2xl mt-2 text-[#101216]">
                Las Vegas Local Focus
              </h3>
              <p className="font-body text-sm sm:text-base text-[#3A424E] mt-2 leading-relaxed">
                Dedicated to residential homes and commercial properties across
                Las Vegas, Nevada—understanding desert dust, tire buildup, and
                sun-baked concrete.
              </p>
            </div>

            <div className="pt-6 border-t border-[#101216]/15">
              <span className="font-display font-black text-3xl text-[#813CDA] tabular-nums">02</span>
              <h3 className="font-display font-extrabold uppercase text-2xl mt-2 text-[#101216]">
                Floors &amp; Exterior Cleaning Under One Brand
              </h3>
              <p className="font-body text-sm sm:text-base text-[#3A424E] mt-2 leading-relaxed">
                Whether you are transforming an interior garage with decorative
                flake flooring or washing driveways and loading docks outside, one
                focused specialist handles it cleanly.
              </p>
            </div>

            <div className="pt-6 border-t border-[#101216]/15">
              <span className="font-display font-black text-3xl text-[#EB28A2] tabular-nums">03</span>
              <h3 className="font-display font-extrabold uppercase text-2xl mt-2 text-[#101216]">
                Commercial &amp; Residential Ready
              </h3>
              <p className="font-body text-sm sm:text-base text-[#3A424E] mt-2 leading-relaxed">
                Equipped for private two-car garages and residential driveways as
                well as commercial loading docks and business concrete aprons.
              </p>
            </div>

            <div className="pt-6 border-t border-[#101216]/15">
              <span className="font-display font-black text-3xl text-[#FF873C] tabular-nums">04</span>
              <h3 className="font-display font-extrabold uppercase text-2xl mt-2 text-[#101216]">
                Free Estimates — Fast Instagram DM
              </h3>
              <p className="font-body text-sm sm:text-base text-[#3A424E] mt-2 leading-relaxed">
                Straightforward quoting with zero pressure—submit your project
                details here or message {BRAND_PROFILE.handle} directly on Instagram
                for a free estimate.
              </p>
            </div>
          </div>

          <div className="mt-20 pt-14 border-t border-[#101216]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-8 gsap-reveal">
            <div>
              <h2 className="font-display font-black uppercase text-[clamp(2rem,4vw,3.4rem)] leading-none text-[#101216]">
                MAKE YOUR PROPERTY LOOK ELITE.
              </h2>
              <p className="font-body text-base text-[#3A424E] mt-3">
                Free estimates in Las Vegas, Nevada for Garage Flake Flooring &amp;
                Pressure Washing.
              </p>
            </div>
            <BorderlessCta
              label="GET YOUR FREE ESTIMATE NOW"
              tone="dark"
              size="xl"
              onClick={() => onNavigate('/our-work', '#contact-form')}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
