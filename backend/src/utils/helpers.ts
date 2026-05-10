import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';

/**
 * Generate a short random alphanumeric string of given length
 */
const randomId = (length = 4): string =>
  crypto.randomBytes(length).toString('hex').toUpperCase().slice(0, length);

/**
 * Generate a unique booking reference — e.g. CCK-20240510-A3F2
 */
export const generateBookingReference = (): string => {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const suffix = randomId(4);
  return `CCK-${date}-${suffix}`;
};

/**
 * Calculate number of nights between two dates
 */
export const calculateNights = (checkIn: Date, checkOut: Date): number => {
  const diff = checkOut.getTime() - checkIn.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

/**
 * Calculate tax amount (15% VAT for Namibia)
 */
export const calculateTax = (amount: number, rate = 0.15): number => {
  return parseFloat((amount * rate).toFixed(2));
};

/**
 * Build pagination parameters from query strings
 */
export const parsePagination = (query: Record<string, unknown>) => {
  const page = Math.max(1, parseInt(String(query.page || '1'), 10));
  const limit = Math.min(100, Math.max(1, parseInt(String(query.limit || '10'), 10)));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

/**
 * Slugify a string
 */
export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .trim();

export { uuidv4 };
