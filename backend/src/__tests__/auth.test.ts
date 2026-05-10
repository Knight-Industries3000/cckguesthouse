import supertest from 'supertest';
import app from '../../app';

const request = supertest(app);

describe('Auth API', () => {
  const testUser = {
    firstName: 'Jane',
    lastName: 'Doe',
    email: `jane.doe.${Date.now()}@example.com`,
    password: 'Password123',
  };

  describe('POST /api/auth/register', () => {
    it('should register a new user and return tokens', async () => {
      const res = await request.post('/api/auth/register').send(testUser);
      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('accessToken');
      expect(res.body.data.user.email).toBe(testUser.email);
    });

    it('should reject duplicate email', async () => {
      await request.post('/api/auth/register').send(testUser);
      const res = await request.post('/api/auth/register').send(testUser);
      expect(res.status).toBe(409);
    });

    it('should reject weak passwords', async () => {
      const res = await request
        .post('/api/auth/register')
        .send({ ...testUser, password: 'weak' });
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      await request.post('/api/auth/register').send(testUser);
    });

    it('should login with valid credentials', async () => {
      const res = await request
        .post('/api/auth/login')
        .send({ email: testUser.email, password: testUser.password });
      expect(res.status).toBe(200);
      expect(res.body.data).toHaveProperty('accessToken');
    });

    it('should reject wrong password', async () => {
      const res = await request
        .post('/api/auth/login')
        .send({ email: testUser.email, password: 'WrongPass123' });
      expect(res.status).toBe(401);
    });

    it('should reject unknown email', async () => {
      const res = await request
        .post('/api/auth/login')
        .send({ email: 'nobody@example.com', password: 'Password123' });
      expect(res.status).toBe(401);
    });
  });

  describe('GET /api/auth/me', () => {
    it('should return profile when authenticated', async () => {
      const registerRes = await request.post('/api/auth/register').send(testUser);
      const token = registerRes.body.data.accessToken;

      const res = await request
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.data.email).toBe(testUser.email);
    });

    it('should reject unauthenticated requests', async () => {
      const res = await request.get('/api/auth/me');
      expect(res.status).toBe(401);
    });
  });
});
