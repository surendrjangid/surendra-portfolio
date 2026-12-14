import type { ContactFormData, ValidationResult } from '../types/portfolio.ts';

export function validateContactForm(data: ContactFormData): ValidationResult {
  const errors: Partial<Record<keyof ContactFormData, string>> = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!data.serviceInterest || data.serviceInterest.trim() === '') {
    errors.serviceInterest = 'Please select a service interest.';
  }

  if (!data.projectDescription || data.projectDescription.trim().length < 15) {
    errors.projectDescription = 'Please briefly describe your project goals (at least 15 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
