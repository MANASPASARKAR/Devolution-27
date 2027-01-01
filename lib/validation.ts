/**
 * Shared client-side input validation helpers.
 * Safe to reuse across registration forms and other frontend-only flows.
 */

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_ALLOWED_PATTERN = /^[+\d\s()-]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim().toLowerCase());
}

export function normalizePhoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  const digitCount = normalizePhoneDigits(trimmed).length;
  return (
    PHONE_ALLOWED_PATTERN.test(trimmed) && digitCount >= 10 && digitCount <= 15
  );
}

/**
 * Validates optional or required GitHub profile or repository URLs.
 * Accepts https://github.com/<user> or https://github.com/<user>/<repo> (plus www.).
 */
export function isValidGitHubUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return false;
    }
    const hostname = parsed.hostname.toLowerCase();
    if (hostname !== "github.com" && hostname !== "www.github.com") {
      return false;
    }
    const segments = parsed.pathname.split("/").filter(Boolean);
    if (segments.length === 0 || segments.length > 2) {
      return false;
    }
    return segments.every((seg) => /^[A-Za-z0-9._-]+$/.test(seg));
  } catch {
    return false;
  }
}
