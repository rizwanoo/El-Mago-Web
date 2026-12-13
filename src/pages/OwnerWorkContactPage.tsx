import React, {useEffect, useMemo, useState} from 'react';
import {CheckCircle2, Copy, ExternalLink, Instagram, Trash2, Upload} from 'lucide-react';
import {BRAND_PROFILE, MEDIA_ASSETS, type AppRoute, type MediaAsset} from '../config/brandMedia';
import {useGsapScrollAnimations} from '../hooks/useGsapScrollAnimations';
import {BorderlessCta} from '../components/BorderlessCta';
import {EditorialImage} from '../components/EditorialImage';

interface OwnerWorkContactPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

type GalleryFilter = 'all' | 'flake' | 'residential' | 'commercial';

interface GalleryEntry {
  asset: MediaAsset;
  group: Exclude<GalleryFilter, 'all'>;
  spanClass: string;
  aspectClass: string;
}

const GALLERY_ITEMS: GalleryEntry[] = [
  {
    asset: MEDIA_ASSETS.ownerShowcase,
    group: 'flake',
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[1284/974]',
  },
  {
    asset: MEDIA_ASSETS.flakeCloseTexture,
    group: 'flake',
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    asset: MEDIA_ASSETS.drivewayWashingActive,
    group: 'residential',
    spanClass: 'lg:col-span-8',
    aspectClass: 'aspect-[16/9]',
  },
  {
    asset: MEDIA_ASSETS.drivewayBeforeWeathered,
    group: 'residential',
    spanClass: 'lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    asset: MEDIA_ASSETS.commercialLoadingDock,
    group: 'commercial',
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/9]',
  },
  {
    asset: MEDIA_ASSETS.garageTransformationAfter,
    group: 'flake',
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
];

interface SubmissionResult {
  referenceId: string;
  deliveryMode: 'smtp' | 'recorded_awaiting_dm';
  message: string;
  summaryText: string;
}

export const OwnerWorkContactPage: React.FC<OwnerWorkContactPageProps> = () => {
  useGsapScrollAnimations('our-work');

  const [filter, setFilter] = useState<GalleryFilter>('all');

  // Enquiry Form State
  const [csrfToken, setCsrfToken] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectLocation, setProjectLocation] = useState('');
  const [serviceRequired, setServiceRequired] = useState<string>(BRAND_PROFILE.confirmedServices[0]);
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>('Residential');
  const [projectDescription, setProjectDescription] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // Honeypot
  const [photos, setPhotos] = useState<File[]>([]);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const loadCsrf = async () => {
    try {
      const resp = await fetch('/api/csrf-token', {cache: 'no-store'});
      if (resp.ok) {
        const data = (await resp.json()) as {token?: string};
        if (data.token) setCsrfToken(data.token);
      }
    } catch {
      // Handled gracefully on submit if token missing
    }
  };

  useEffect(() => {
    loadCsrf();
  }, []);

  const photoPreviews = useMemo(
    () =>
      photos.map((file) => ({
        name: file.name,
        sizeKb: Math.max(1, Math.round(file.size / 1024)),
        url: URL.createObjectURL(file),
      })),
    [photos]
  );

  useEffect(() => {
    return () => {
      photoPreviews.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [photoPreviews]);

  const filteredGallery = useMemo(() => {
    if (filter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.group === filter);
  }, [filter]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    const validTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
    const nextPhotos = [...photos];
    for (const file of selected) {
      if (nextPhotos.length >= 4) break;
      if (!validTypes.has(file.type)) {
        setFormError('Only JPG, PNG, or WEBP project photos can be uploaded.');
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        setFormError(`"${file.name}" exceeds the 5MB per-photo limit.`);
        continue;
      }
      nextPhotos.push(file);
    }
    setPhotos(nextPhotos);
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const validateClient = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) errs.fullName = 'Please enter your full name.';
    if (phone.replace(/\D/g, '').length < 7) errs.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (projectLocation.trim().length < 3) {
      errs.projectLocation = 'Please enter your Las Vegas area or neighborhood.';
    }
    if (projectDescription.trim().length < 10) {
      errs.projectDescription = 'Please describe your concrete surface or cleaning scope.';
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const errs = validateClient();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      let activeToken = csrfToken;
      if (!activeToken) {
        const tokenResp = await fetch('/api/csrf-token', {cache: 'no-store'});
        if (tokenResp.ok) {
          const tokenData = (await tokenResp.json()) as {token?: string};
          activeToken = tokenData.token || '';
          setCsrfToken(activeToken);
        }
      }

      const body = new FormData();
      body.append('fullName', fullName.trim());
      body.append('phone', phone.trim());
      body.append('email', email.trim());
      body.append('projectLocation', projectLocation.trim());
      body.append('serviceRequired', serviceRequired);
      body.append('propertyType', propertyType);
      body.append('projectDescription', projectDescription.trim());
      body.append('companyWebsite', companyWebsite);
      photos.forEach((p) => body.append('photos', p));

      const resp = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'X-CSRF-Token': activeToken,
        },
        body,
      });

      const contentType = resp.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        const summaryText = [
          `El Mago Free Estimate Request`,
          `Name: ${fullName.trim()}`,
          `Phone: ${phone.trim()}`,
          `Email: ${email.trim()}`,
          `Location: ${projectLocation.trim()}`,
          `Service: ${serviceRequired} (${propertyType})`,
          `Details: ${projectDescription.trim()}`,
        ].join('\n');
        setSubmissionResult({
          referenceId: 'DIRECT-DM',
          deliveryMode: 'recorded_awaiting_dm',
          message:
            'This hosting environment does not run the Node backend relay. Copy your prepared project summary below and send it directly to @el_mago_lv on Instagram for a free estimate.',
          summaryText,
        });
        return;
      }

      const payload = (await resp.json()) as {
        ok: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
        referenceId?: string;
        deliveryMode?: 'smtp' | 'recorded_awaiting_dm';
        message?: string;
      };

      if (!resp.ok || !payload.ok) {
        if (payload.fieldErrors) setFieldErrors(payload.fieldErrors);
        setFormError(
          payload.error || 'Could not submit your enquiry. Please DM @el_mago_lv directly.'
        );
        return;
      }

      const summaryText = [
        `El Mago Free Estimate (${payload.referenceId || 'Enquiry'})`,
        `Name: ${fullName.trim()}`,
        `Phone: ${phone.trim()}`,
        `Email: ${email.trim()}`,
        `Location: ${projectLocation.trim()}`,
        `Service: ${serviceRequired} (${propertyType})`,
        `Details: ${projectDescription.trim()}`,
      ].join('\n');

      setSubmissionResult({
        referenceId: payload.referenceId || 'RECORDED',
        deliveryMode: payload.deliveryMode || 'recorded_awaiting_dm',
        message: payload.message || 'Enquiry recorded.',
        summaryText,
      });

      setFullName('');
      setPhone('');
      setEmail('');
      setProjectLocation('');
      setProjectDescription('');
      setPhotos([]);
      setFieldErrors({});
      loadCsrf();
    } catch {
      setFormError('Network error submitting enquiry. Please DM @el_mago_lv on Instagram.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submissionResult) return;
    try {
      await navigator.clipboard.writeText(submissionResult.summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div>
      {/* 1. OWNER SHOWCASE — AUTHENTIC @el_mago_lv INSTAGRAM PHOTOGRAPH */}
      <section id="owner" className="bg-[#101216] text-white pt-36 lg:pt-44 pb-20 lg:pb-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 gsap-hero-stagger">
              <EditorialImage
                asset={MEDIA_ASSETS.ownerShowcase}
                aspectClass="aspect-[1284/974]"
                tone="dark"
              />
            </div>

            <div className="lg:col-span-6 gsap-hero-stagger flex flex-col items-start gap-6">
              <p className="font-body font-bold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#EB28A2]">
                OWNER &amp; BRAND PROFILE · {BRAND_PROFILE.handle}
              </p>

              <h1 className="font-display font-black uppercase text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.94] tracking-[-0.02em] text-white text-balance">
                EL MAGO —{' '}
                <span className="mago-spectrum-text">LAS VEGAS.</span>
              </h1>

              <p className="font-body text-base sm:text-lg text-[#E9EDF2] leading-relaxed">
                Entrepreneur operating directly across Las Vegas, Nevada under{' '}
                <strong className="text-white font-semibold">{BRAND_PROFILE.handle}</strong>
                —bringing focused hands-on care to garage flake floor installations
                and residential &amp; commercial pressure washing.
              </p>

              {/* Verified Instagram Profile Bio & Numbers (clean unboxed text) */}
              <div className="w-full border-t border-b border-white/15 py-6 flex flex-col gap-4">
                <p className="font-body font-semibold text-sm text-[#35D5E8]">
                  Commercial &amp; Residential Pressure Washing · Garage Flake Floors ·
                  Loading Docks • Driveways • Garages · FREE Estimates – DM Us
                </p>
                <div className="flex flex-wrap gap-8 font-body text-sm text-[#B9C2CC] tabular-nums">
                  <span>
                    <strong className="text-white font-bold">
                      ~{BRAND_PROFILE.instagramStats.posts}
                    </strong>{' '}
                    Posts
                  </span>
                  <span>
                    <strong className="text-white font-bold">
                      ~{BRAND_PROFILE.instagramStats.followers}
                    </strong>{' '}
                    Followers
                  </span>
                  <span>
                    <strong className="text-white font-bold">
                      ~{BRAND_PROFILE.instagramStats.following}
                    </strong>{' '}
                    Following
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-8">
                <BorderlessCta
                  label="DM EL MAGO TODAY"
                  tone="yellow"
                  size="lg"
                  href={BRAND_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
                <BorderlessCta
                  label="VIEW ORIGINAL POST"
                  tone="magenta"
                  size="md"
                  href={BRAND_PROFILE.ownerPostUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR WORK — OPEN ASYMMETRIC GALLERY (ZERO CARDS / ZERO BOXES) */}
      <section id="gallery" className="bg-[#F5F7FA] text-[#101216] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 gsap-reveal">
            <div>
              <p className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#167BFF] mb-3">
                PROJECT &amp; FINISH ARCHIVE
              </p>
              <h2 className="font-display font-extrabold uppercase text-[clamp(2.25rem,4.4vw,4rem)] leading-[0.98] text-[#101216]">
                OUR WORK.
              </h2>
            </div>

            {/* Interactive Filter Tabs (unboxed clean underline controls) */}
            <div className="flex flex-wrap items-center gap-6 border-b border-[#101216]/15 pb-2">
              {(
                [
                  {id: 'all', label: 'All'},
                  {id: 'flake', label: 'Garage Flake Flooring'},
                  {id: 'residential', label: 'Residential & Driveways'},
                  {id: 'commercial', label: 'Commercial & Loading Docks'},
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`bg-transparent border-0 pb-2 text-xs sm:text-sm font-display font-extrabold uppercase tracking-[0.06em] cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    filter === tab.id
                      ? 'text-[#167BFF] border-b-2 border-[#167BFF] -mb-[9px]'
                      : 'text-[#5A6575] hover:text-[#101216]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {filteredGallery.map((entry) => (
              <div key={entry.asset.id} className={`${entry.spanClass} gsap-reveal`}>
                <EditorialImage
                  asset={entry.asset}
                  aspectClass={entry.aspectClass}
                  tone="light"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CONTACT & FREE ESTIMATE ENQUIRY FORM */}
      <section id="contact-form" className="bg-[#101216] text-white py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
            {/* Left Column: Direct Instagram DM Primary Contact + Location */}
            <div className="lg:col-span-5 gsap-reveal flex flex-col items-start gap-8">
              <div>
                <p className="font-body font-bold text-xs tracking-[0.18em] uppercase text-[#F7D827] mb-3">
                  FREE ESTIMATES · LAS VEGAS, NEVADA
                </p>
                <h2 className="font-display font-black uppercase text-[clamp(2.2rem,4.2vw,3.8rem)] leading-[0.95] text-white text-balance">
                  GET YOUR FREE ESTIMATE —{' '}
                  <span className="text-[#EB28A2]">DM EL MAGO NOW.</span>
                </h2>
              </div>

              <p className="font-body text-base text-[#B9C2CC] leading-relaxed">
                El Mago offers free estimates via direct message on Instagram.
                Send a message straight to{' '}
                <strong className="text-white">{BRAND_PROFILE.handle}</strong> or
                submit your project details and optional photos using the form.
              </p>

              <div className="w-full border-t border-white/15 pt-6 flex flex-col gap-5">
                <div>
                  <span className="font-display font-bold text-xs tracking-[0.14em] uppercase text-[#B9C2CC]">
                    SERVICE AREA
                  </span>
                  <p className="font-display font-extrabold text-2xl text-white mt-1">
                    Las Vegas, Nevada
                  </p>
                </div>

                <div>
                  <span className="font-display font-bold text-xs tracking-[0.14em] uppercase text-[#B9C2CC]">
                    PRIMARY CONTACT DESTINATION
                  </span>
                  <a
                    href={BRAND_PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-3 font-display font-extrabold text-2xl text-[#35D5E8] hover:text-[#F7D827] transition-colors"
                  >
                    <Instagram className="w-6 h-6 text-[#EB28A2]" aria-hidden="true" />
                    <span>instagram.com/el_mago_lv</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <BorderlessCta
                label="OPEN @el_mago_lv INSTAGRAM DM"
                tone="magenta"
                size="lg"
                href={BRAND_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            </div>

            {/* Right Column: Borderless Underline Project Enquiry Form */}
            <div className="lg:col-span-7 gsap-reveal">
              {submissionResult ? (
                <div className="py-6 border-t border-b border-white/20 flex flex-col gap-6">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-7 h-7 text-[#35D5E8] shrink-0 mt-1" />
                    <div>
                      <p className="font-display font-bold text-xs tracking-[0.16em] uppercase text-[#35D5E8]">
                        REFERENCE {submissionResult.referenceId}
                      </p>
                      <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-white mt-1">
                        {submissionResult.deliveryMode === 'smtp'
                          ? 'Project Enquiry Sent'
                          : 'Project Enquiry Recorded'}
                      </h3>
                      <p className="font-body text-sm sm:text-base text-[#B9C2CC] mt-3 leading-relaxed">
                        {submissionResult.message}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-8 pt-2">
                    <BorderlessCta
                      label="MESSAGE @el_mago_lv ON INSTAGRAM"
                      tone="yellow"
                      size="md"
                      href={BRAND_PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 bg-transparent border-0 text-sm font-display font-bold uppercase tracking-[0.06em] text-[#35D5E8] hover:text-white cursor-pointer py-2"
                    >
                      <Copy className="w-4 h-4" />
                      <span>{copiedSummary ? 'Copied Summary!' : 'Copy Summary for DM'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmissionResult(null)}
                      className="bg-transparent border-0 text-xs font-bold uppercase tracking-[0.1em] text-[#B9C2CC] hover:text-white cursor-pointer py-2"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
                  {/* Honeypot anti-spam trap */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="companyWebsite">Company Website</label>
                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={companyWebsite}
                      onChange={(e) => setCompanyWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block font-display font-bold text-xs tracking-[0.14em] uppercase text-[#B9C2CC] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-transparent border-0 border-b border-white/25 focus:border-[#35D5E8] focus:outline-none py-3 text-base text-white placeholder:text-white/35 transition-colors"
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1.5 text-xs text-[#FF873C]">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block font-display font-bold text-xs tracking-[0.14em] uppercase text-[#B9C2CC] mb-2"
                      >
                        Phone *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(702) 000-0000"
                        className="w-full bg-transparent border-0 border-b border-white/25 focus:border-[#35D5E8] focus:outline-none py-3 text-base text-white placeholder:text-white/35 transition-colors"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1.5 text-xs text-[#FF873C]">{fieldErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label
                        htmlFor="email"
                        className="block font-display font-bold text-xs tracking-[0.14em] uppercase text-[#B9C2CC] mb-2"
                      >
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full bg-transparent border-0 border-b border-white/25 focus:border-[#35D5E8] focus:outline-none py-3 text-base text-white placeholder:text-white/35 transition-colors"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs text-[#FF873C]">{fieldErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="projectLocation"
                        className="block font-display font-bold text-xs tracking-[0.14em] uppercase text-[#B9C2CC] mb-2"
                      >
                        Project Location (Las Vegas Area) *
                      </label>
                      <input
                        id="projectLocation"
                        type="text"
                        required
                        value={projectLocation}
                        onChange={(e) => setProjectLocation(e.target.value)}
                        placeholder="Neighborhood / Las Vegas, NV"
                        className="w-full bg-transparent border-0 border-b border-white/25 focus:border-[#35D5E8] focus:outline-none py-3 text-base text-white placeholder:text-white/35 transition-colors"
                      />
                      {fieldErrors.projectLocation && (
                        <p className="mt-1.5 text-xs text-[#FF873C]">
                          {fieldErrors.projectLocation}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-end">
                    <div>
                      <label
                        htmlFor="serviceRequired"
                        className="block font-display font-bold text-xs tracking-[0.14em] uppercase text-[#B9C2CC] mb-2"
                      >
                        Service Required *
                      </label>
                      <select
                        id="serviceRequired"
                        value={serviceRequired}
                        onChange={(e) => setServiceRequired(e.target.value)}
                        className="w-full bg-[#101216] border-0 border-b border-white/25 focus:border-[#35D5E8] focus:outline-none py-3 text-base text-white transition-colors cursor-pointer"
                      >
                        {BRAND_PROFILE.confirmedServices.map((svc) => (
                          <option key={svc} value={svc}>
                            {svc}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block font-display font-bold text-xs tracking-[0.14em] uppercase text-[#B9C2CC] mb-3">
                        Residential or Commercial *
                      </span>
                      <div className="flex items-center gap-6 border-b border-white/25 pb-2.5">
                        {(['Residential', 'Commercial'] as const).map((kind) => (
                          <button
                            key={kind}
                            type="button"
                            onClick={() => setPropertyType(kind)}
                            className={`bg-transparent border-0 p-0 font-display font-extrabold uppercase tracking-[0.06em] text-sm cursor-pointer transition-colors ${
                              propertyType === kind
                                ? 'text-[#F7D827]'
                                : 'text-white/50 hover:text-white'
                            }`}
                          >
                            {kind}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="projectDescription"
                      className="block font-display font-bold text-xs tracking-[0.14em] uppercase text-[#B9C2CC] mb-2"
                    >
                      Project Description *
                    </label>
                    <textarea
                      id="projectDescription"
                      rows={4}
                      required
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                      placeholder="Tell us about your garage size, driveway, loading dock, or current concrete condition..."
                      className="w-full bg-transparent border-0 border-b border-white/25 focus:border-[#35D5E8] focus:outline-none py-3 text-base text-white placeholder:text-white/35 transition-colors resize-y"
                    />
                    {fieldErrors.projectDescription && (
                      <p className="mt-1.5 text-xs text-[#FF873C]">
                        {fieldErrors.projectDescription}
                      </p>
                    )}
                  </div>

                  {/* Optional Project Photographs Upload */}
                  <div>
                    <span className="block font-display font-bold text-xs tracking-[0.14em] uppercase text-[#B9C2CC] mb-3">
                      Optional Project Photographs (Up to 4 · JPG, PNG, WEBP · Max 5MB)
                    </span>
                    <label className="inline-flex items-center gap-3 font-display font-bold uppercase tracking-[0.08em] text-sm text-[#35D5E8] hover:text-white cursor-pointer py-2">
                      <Upload className="w-4 h-4" aria-hidden="true" />
                      <span>Attach Surface Photos ({photos.length}/4)</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        onChange={handlePhotoChange}
                        className="sr-only"
                      />
                    </label>

                    {photoPreviews.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-6">
                        {photoPreviews.map((preview, idx) => (
                          <div key={preview.url} className="flex items-center gap-3">
                            <img
                              src={preview.url}
                              alt={`Selected project upload ${idx + 1}`}
                              className="w-16 h-16 object-cover bg-[#171A21]"
                            />
                            <div className="text-xs text-[#B9C2CC]">
                              <p className="text-white font-medium max-w-[140px] truncate">
                                {preview.name}
                              </p>
                              <p className="tabular-nums">{preview.sizeKb} KB</p>
                              <button
                                type="button"
                                onClick={() => removePhoto(idx)}
                                className="mt-1 inline-flex items-center gap-1 bg-transparent border-0 p-0 text-[#FF873C] hover:text-white cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {formError && (
                    <p role="alert" className="font-body text-sm font-semibold text-[#FF873C]">
                      {formError}
                    </p>
                  )}

                  <div className="pt-2">
                    <BorderlessCta
                      type="submit"
                      disabled={submitting}
                      label={submitting ? 'SUBMITTING ENQUIRY...' : 'REQUEST FREE ESTIMATE NOW'}
                      tone="yellow"
                      size="xl"
                    />
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
