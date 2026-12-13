import React from 'react';
import {BRAND_PROFILE, MEDIA_ASSETS, type AppRoute} from '../config/brandMedia';
import {useGsapScrollAnimations} from '../hooks/useGsapScrollAnimations';
import {BeforeAfterReveal} from '../components/BeforeAfterReveal';
import {BorderlessCta} from '../components/BorderlessCta';
import {EditorialImage} from '../components/EditorialImage';

interface PressureWashingPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export const PressureWashingPage: React.FC<PressureWashingPageProps> = ({onNavigate}) => {
  useGsapScrollAnimations('pressure-washing');

  return (
    <div>
      {/* 1. PRESSURE WASHING HERO */}
      <section className="relative min-h-[84vh] flex items-end overflow-hidden bg-[#101216]">
        <img
          src={MEDIA_ASSETS.drivewayWashingActive.src}
          alt={MEDIA_ASSETS.drivewayWashingActive.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#101216]/90 via-[#101216]/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#101216] via-[#101216]/60 to-transparent"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 pt-36 pb-16 sm:pb-24">
          <div className="max-w-4xl">
            <p className="gsap-hero-stagger font-body font-bold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#FF873C] mb-4">
              RESIDENTIAL &amp; COMMERCIAL PRESSURE WASHING · LAS VEGAS, NV
            </p>
            <h1 className="gsap-hero-stagger font-display font-black uppercase text-[clamp(2.65rem,6.5vw,5.6rem)] leading-[0.94] tracking-[-0.02em] text-white text-balance">
              DRIVEWAYS. GARAGES.{' '}
              <span className="mago-spectrum-text">LOADING DOCKS.</span>
            </h1>
            <p className="gsap-hero-stagger font-body text-base sm:text-xl text-[#E9EDF2] max-w-2xl mt-6 leading-relaxed">
              Dedicated exterior concrete and surface washing across Las Vegas
              for homeowners and commercial property operators.
            </p>
            <div className="gsap-hero-stagger mt-10 flex flex-wrap items-center gap-8 sm:gap-12">
              <BorderlessCta
                label="BOOK YOUR PRESSURE WASHING"
                tone="yellow"
                size="lg"
                onClick={() => onNavigate('/our-work', '#contact-form')}
              />
              <BorderlessCta
                label="DM EL MAGO TODAY"
                tone="orange"
                size="md"
                href={BRAND_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. RESIDENTIAL PRESSURE WASHING — DISTINCT BRIGHT SECTION */}
      <section id="residential-washing" className="bg-[#FFFFFF] text-[#101216] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end gsap-reveal">
            <div className="lg:col-span-7">
              <p className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#167BFF] mb-3">
                DIVISION 01 · RESIDENTIAL PRESSURE WASHING
              </p>
              <h2 className="font-display font-extrabold uppercase text-[clamp(2.25rem,4.4vw,4rem)] leading-[0.98] text-[#101216] text-balance">
                BRING YOUR DRIVEWAY{' '}
                <span className="text-[#167BFF]">BACK TO LIFE.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-base text-[#2C333E] leading-relaxed">
                Las Vegas sun, desert dust, tire markings, and garage traffic
                leave concrete looking worn out. El Mago restores residential
                driveways, garages, and exterior concrete surfaces.
              </p>
            </div>
          </div>

          {/* Asymmetric 2-image editorial sequence: Weathered vs Clean */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start gsap-reveal">
            <div className="lg:col-span-5">
              <EditorialImage
                asset={MEDIA_ASSETS.drivewayBeforeWeathered}
                aspectClass="aspect-[4/3]"
                tone="light"
              />
            </div>
            <div className="lg:col-span-7 flex flex-col gap-8">
              <EditorialImage
                asset={MEDIA_ASSETS.drivewayWashingActive}
                aspectClass="aspect-[16/9]"
                tone="light"
                parallax
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#101216]/15">
                <div>
                  <h3 className="font-display font-extrabold uppercase text-lg text-[#101216]">
                    Driveway Washing
                  </h3>
                  <p className="font-body text-sm text-[#3A424E] mt-1">
                    Residential concrete driveways and street aprons.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-extrabold uppercase text-lg text-[#101216]">
                    Garage Cleaning
                  </h3>
                  <p className="font-body text-sm text-[#3A424E] mt-1">
                    Deep surface washing for bare concrete garage slabs.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-extrabold uppercase text-lg text-[#101216]">
                    Exterior Concrete
                  </h3>
                  <p className="font-body text-sm text-[#3A424E] mt-1">
                    Walkways, entry paths, and residential hardscapes.
                  </p>
                </div>
              </div>
              <div>
                <BorderlessCta
                  label="BRING YOUR DRIVEWAY BACK TO LIFE"
                  tone="dark"
                  size="lg"
                  onClick={() => onNavigate('/our-work', '#contact-form')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMMERCIAL PRESSURE WASHING — DISTINCT DARK SECTION */}
      <section id="commercial-washing" className="bg-[#101216] text-white py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end gsap-reveal">
            <div className="lg:col-span-7">
              <p className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#EB28A2] mb-3">
                DIVISION 02 · COMMERCIAL PRESSURE WASHING
              </p>
              <h2 className="font-display font-extrabold uppercase text-[clamp(2.25rem,4.4vw,4rem)] leading-[0.98] text-white text-balance">
                LOADING DOCKS &amp;{' '}
                <span className="text-[#EB28A2]">COMMERCIAL CONCRETE.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-base text-[#B9C2CC] leading-relaxed">
                Keep Las Vegas commercial loading docks, warehouse bays, and
                business premises clean, presentable, and ready for daily
                operations.
              </p>
            </div>
          </div>

          <div className="gsap-reveal">
            <EditorialImage
              asset={MEDIA_ASSETS.commercialLoadingDock}
              aspectClass="aspect-[16/9]"
              tone="dark"
              parallax
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-8 border-t border-white/12 gsap-reveal">
            <div>
              <span className="font-display font-black text-2xl text-[#35D5E8] tabular-nums">01</span>
              <h3 className="font-display font-extrabold uppercase text-xl mt-2 text-white">
                Loading Dock Cleaning
              </h3>
              <p className="font-body text-sm text-[#B9C2CC] mt-2 leading-relaxed">
                Clearing buildup across shipping bays, dock ramps, and freight
                aprons in Las Vegas.
              </p>
            </div>
            <div>
              <span className="font-display font-black text-2xl text-[#EB28A2] tabular-nums">02</span>
              <h3 className="font-display font-extrabold uppercase text-xl mt-2 text-white">
                Commercial Concrete Surfaces
              </h3>
              <p className="font-body text-sm text-[#B9C2CC] mt-2 leading-relaxed">
                High-traffic concrete walkways, service pads, and exterior
                commercial slabs.
              </p>
            </div>
            <div>
              <span className="font-display font-black text-2xl text-[#F7D827] tabular-nums">03</span>
              <h3 className="font-display font-extrabold uppercase text-xl mt-2 text-white">
                Business Premises
              </h3>
              <p className="font-body text-sm text-[#B9C2CC] mt-2 leading-relaxed">
                Clean storefronts, entry aprons, and property exteriors built for
                first impressions.
              </p>
            </div>
          </div>

          <div className="gsap-reveal">
            <BorderlessCta
              label="COMMERCIAL OR RESIDENTIAL — LET'S GET IT DONE"
              tone="magenta"
              size="lg"
              onClick={() => onNavigate('/our-work', '#contact-form')}
            />
          </div>
        </div>
      </section>

      {/* 4. DIRTY VS CLEAN INTERACTIVE COMPARISON + CONVERSION */}
      <section id="washing-before-after" className="bg-[#F5F7FA] text-[#101216] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 gsap-reveal">
            <div>
              <p className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#FF873C] mb-3">
                DIRTY VS. CLEAN SURFACE REVEAL
              </p>
              <h2 className="font-display font-extrabold uppercase text-[clamp(2rem,4vw,3.5rem)] leading-[0.98] text-[#101216]">
                MAKE YOUR PROPERTY LOOK ELITE.
              </h2>
            </div>
            <BorderlessCta
              label="MAKE YOUR PROPERTY LOOK ELITE"
              tone="dark"
              size="md"
              onClick={() => onNavigate('/our-work', '#contact-form')}
            />
          </div>

          <div className="gsap-reveal">
            <BeforeAfterReveal
              beforeSrc={MEDIA_ASSETS.drivewayBeforeWeathered.src}
              beforeAlt={MEDIA_ASSETS.drivewayBeforeWeathered.alt}
              beforeLabel="Before Cleaning"
              afterSrc={MEDIA_ASSETS.drivewayWashingActive.src}
              afterAlt={MEDIA_ASSETS.drivewayWashingActive.alt}
              afterLabel="After Pressure Washing"
              caption="Interactive comparison: weathered Las Vegas driveway buildup versus clean concrete."
            />
          </div>

          <div className="mt-20 pt-14 border-t border-[#101216]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-8 gsap-reveal">
            <div>
              <h2 className="font-display font-black uppercase text-[clamp(2rem,4vw,3.3rem)] leading-none text-[#101216]">
                GET YOUR FREE PRESSURE WASHING ESTIMATE.
              </h2>
              <p className="font-body text-base text-[#3A424E] mt-3">
                Las Vegas residential driveways, garages, and commercial loading
                docks.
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
