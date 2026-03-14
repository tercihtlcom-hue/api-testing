const request = require('supertest');
const BASE_URL = 'https://jsonplaceholder.typicode.com';

describe('User API Management - Tüm Senaryolar', () => {

  it('Gelen kullanıcı listesi doğru formatta olmalı', async () => {
    const response = await request(BASE_URL).get('/users');
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('Yeni bir kullanıcı oluşturulabilmeli (POST)', async () => {
    const newUser = {
      name: 'Arif Yazici',
      username: 'arifqa',
      email: 'test@example.com'
    };
    const response = await request(BASE_URL).post('/users').send(newUser);
    expect(response.statusCode).toBe(201);
  });

  it('Olmayan bir kullanıcı istendiğinde 404 dönmeli (Negatif Test)', async () => {
    const response = await request(BASE_URL).get('/users/9999');
    expect(response.statusCode).toBe(404);
  });

}); // Describe bloğunun sonu