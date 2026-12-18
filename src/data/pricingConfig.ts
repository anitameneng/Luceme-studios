import {
  ComplexityLevel,
  DeliveryZoneId,
  EventType,
  LightingStyleId,
  VenueSizeTier,
} from '../types/luceme';

/**
 * CENTRALIZED BUSINESS & ILLUSTRATIVE PRICING CONFIGURATION
 * ---------------------------------------------------------
 * IMPORTANT:
 * 1. All pricing values below are HYPOTHETICAL ACADEMIC DEMONSTRATION RATES
 *    created for the LUCEME STUDIOS MBA Business Analytics capstone prototype.
 * 2. Update the rates, business contact details, or optional backend endpoint
 *    here without modifying calculation logic.
 */

export const BUSINESS_CONFIG = {
  businessName: 'LUCEME STUDIOS',
  slogan: 'Illuminate Your Moments. Transform Your Spaces.',
  contactEmail: 'info@lucemestudios.com',
  telephone: '(951) 634-0772',
  telephoneRaw: '9516340772',
  serviceArea: 'Southern California',
  socialMediaUrl: 'https://instagram.com/lucemestudios',
  socialMediaLabel: 'Instagram.com/lucemestudios',
  // Optional backend / form webhook endpoint. Leave empty string for Prototype Demo Mode.
  inquiryApiEndpoint: '',
} as const;

export const EVENT_TYPES: EventType[] = [
  'Wedding',
  'Birthday',
  'Corporate',
  'Private Party',
  'Outdoor Event',
  'Other',
];

export interface VenueSizePreset {
  id: Exclude<VenueSizeTier, 'custom'>;
  label: string;
  rangeLabel: string;
  representativeSqFt: number;
  guidance: string;
}

export const VENUE_SIZE_PRESETS: VenueSizePreset[] = [
  {
    id: 'small',
    label: 'Small',
    rangeLabel: 'Up to 300 sq. ft.',
    representativeSqFt: 250,
    guidance: 'Intimate lounge, suite, or private dining corner (illustrative baseline: 250 sq. ft.).',
  },
  {
    id: 'medium',
    label: 'Medium',
    rangeLabel: '301–700 sq. ft.',
    representativeSqFt: 500,
    guidance: 'Boutique hall, terrace, or studio reception space (illustrative baseline: 500 sq. ft.).',
  },
  {
    id: 'large',
    label: 'Large',
    rangeLabel: '701–1,500 sq. ft.',
    representativeSqFt: 1100,
    guidance: 'Full banquet room, pavilion, or courtyard venue (illustrative baseline: 1,100 sq. ft.).',
  },
  {
    id: 'extra_large',
    label: 'Extra Large',
    rangeLabel: 'More than 1,500 sq. ft.',
    representativeSqFt: 2000,
    guidance: 'Grand ballroom, estate lawn, or corporate convention floor (illustrative baseline: 2,000 sq. ft.).',
  },
];

export interface LightingOptionConfig {
  id: LightingStyleId;
  label: string;
  shortDescription: string;
  illustrativePrice: number | null; // null = manual review
  unitLabel: string;
  requiresManualReview: boolean;
}

export const LIGHTING_OPTIONS: LightingOptionConfig[] = [
  {
    id: 'led_uplighting',
    label: 'LED Uplighting',
    shortDescription: 'Architectural perimeter wall washing in warm amber or custom event tones.',
    illustrativePrice: 180,
    unitLabel: 'per package',
    requiresManualReview: false,
  },
  {
    id: 'fairy_string',
    label: 'Fairy / String Lighting',
    shortDescription: 'Delicate warm-white micro-LED canopies and draped ceiling strands.',
    illustrativePrice: 220,
    unitLabel: 'per package',
    requiresManualReview: false,
  },
  {
    id: 'chandeliers',
    label: 'Chandeliers',
    shortDescription: 'Suspended focal chandeliers tailored to dining tables or center spans.',
    illustrativePrice: 150,
    unitLabel: 'per unit / package',
    requiresManualReview: false,
  },
  {
    id: 'ceiling_lighting',
    label: 'Ceiling Lighting',
    shortDescription: 'Overhead structural rigging, light curtains, and diffused canopy washes.',
    illustrativePrice: 200,
    unitLabel: 'per package',
    requiresManualReview: false,
  },
  {
    id: 'outdoor_string',
    label: 'Outdoor String Lighting',
    shortDescription: 'Weather-rated Edison bistro strands for gardens, patios, and courtyards.',
    illustrativePrice: 180,
    unitLabel: 'per package',
    requiresManualReview: false,
  },
  {
    id: 'stage_lighting',
    label: 'Stage Lighting',
    shortDescription: 'Focused front wash, keynote spotlighting, and elevated backdrop accents.',
    illustrativePrice: 250,
    unitLabel: 'per package',
    requiresManualReview: false,
  },
  {
    id: 'customized_lighting',
    label: 'Customized Lighting',
    shortDescription: 'Bespoke architectural projection, monogramming, or custom sculptural fixtures.',
    illustrativePrice: null,
    unitLabel: 'requires manual review',
    requiresManualReview: true,
  },
];

export interface ComplexityOptionConfig {
  id: ComplexityLevel;
  label: string;
  basePackagePrice: number;
  installationPrice: number;
  summary: string;
  highlights: string[];
}

export const COMPLEXITY_OPTIONS: ComplexityOptionConfig[] = [
  {
    id: 'Basic',
    label: 'Basic',
    basePackagePrice: 350,
    installationPrice: 150,
    summary: 'Refined foundational atmosphere for smaller gatherings and single-zone venues.',
    highlights: ['Single focal area lighting', 'Warm ambient perimeter accents', 'Standard dimming profile'],
  },
  {
    id: 'Standard',
    label: 'Standard',
    basePackagePrice: 650,
    installationPrice: 250,
    summary: 'Balanced multi-zone design pairing overhead ambiance with architectural highlights.',
    highlights: ['Multi-zone ambient layering', 'Balanced focal & table accents', 'Coordinated transition scenes'],
  },
  {
    id: 'Premium',
    label: 'Premium',
    basePackagePrice: 1000,
    installationPrice: 400,
    summary: 'Comprehensive venue transformation with layered textures and statement installations.',
    highlights: ['Full-venue architectural coverage', 'Statement ceiling or chandelier focus', 'Dedicated scene programming'],
  },
];

export interface DeliveryZoneOption {
  id: DeliveryZoneId;
  label: string;
  description: string;
  illustrativePrice: number | null;
  requiresManualReview: boolean;
}

export const DELIVERY_ZONES: DeliveryZoneOption[] = [
  {
    id: 'local',
    label: 'Local Zone',
    description: 'Standard local metro transport and scheduled venue load-in.',
    illustrativePrice: 40,
    requiresManualReview: false,
  },
  {
    id: 'extended',
    label: 'Extended Zone',
    description: 'Regional travel beyond core service radius.',
    illustrativePrice: 80,
    requiresManualReview: false,
  },
  {
    id: 'custom',
    label: 'Custom Distance',
    description: 'Destination venues or multi-day logistics requiring custom quote.',
    illustrativePrice: null,
    requiresManualReview: true,
  },
];

export const PRICING_RATES = {
  currency: 'USD',
  ratesLabel: 'Illustrative Sample Rates (Academic Prototype)',
  areaRatePerSqFt: 0.8,
  dismantlingPrice: 100,
  contingencyRate: 0.1,
  rangeVariancePercent: 0.1,
  maxPhotoSizeBytes: 5 * 1024 * 1024, // 5 MB
  acceptedPhotoMimeTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'] as const,
  estimateDisclaimer:
    'This is a preliminary estimate based on the information provided and illustrative pricing assumptions. It is not a binding quotation. Final pricing depends on venue inspection, measurements, availability, installation requirements, logistics, and business approval.',
} as const;
