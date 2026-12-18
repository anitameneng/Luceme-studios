import heroLuxuryLightingImg from '../assets/images/hero_luxury_lighting_1797578467796.jpg';
import galleryWeddingCanopyImg from '../assets/images/gallery_wedding_canopy_1797578467838.jpg';
import galleryBirthdayLoungeImg from '../assets/images/gallery_birthday_lounge_1797578469132.jpg';
import galleryCorporateGalaImg from '../assets/images/gallery_corporate_gala_1797578469951.jpg';
import galleryOutdoorGardenImg from '../assets/images/gallery_outdoor_garden_1797578470458.jpg';
import galleryChandelierBallroomImg from '../assets/images/gallery_chandelier_ballroom_1797578468444.jpg';

import {
  ComplexityLevel,
  EventType,
  LightingStyleId,
  VenueEnvironment,
} from '../types/luceme';

export const HERO_IMAGE = {
  src: heroLuxuryLightingImg,
  alt: 'Luxury stone architectural event hall illuminated by warm crystal chandeliers, fairy light canopies, and candlelit banquet tables',
};

export type GalleryCategory =
  | 'Wedding Lighting'
  | 'Birthday Celebrations'
  | 'Corporate Events'
  | 'Outdoor Events';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  styleTag: string;
  description: string;
  imageSrc: string | null;
  imageAlt: string;
  isPlaceholderSchematic?: boolean;
  inspirationPreset: {
    eventType: EventType;
    venueEnvironment: VenueEnvironment;
    lightingStyles: LightingStyleId[];
    complexity: ComplexityLevel;
    recommendedSizeTier: 'small' | 'medium' | 'large' | 'extra_large';
  };
}

export const GALLERY_CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Wedding Lighting',
  'Birthday Celebrations',
  'Corporate Events',
  'Outdoor Events',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'wedding-canopy-timber',
    title: 'Golden Canopy & Timber Reception',
    category: 'Wedding Lighting',
    styleTag: 'Romantic ceiling lighting · Warm fairy lights',
    description:
      'Overhead micro-LED strands layered with suspended brass lanterns and warm column uplighting for intimate evening dining.',
    imageSrc: galleryWeddingCanopyImg,
    imageAlt:
      'Wedding banquet hall with timber beams, suspended glass lanterns, warm fairy light canopy, and candlelit tables',
    inspirationPreset: {
      eventType: 'Wedding',
      venueEnvironment: 'Indoor',
      lightingStyles: ['fairy_string', 'chandeliers', 'led_uplighting'],
      complexity: 'Standard',
      recommendedSizeTier: 'large',
    },
  },
  {
    id: 'wedding-chandelier-ballroom',
    title: 'Grand Ballroom Chandelier Cluster',
    category: 'Wedding Lighting',
    styleTag: 'Chandelier arrangements · Ceiling light curtains',
    description:
      'Tiered antique brass chandeliers framed by cascading ceiling light curtains and warm amber perimeter grazing.',
    imageSrc: galleryChandelierBallroomImg,
    imageAlt:
      'Grand ballroom interior featuring clustered brass chandeliers and vertical warm light curtains above a dark marble floor',
    inspirationPreset: {
      eventType: 'Wedding',
      venueEnvironment: 'Indoor',
      lightingStyles: ['chandeliers', 'ceiling_lighting', 'led_uplighting'],
      complexity: 'Premium',
      recommendedSizeTier: 'extra_large',
    },
  },
  {
    id: 'birthday-amber-lounge',
    title: 'Sculpted Entrance & Amber Lounge',
    category: 'Birthday Celebrations',
    styleTag: 'LED uplighting · Decorative entrance lighting',
    description:
      'Architectural archway wash paired with warm amber and rose-toned lounge uplighting for milestone evening celebrations.',
    imageSrc: galleryBirthdayLoungeImg,
    imageAlt:
      'Upscale milestone birthday lounge with an illuminated brass and amber archway and soft pin-spot table lighting',
    inspirationPreset: {
      eventType: 'Birthday',
      venueEnvironment: 'Indoor',
      lightingStyles: ['led_uplighting', 'customized_lighting'],
      complexity: 'Standard',
      recommendedSizeTier: 'medium',
    },
  },
  {
    id: 'corporate-keynote-gala',
    title: 'Executive Keynote & Stage Wash',
    category: 'Corporate Events',
    styleTag: 'Stage illumination · Brand event lighting',
    description:
      'Precision warm-white stage lighting and clean architectural wall grazing tailored for awards dinners and brand summits.',
    imageSrc: galleryCorporateGalaImg,
    imageAlt:
      'Corporate gala venue with focused stage illumination, warm vertical LED wall backdrop, and ambient table lighting',
    inspirationPreset: {
      eventType: 'Corporate',
      venueEnvironment: 'Indoor',
      lightingStyles: ['stage_lighting', 'led_uplighting', 'ceiling_lighting'],
      complexity: 'Premium',
      recommendedSizeTier: 'extra_large',
    },
  },
  {
    id: 'outdoor-courtyard-bistro',
    title: 'Limestone Courtyard & Olive Grove',
    category: 'Outdoor Events',
    styleTag: 'Garden string lights · Outdoor architectural wash',
    description:
      'Crisscrossing Edison bistro strands overhead combined with subtle tree and stone-arch uplighting at twilight.',
    imageSrc: galleryOutdoorGardenImg,
    imageAlt:
      'Evening outdoor courtyard dining space lit by crisscrossing warm Edison string lights and stone facade uplighting',
    inspirationPreset: {
      eventType: 'Outdoor Event',
      venueEnvironment: 'Outdoor',
      lightingStyles: ['outdoor_string', 'led_uplighting'],
      complexity: 'Standard',
      recommendedSizeTier: 'large',
    },
  },
  {
    id: 'outdoor-pavilion-study',
    title: 'Private Pavilion Architectural Study',
    category: 'Outdoor Events',
    styleTag: 'Illuminated event spaces · Custom perimeter wash',
    description:
      'Replaceable architectural lighting concept combining perimeter facade uplighting, canopy festoons, and pathway pin-spotting.',
    imageSrc: null,
    imageAlt:
      'Architectural lighting layout schematic showing overhead string canopy and perimeter uplighting zones',
    isPlaceholderSchematic: true,
    inspirationPreset: {
      eventType: 'Private Party',
      venueEnvironment: 'Outdoor',
      lightingStyles: ['outdoor_string', 'fairy_string', 'customized_lighting'],
      complexity: 'Premium',
      recommendedSizeTier: 'medium',
    },
  },
];

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  description: string;
  presetEventType: EventType;
  presetLighting: LightingStyleId[];
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'wedding-lighting',
    number: '01',
    title: 'Wedding Lighting Decoration',
    description:
      'Romantic ceiling canopies, warm fairy lights, and statement chandelier compositions calibrated for ceremony and reception transitions.',
    presetEventType: 'Wedding',
    presetLighting: ['fairy_string', 'chandeliers'],
  },
  {
    id: 'birthday-lighting',
    number: '02',
    title: 'Birthday Lighting Decoration',
    description:
      'Vibrant LED accents, illuminated entrance moments, and tailored lounge ambiance for milestone celebrations.',
    presetEventType: 'Birthday',
    presetLighting: ['led_uplighting', 'ceiling_lighting'],
  },
  {
    id: 'corporate-lighting',
    number: '03',
    title: 'Corporate Event Lighting',
    description:
      'Clean stage illumination, brand-aligned architectural washes, and glare-free keynote lighting for galas and conferences.',
    presetEventType: 'Corporate',
    presetLighting: ['stage_lighting', 'led_uplighting'],
  },
  {
    id: 'private-party',
    number: '04',
    title: 'Private Party Decoration',
    description:
      'Intimate layered lighting for dinner parties, anniversaries, and residential celebrations with subtle focal warmth.',
    presetEventType: 'Private Party',
    presetLighting: ['led_uplighting', 'fairy_string'],
  },
  {
    id: 'outdoor-lighting',
    number: '05',
    title: 'Outdoor Lighting Decoration',
    description:
      'Weather-rated garden string canopies, tree uplighting, and architectural courtyard illumination built for open-air venues.',
    presetEventType: 'Outdoor Event',
    presetLighting: ['outdoor_string', 'led_uplighting'],
  },
  {
    id: 'customized-lighting',
    number: '06',
    title: 'Customized Lighting Experiences',
    description:
      'Bespoke fixture designs, custom rigging layouts, and venue-specific lighting concepts crafted after consultation.',
    presetEventType: 'Other',
    presetLighting: ['customized_lighting'],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Explore',
    description: 'Discover curated lighting styles and inspiration tailored to your venue character.',
  },
  {
    step: '02',
    title: 'Customize',
    description: 'Select your event type, venue dimensions, lighting layers, and service logistics.',
  },
  {
    step: '03',
    title: 'Estimate',
    description: 'Review an itemized preliminary price range calculated transparently in real time.',
  },
  {
    step: '04',
    title: 'Connect',
    description: 'Transfer your project brief directly to our team for venue verification and formal quoting.',
  },
] as const;
