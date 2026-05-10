# Authentication System

## JWT Strategy

Access Token:
- Expires in 15 minutes

Refresh Token:
- Expires in 7 days

## Password Hashing

Use bcrypt:
- Salt rounds: 12

## Role-Based Access Control

Roles:
- guest
- admin
- super_admin

## Middleware

### authMiddleware
Validates JWT token.

### adminMiddleware
Restricts admin-only routes.

### rateLimiter
Prevents abuse.