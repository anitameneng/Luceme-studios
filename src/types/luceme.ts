export type PageRoute = 'home' | 'contact';

export type EventType =
  | 'Wedding'
  | 'Birthday'
  | 'Corporate'
  | 'Private Party'
  | 'Outdoor Event'
  | 'Other';

export type VenueEnvironment = 'Indoor' | 'Outdoor';

export type MeasurementConfidence = 'Exact' | 'Approximate' | 'Not Sure';

export type VenueSizeTier = 'small' | 'medium' | 'large' | 'extra_large' | 'custom';

export type LightingStyleId =
  | 'led_uplighting'
  | 'fairy_string'
  | 'chandeliers'
  | 'ceiling_lighting'
  | 'outdoor_string'
  | 'stage_lighting'
  | 'customized_lighting';

export type ComplexityLevel = 'Basic' | 'Standard' | 'Premium';

export type DeliveryZoneId = 'local' | 'extended' | 'custom';

export type PreferredContactMethod = 'Email' | 'Phone' | 'Text / SMS';

export type InquiryStatus = 'New' | 'Contacted' | 'Quoted' | 'Won' | 'Lost';

export interface UploadedVenuePhoto {
  name: string;
  sizeBytes: number;
  mimeType: string;
  dataUrl: string;
}

export interface EstimatorInput {
  // Step 1: Event Information
  eventType: EventType;
  eventDate: string;
  venueName: string;
  venueCity: string;
  guestCount: string;

  // Step 2: Venue Dimensions
  sizeMode: 'category' | 'custom';
  sizeTier: Exclude<VenueSizeTier, 'custom'>;
  customAreaSqFt: string;
  ceilingHeightFt: string;
  venueEnvironment: VenueEnvironment;
  measurementConfidence: MeasurementConfidence;

  // Step 3: Lighting Style (unique selections)
  selectedLighting: LightingStyleId[];
  chandelierUnits: number;

  // Step 4: Decoration Complexity
  complexity: ComplexityLevel;

  // Step 5: Additional Services
  includeInstallation: boolean;
  includeDismantling: boolean;
  includeDelivery: boolean;
  deliveryZone: DeliveryZoneId;
  includeCustomizedDecoration: boolean;

  // Step 6: Optional Venue Photo
  venuePhoto: UploadedVenuePhoto | null;
}

export interface EstimateLineItem {
  id: string;
  label: string;
  detail: string;
  amount: number | null; // null indicates manual review required
  manualReview?: boolean;
}

export interface EstimateResult {
  referenceNumber: string;
  isValidArea: boolean;
  areaError: string | null;
  effectiveAreaSqFt: number;
  areaSourceLabel: string;
  lineItems: EstimateLineItem[];
  subtotal: number;
  contingency: number;
  indicativeMidpoint: number;
  estimatedLow: number;
  estimatedHigh: number;
  requiresManualReview: boolean;
  manualReviewReasons: string[];
  disclaimer: string;
}

export interface ConfiguredEstimatePayload {
  input: EstimatorInput;
  estimate: EstimateResult;
  configuredAtIso: string;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  preferredContactMethod: PreferredContactMethod;
  eventType: EventType;
  eventDate: string;
  venueLocation: string;
  venueName: string;
  guestCount: string;
  projectDescription: string;
  additionalComments: string;
  privacyConsent: boolean;
  venuePhoto: UploadedVenuePhoto | null;
}

export interface InquiryRecord {
  inquiryId: string;
  estimateReferenceNumber: string | null;
  submissionDate: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  preferredContactMethod: PreferredContactMethod;
  eventType: EventType;
  eventDate: string;
  venueLocation: string;
  venueName: string;
  guestCount: string;
  venueAreaSqFt: number | null;
  venueEnvironment: VenueEnvironment | null;
  lightingOptions: LightingStyleId[];
  complexityLevel: ComplexityLevel | null;
  installationSelected: boolean;
  dismantlingSelected: boolean;
  deliveryZone: DeliveryZoneId | 'None';
  customizedDecorationSelected: boolean;
  estimatedLow: number | null;
  estimatedHigh: number | null;
  estimateMidpoint: number | null;
  finalQuote: number | null; // Initially empty for future CRM update
  firstResponseDate: string | null; // Future business record
  inquiryStatus: InquiryStatus;
  isCompleteRecord: boolean;
  requiresManualReview: boolean;
  projectDescription: string;
  additionalComments: string;
  hasVenuePhotoAttached: boolean;
  transmissionMode: 'demo-local' | 'live-endpoint';
}

export interface SessionAnalyticsCounters {
  estimatorStarts: number;
  completedEstimates: number;
  submittedInquiries: number;
  lastUpdatedIso: string;
}

export interface CapstoneMetricSnapshot {
  id: string;
  name: string;
  formula: string;
  status: 'live-session' | 'requires-business-records';
  formattedValue: string;
  explanation: string;
}
