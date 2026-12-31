/**
 * Shared client-side input validation helpers.
 * Safe to reuse across registration forms and other frontend-only flows.
 */

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_ALLOWED_PATTERN = /^[+\d\s()-]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim().toLowerCase());
}

export function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  const digitCount = trimmed.replace(/\D/g, "").length;
  return (
    PHONE_ALLOWED_PATTERN.test(trimmed) && digitCount >= 10 && digitCount <= 15
  );
}
