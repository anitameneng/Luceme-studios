import { PRICING_RATES } from '../data/pricingConfig';
import { InquiryFormData, UploadedVenuePhoto } from '../types/luceme';

export interface PhotoValidationResult {
  valid: boolean;
  error?: string;
}

export function validateVenuePhotoFile(file: File): PhotoValidationResult {
  const acceptedMime = PRICING_RATES.acceptedPhotoMimeTypes as readonly string[];
  const fileExt = file.name.split('.').pop()?.toLowerCase() ?? '';
  const validExt = ['jpg', 'jpeg', 'png', 'webp'].includes(fileExt);

  if (!acceptedMime.includes(file.type.toLowerCase()) && !validExt) {
    return {
      valid: false,
      error: 'Unsupported format. Please upload a JPG, JPEG, PNG, or WEBP image.',
    };
  }

  if (file.size > PRICING_RATES.maxPhotoSizeBytes) {
    return {
      valid: false,
      error: 'File exceeds the 5 MB maximum limit. Please choose a smaller photograph.',
    };
  }

  return { valid: true };
}

export function readFileAsVenuePhoto(file: File): Promise<UploadedVenuePhoto> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        reject(new Error('Could not read the selected image file.'));
        return;
      }
      resolve({
        name: file.name,
        sizeBytes: file.size,
        mimeType: file.type || 'image/jpeg',
        dataUrl: reader.result,
      });
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export type InquiryFieldErrors = Partial<Record<keyof InquiryFormData, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiryForm(data: InquiryFormData): InquiryFieldErrors {
  const errors: InquiryFieldErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!data.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g., name@domain.com).';
  }

  const digitsOnly = data.phone.replace(/\D/g, '');
  if (!data.phone.trim()) {
    errors.phone = 'Please enter a telephone number.';
  } else if (digitsOnly.length < 7) {
    errors.phone = 'Please enter a valid telephone number (at least 7 digits).';
  }

  if (!data.eventType) {
    errors.eventType = 'Please select an event type.';
  }

  if (!data.eventDate.trim()) {
    errors.eventDate = 'Please select an event date.';
  }

  if (!data.venueLocation.trim()) {
    errors.venueLocation = 'Please enter the venue city or location.';
  }

  if (!data.projectDescription.trim() || data.projectDescription.trim().length < 15) {
    errors.projectDescription =
      'Please describe your lighting goals or event vision (at least 15 characters).';
  }

  if (data.guestCount.trim()) {
    const guests = Number(data.guestCount.trim());
    if (!Number.isFinite(guests) || guests < 1) {
      errors.guestCount = 'Guest count must be a positive number.';
    }
  }

  if (!data.privacyConsent) {
    errors.privacyConsent =
      'Please acknowledge the prototype privacy notice before submitting.';
  }

  return errors;
}
