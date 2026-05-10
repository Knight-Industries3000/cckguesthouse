# REST API Structure

## AUTH ROUTES

POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh
GET /api/auth/me

---

## ROOM ROUTES

GET /api/rooms
GET /api/rooms/:id
POST /api/rooms
PUT /api/rooms/:id
DELETE /api/rooms/:id

---

## BOOKING ROUTES

POST /api/bookings
GET /api/bookings
GET /api/bookings/:id
PUT /api/bookings/:id
DELETE /api/bookings/:id
POST /api/bookings/check-availability
POST /api/bookings/manage

---

## PAYMENT ROUTES

POST /api/payments/create-intent
POST /api/payments/webhook
GET /api/payments/:id

---

## ADMIN ROUTES

GET /api/admin/stats
GET /api/admin/revenue
GET /api/admin/checkins
GET /api/admin/calendar

---

## GUEST ROUTES

GET /api/guests
GET /api/guests/:id
PUT /api/guests/:id