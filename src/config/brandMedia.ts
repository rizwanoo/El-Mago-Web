import elMagoLogoImg from '../assets/images/el-mago-original-logo.png';

export type AppRoute = '/' | '/flake-flooring' | '/pressure-washing' | '/our-work';

export const BRAND_PROFILE = {
  name: 'El Mago',
  handle: '@el_mago_lv',
  instagramUrl: 'https://www.instagram.com/el_mago_lv/',
  ownerPostUrl: 'https://www.instagram.com/p/Df3kXHdsN8q/',
  location: 'Las Vegas, Nevada',
  category: 'Entrepreneur',
  instagramBio: [
    'Commercial & Residential Pressure Washing',
    'Garage Flake Floors',
    'Loading Docks • Driveways • Garages',
    'FREE Estimates – DM Us',
  ],
  instagramStats: {
    posts: '70',
    followers: '1,324',
    following: '1,576',
  },
  confirmedServices: [
    'Garage Flake Flooring',
    'Commercial Pressure Washing',
    'Residential Pressure Washing',
    'Loading Dock Cleaning',
    'Driveway Pressure Washing',
    'Garage Cleaning',
  ] as const,
};

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  category: string;
  originType: 'verified_original' | 'supporting_concept';
  originLabel: string;
  caption: string;
  sourceUrl?: string;
}

export const BRAND_LOGO = {
  src: elMagoLogoImg,
  publicSrc: '/assets/images/el-mago/logo/el-mago-original-logo.png',
  ogShareSrc: '/assets/images/el-mago/logo/el-mago-og-share.png',
  alt: 'El Mago — Flake Flooring & Pressure Washing',
};

export const MEDIA_ASSETS: Record<string, MediaAsset> = {
  ownerShowcase: {
    id: 'owner-showcase',
    src: '/assets/images/el-mago/owner-photography/el-mago-owner-showcase.jpg',
    alt: 'Full uncropped El Mago showcase photograph from Instagram post Df3kXHdsN8q at a Las Vegas residential garage flake floor installation',
    category: 'Owner Photography · Garage Flake Flooring',
    originType: 'verified_original',
    originLabel: 'Verified Original @el_mago_lv Post',
    caption:
      'Captured directly from @el_mago_lv on Instagram — Las Vegas residential garage flake floor installation looking out onto a stone-framed desert driveway.',
    sourceUrl: 'https://www.instagram.com/p/Df3kXHdsN8q/',
  },
  heroGarageShowcase: {
    id: 'hero-garage-showcase',
    src: '/src/assets/images/hero_garage_flake_showcase_1797152933893.jpg',
    alt: 'Luxury sunlit two-car Las Vegas garage featuring a gleaming charcoal and silver decorative flake epoxy floor',
    category: 'Garage Flake Flooring',
    originType: 'supporting_concept',
    originLabel: 'Editorial Finish Concept',
    caption:
      'Sunlit two-car Las Vegas garage environment showcasing full-broadcast charcoal and titanium silver flake floor aesthetics.',
  },
  flakeCloseTexture: {
    id: 'flake-close-texture',
    src: '/src/assets/images/flake_floor_luxury_close_1797152932394.jpg',
    alt: 'Low-angle architectural view of seamless decorative vinyl flake garage flooring next to a dark metallic sports coupe wheel',
    category: 'Decorative Flake Texture',
    originType: 'supporting_concept',
    originLabel: 'Editorial Finish Concept',
    caption:
      'Architectural low-angle finish study highlighting uniform decorative flake density and crisp daylight reflection.',
  },
  drivewayWashingActive: {
    id: 'driveway-washing-active',
    src: '/src/assets/images/driveway_pressure_washing_1797152934075.jpg',
    alt: 'Residential Las Vegas concrete driveway being surface-cleaned with a stainless steel rotary pressure washer showing clean versus weathered concrete',
    category: 'Residential Pressure Washing · Driveways',
    originType: 'supporting_concept',
    originLabel: 'Editorial Service Concept',
    caption:
      'Daytime residential driveway cleaning contrast in Las Vegas desert sun — lifting tire tracks and surface grime back to clean concrete.',
  },
  commercialLoadingDock: {
    id: 'commercial-loading-dock',
    src: '/src/assets/images/commercial_loading_dock_1797152932464.jpg',
    alt: 'Freshly pressure-washed commercial warehouse loading dock apron and bay doors with Las Vegas valley mountains in background',
    category: 'Commercial Pressure Washing · Loading Docks',
    originType: 'supporting_concept',
    originLabel: 'Editorial Service Concept',
    caption:
      'Commercial loading dock apron maintenance in Las Vegas — restoring high-traffic concrete bays and safety lanes.',
  },
  garageTransformationAfter: {
    id: 'garage-transformation-after',
    src: '/src/assets/images/before_after_garage_floor_1797152933813.jpg',
    alt: 'Clean empty two-car residential garage with newly coated dark grey and black flake epoxy floor',
    category: 'Garage Transformations',
    originType: 'supporting_concept',
    originLabel: 'Editorial Finish Concept',
    caption:
      'Clean two-car residential garage slab upgraded with a high-contrast slate and obsidian decorative flake finish.',
  },
  drivewayBeforeWeathered: {
    id: 'driveway-before-weathered',
    src: '/src/assets/images/before_after_driveway_clean_1797152934217.jpg',
    alt: 'Weathered Las Vegas residential concrete driveway marked with oil stains and dark tire tracks prior to pressure washing',
    category: 'Driveway Restoration',
    originType: 'supporting_concept',
    originLabel: 'Editorial Surface Study',
    caption:
      'Typical Las Vegas residential driveway accumulation — baked desert dust, tire marks, and dark oil staining prior to rotary cleaning.',
  },
};
