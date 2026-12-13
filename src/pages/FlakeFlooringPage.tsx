import React from 'react';
import {BRAND_PROFILE, MEDIA_ASSETS, type AppRoute} from '../config/brandMedia';
import {useGsapScrollAnimations} from '../hooks/useGsapScrollAnimations';
import {BeforeAfterReveal} from '../components/BeforeAfterReveal';
import {BorderlessCta} from '../components/BorderlessCta';
import {EditorialImage} from '../components/EditorialImage';
import {FlakeSwatches} from '../components/FlakeSwatches';

interface FlakeFlooringPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export const FlakeFlooringPage: React.FC<FlakeFlooringPageProps> = ({onNavigate}) => {
  useGsapScrollAnimations('flake-flooring');

  return (
    <div>
      {/* 1. CINEMATIC FLAKE FLOORING HERO */}
      <section className="relative min-h-[84vh] flex items-end overflow-hidden bg-[#101216]">
        <img
          src={MEDIA_ASSETS.flakeCloseTexture.src}
          alt={MEDIA_ASSETS.flakeCloseTexture.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#101216]/90 via-[#101216]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#101216] via-[#101216]/60 to-transparent"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 pt-36 pb-16 sm:pb-24">
          <div className="max-w-4xl">
            <p className="gsap-hero-stagger font-body font-bold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#35D5E8] mb-4">
              GARAGE FLAKE FLOORING · LAS VEGAS, NEVADA
            </p>
            <h1 className="gsap-hero-stagger font-display font-black uppercase text-[clamp(2.65rem,6.5vw,5.6rem)] leading-[0.94] tracking-[-0.02em] text-white text-balance">
              GIVE YOUR GARAGE A{' '}
              <span className="mago-spectrum-text">COMPLETE UPGRADE.</span>
            </h1>
            <p className="gsap-hero-stagger font-body text-base sm:text-xl text-[#E9EDF2] max-w-2xl mt-6 leading-relaxed">
              Decorative flake epoxy garage floors engineered to turn raw,
              dusty Las Vegas concrete into a clean, showroom-ready surface.
            </p>
            <div className="gsap-hero-stagger mt-10 flex flex-wrap items-center gap-8 sm:gap-12">
              <BorderlessCta
                label="GIVE YOUR GARAGE A COMPLETE UPGRADE"
                tone="yellow"
                size="lg"
                onClick={() => onNavigate('/our-work', '#contact-form')}
              />
              <BorderlessCta
                label="DM EL MAGO TODAY"
                tone="blue"
                size="md"
                href={BRAND_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. DECORATIVE FLAKE TEXTURES — BRIGHT WHITE ARCHITECTURAL STUDY */}
      <section id="flake-systems" className="bg-[#FFFFFF] text-[#101216] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">
            <div className="lg:col-span-7 gsap-reveal">
              <p className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#167BFF] mb-3">
                DECORATIVE FLAKE FINISHES
              </p>
              <h2 className="font-display font-extrabold uppercase text-[clamp(2.2rem,4.3vw,3.9rem)] leading-[0.98] text-[#101216] text-balance">
                TEXTURES BUILT FOR MODERN{' '}
                <span className="text-[#813CDA]">AUTOMOTIVE SPACES.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 gsap-reveal pt-2 flex flex-col gap-5">
              <p className="font-body text-base text-[#2C333E] leading-relaxed">
                From crisp charcoal-and-silver speckles to balanced Mojave stone
                tones, decorative flake finishes unify your garage floor with
                depth, traction, and effortless everyday sweep-up.
              </p>
              <BorderlessCta
                label="UPGRADE YOUR FLOOR WITH FLAKE FINISHES"
                tone="dark"
                size="md"
                onClick={() => onNavigate('/our-work', '#contact-form')}
              />
            </div>
          </div>

          <FlakeSwatches />
        </div>
      </section>

      {/* 3. TWO-CAR GARAGE ENVIRONMENTS — DARK OPEN GALLERY */}
      <section id="two-car-environments" className="bg-[#101216] text-white py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col gap-20">
          <div className="gsap-reveal max-w-4xl">
            <p className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#EB28A2] mb-3">
              MODERN GARAGE ENVIRONMENTS
            </p>
            <h2 className="font-display font-extrabold uppercase text-[clamp(2.2rem,4.5vw,4rem)] leading-[0.98] text-white text-balance">
              TRANSFORM YOUR CONCRETE INTO{' '}
              <span className="text-[#F7D827]">SOMETHING ELITE.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center gsap-reveal">
            <div className="lg:col-span-8">
              <EditorialImage
                asset={MEDIA_ASSETS.heroGarageShowcase}
                aspectClass="aspect-[16/9]"
                tone="dark"
                parallax
              />
            </div>
            <div className="lg:col-span-4 flex flex-col items-start gap-5">
              <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-white">
                Two-Car &amp; Multi-Bay Residential Garages
              </h3>
              <p className="font-body text-sm sm:text-base text-[#B9C2CC] leading-relaxed">
                Turn the largest unfinished concrete room in your Las Vegas home
                into an intentional architectural extension of your property.
              </p>
              <BorderlessCta
                label="TRANSFORM YOUR CONCRETE INTO SOMETHING ELITE"
                tone="yellow"
                size="md"
                onClick={() => onNavigate('/our-work', '#contact-form')}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center gsap-reveal">
            <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col items-start gap-5">
              <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-white">
                Real Las Vegas Installation — {BRAND_PROFILE.handle}
              </h3>
              <p className="font-body text-sm sm:text-base text-[#B9C2CC] leading-relaxed">
                Verified project photograph from El Mago&apos;s official Instagram
                post—completed residential flake garage flooring in Las Vegas,
                Nevada.
              </p>
              <BorderlessCta
                label="VIEW ORIGINAL INSTAGRAM POST"
                tone="magenta"
                size="sm"
                href={BRAND_PROFILE.ownerPostUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <EditorialImage
                asset={MEDIA_ASSETS.ownerShowcase}
                aspectClass="aspect-[1284/974]"
                tone="dark"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. GARAGE TRANSFORMATION COMPARISON + CONVERSION CLOSE */}
      <section id="flake-before-after" className="bg-[#E9EDF2] text-[#101216] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 gsap-reveal">
            <div>
              <p className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#167BFF] mb-3">
                SURFACE TRANSFORMATION STUDY
              </p>
              <h2 className="font-display font-extrabold uppercase text-[clamp(2rem,4vw,3.5rem)] leading-[0.98] text-[#101216]">
                FROM STAINED SLAB TO DECORATIVE FLAKE.
              </h2>
            </div>
            <BorderlessCta
              label="TRANSFORM YOUR GARAGE"
              tone="dark"
              size="md"
              onClick={() => onNavigate('/our-work', '#contact-form')}
            />
          </div>

          <div className="gsap-reveal">
            <BeforeAfterReveal
              beforeSrc={MEDIA_ASSETS.drivewayBeforeWeathered.src}
              beforeAlt="Stained weathered concrete slab prior to preparation and coating"
              beforeLabel="Weathered Concrete"
              afterSrc={MEDIA_ASSETS.garageTransformationAfter.src}
              afterAlt={MEDIA_ASSETS.garageTransformationAfter.alt}
              afterLabel="Decorative Flake Finish"
              caption="Editorial comparison illustrating oil-stained raw concrete versus a seamless decorative flake garage floor."
            />
          </div>

          <div className="mt-20 pt-14 border-t border-[#101216]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-8 gsap-reveal">
            <div>
              <h2 className="font-display font-black uppercase text-[clamp(2rem,4vw,3.3rem)] leading-none text-[#101216]">
                READY FOR AN ELITE GARAGE FLOOR?
              </h2>
              <p className="font-body text-base text-[#3A424E] mt-3">
                Request your free Las Vegas estimate or message{' '}
                {BRAND_PROFILE.handle} directly on Instagram.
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
