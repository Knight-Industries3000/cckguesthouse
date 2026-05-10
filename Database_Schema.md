# Database Schema
| slug | VARCHAR UNIQUE |
| description | TEXT |
| room_type | VARCHAR |
| max_guests | INTEGER |
| price_per_night | DECIMAL |
| amenities | JSONB |
| featured_image | TEXT |
| gallery | JSONB |
| is_active | BOOLEAN |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

---

## BOOKINGS TABLE

| Field | Type |
|---|---|
| id | UUID |
| booking_reference | VARCHAR UNIQUE |
| guest_id | UUID |
| room_id | UUID |
| check_in | DATE |
| check_out | DATE |
| guests_count | INTEGER |
| total_price | DECIMAL |
| taxes | DECIMAL |
| status | ENUM |
| payment_status | ENUM |
| special_requests | TEXT |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

---

## PAYMENTS TABLE

| Field | Type |
|---|---|
| id | UUID |
| booking_id | UUID |
| stripe_payment_id | VARCHAR |
| amount | DECIMAL |
| currency | VARCHAR |
| payment_method | VARCHAR |
| payment_status | ENUM |
| created_at | TIMESTAMP |

---

## AVAILABILITY TABLE

| Field | Type |
|---|---|
| id | UUID |
| room_id | UUID |
| date | DATE |
| is_available | BOOLEAN |
| created_at | TIMESTAMP |

---

## REVIEWS TABLE

| Field | Type |
|---|---|
| id | UUID |
| guest_id | UUID |
| room_id | UUID |
| rating | INTEGER |
| review_text | TEXT |
| created_at | TIMESTAMP |