# Booking Engine Logic

## Booking Flow

1. User selects dates
2. System checks room availability
3. System calculates pricing
4. User enters guest details
5. Payment intent is created
6. Booking is temporarily reserved
7. Payment confirmed
8. Booking finalized
9. Confirmation email sent

---

## Availability Rules

- Prevent overlapping bookings
- Block unavailable dates
- Enforce max guest limits
- Support seasonal pricing

---

## Pricing Logic

Base Price
+ Seasonal Multiplier
+ Taxes
+ Extra Services
= Final Total

---

## Booking Statuses

- pending
- confirmed
- checked_in
- checked_out
- cancelled
- refunded