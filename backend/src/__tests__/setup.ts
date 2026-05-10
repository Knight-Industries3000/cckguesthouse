// Load test environment variables before anything else
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = 'postgresql://postgres:password@localhost:5432/cck_guesthouse_test';
process.env.JWT_SECRET = 'test_jwt_secret_must_be_at_least_32_chars!!';
process.env.JWT_REFRESH_SECRET = 'test_refresh_secret_must_be_32_chars!!';
process.env.JWT_ACCESS_EXPIRY = '15m';
process.env.JWT_REFRESH_EXPIRY = '7d';
process.env.STRIPE_SECRET_KEY = 'sk_test_placeholder';
process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test_placeholder';
process.env.CLOUDINARY_CLOUD_NAME = 'test_cloud';
process.env.CLOUDINARY_API_KEY = 'test_key';
process.env.CLOUDINARY_API_SECRET = 'test_secret';
process.env.SENDGRID_API_KEY = 'SG.test';
process.env.EMAIL_FROM = 'test@cckovernightstay.com';
process.env.REDIS_URL = 'redis://localhost:6379';
process.env.FRONTEND_URL = 'http://localhost:3000';
process.env.LOG_LEVEL = 'error';
