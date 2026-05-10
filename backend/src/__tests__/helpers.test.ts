import {
  generateBookingReference,
  calculateNights,
  calculateTax,
  parsePagination,
  slugify,
} from '../../utils/helpers';

describe('Helpers', () => {
  describe('generateBookingReference', () => {
    it('should generate a reference starting with CCK-', () => {
      const ref = generateBookingReference();
      expect(ref).toMatch(/^CCK-\d{8}-[A-Z0-9]{4}$/);
    });

    it('should generate unique references', () => {
      const refs = new Set(Array.from({ length: 100 }, () => generateBookingReference()));
      expect(refs.size).toBe(100);
    });
  });

  describe('calculateNights', () => {
    it('should calculate 1 night correctly', () => {
      const checkIn = new Date('2025-01-01');
      const checkOut = new Date('2025-01-02');
      expect(calculateNights(checkIn, checkOut)).toBe(1);
    });

    it('should calculate 7 nights correctly', () => {
      const checkIn = new Date('2025-06-01');
      const checkOut = new Date('2025-06-08');
      expect(calculateNights(checkIn, checkOut)).toBe(7);
    });
  });

  describe('calculateTax', () => {
    it('should calculate 15% tax correctly', () => {
      expect(calculateTax(1000)).toBe(150);
    });

    it('should round to 2 decimal places', () => {
      expect(calculateTax(333.33)).toBe(50);
    });
  });

  describe('parsePagination', () => {
    it('should return defaults for empty query', () => {
      const result = parsePagination({});
      expect(result).toEqual({ page: 1, limit: 10, skip: 0 });
    });

    it('should parse valid page and limit', () => {
      const result = parsePagination({ page: '3', limit: '20' });
      expect(result).toEqual({ page: 3, limit: 20, skip: 40 });
    });

    it('should cap limit at 100', () => {
      const result = parsePagination({ limit: '999' });
      expect(result.limit).toBe(100);
    });
  });

  describe('slugify', () => {
    it('should convert spaces to hyphens', () => {
      expect(slugify('The Garden Suite')).toBe('the-garden-suite');
    });

    it('should remove special characters', () => {
      expect(slugify('Room #1!')).toBe('room-1');
    });
  });
});
