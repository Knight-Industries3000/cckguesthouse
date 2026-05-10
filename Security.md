# Security Requirements

## Required Security

- HTTPS
- Helmet.js
- Rate limiting
- CSRF protection
- SQL injection prevention
- XSS prevention
- Secure cookies

## Environment Variables

Required:

DATABASE_URL=
JWT_SECRET=
JWT_REFRESH_SECRET=
STRIPE_SECRET_KEY=
CLOUDINARY_API_KEY=
SENDGRID_API_KEY=
REDIS_URL=

## Logging

Use Winston or Pino.

## Monitoring

Use Sentry for error tracking.