export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
  propertyInterest?: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: ContactValidationErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(
  input: Partial<ContactPayload>
): ContactValidationResult {
  const errors: ContactValidationErrors = {};

  const name = (input.name ?? '').trim();
  const email = (input.email ?? '').trim();
  const phone = (input.phone ?? '').trim();
  const message = (input.message ?? '').trim();

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid telephone number (7–15 digits).';
  }

  if (message.length < 10) {
    errors.message =
      'Please share a brief note about your timeline or property criteria (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
