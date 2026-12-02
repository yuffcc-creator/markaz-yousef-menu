import crypto from 'crypto';

/**
 * Normalizes a Saudi mobile number to canonical `05XXXXXXXX` format.
 * Returns null if the input is not a valid Saudi mobile number.
 */
export function normalizeSaudiPhone(input: unknown): string | null {
  if (typeof input !== 'string' && typeof input !== 'number') return null;
  const ascii = String(input)
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\s\-().+]/g, '');

  let digits = ascii;
  if (digits.startsWith('00966')) digits = digits.slice(5);
  else if (digits.startsWith('966')) digits = digits.slice(3);

  if (/^5\d{8}$/.test(digits)) {
    digits = '0' + digits;
  }
  if (!/^05\d{8}$/.test(digits)) {
    return null;
  }
  return digits;
}

/**
 * Rejects raw HTML angle brackets to prevent stored HTML/XSS injection.
 */
export function containsHtmlTags(input: unknown): boolean {
  if (input == null) return false;
  return /[<>]/.test(String(input));
}

/**
 * Generates a non-sequential, high-entropy code (e.g. MY-7K4P9X or QT-7K4P9X).
 */
export function generateRandomCode(prefix = 'MY'): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(6);
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `${prefix}-${suffix}`;
}

export function generateRandomOrderCode(): string {
  return generateRandomCode('MY');
}

export function generateRandomQuoteCode(): string {
  return generateRandomCode('QT');
}

export function isValidUuid(v: unknown): boolean {
  return typeof v === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
}

export function isValidOrderR2Key(v: unknown): boolean {
  if (v == null || v === '') return true;
  return typeof v === 'string' && /^orders\/\d{4}-\d{2}\/[0-9a-f-]{36}\.(pdf|png|jpe?g|webp)$/i.test(v);
}

/**
 * Verifies real file magic bytes for receipts (PNG, JPEG, WEBP, PDF).
 */
export function verifyReceiptMagicBytes(bytes: Uint8Array, ext: string): boolean {
  if (!bytes || bytes.length < 12) return false;
  if (ext === 'png') {
    return (
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47 &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a
    );
  }
  if (ext === 'jpg') {
    return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (ext === 'webp') {
    return (
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50
    );
  }
  if (ext === 'pdf') {
    return bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
  }
  return false;
}
