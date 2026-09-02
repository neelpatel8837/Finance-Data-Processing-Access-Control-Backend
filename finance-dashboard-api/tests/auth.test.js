const request = require('supertest');
const app = require('../src/app');

describe('Auth APIs', () => {

  it('should register a new user', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test User',
      email: `test${Date.now()}@example.com`,
      password: '123456',
      role: 'VIEWER',
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.user).toHaveProperty('id');
  });

  it('should login with correct credentials', async () => {
    const email = `login${Date.now()}@example.com`;
    await request(app).post('/api/auth/register').send({
      name: 'Login Test', email, password: '123456', role: 'VIEWER',
    });
    const res = await request(app).post('/api/auth/login').send({
      email, password: '123456',
    });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
  });

  it('should reject wrong password', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'john@example.com',
      password: 'wrongpassword',
    });
    expect(res.statusCode).toBe(401);
  });

  it('should reject invalid email format', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test',
      email: 'not-an-email',
      password: '123456',
    });
    expect(res.statusCode).toBe(400);
  });

});