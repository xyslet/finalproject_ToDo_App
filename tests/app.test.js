const request = require('supertest');
const app = require('../src/app');

describe('Todo API', () => {
  
  describe('GET /health', () => {
    it('should return OK status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);
      
      expect(response.body).toEqual({ status: 'OK' });
    });
  });

  describe('GET /api/todos', () => {
    it('should return an empty array initially', async () => {
      const response = await request(app)
        .get('/api/todos')
        .expect(200);
      
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe('POST /api/todos', () => {
    it('should create a new todo', async () => {
      const response = await request(app)
        .post('/api/todos')
        .send({ title: 'Test Todo', description: 'Test Description' })
        .expect(201);
      
      expect(response.body).toHaveProperty('id');
      expect(response.body.title).toBe('Test Todo');
      expect(response.body.description).toBe('Test Description');
      expect(response.body.completed).toBe(false);
    });

    it('should return 400 if title is missing', async () => {
      const response = await request(app)
        .post('/api/todos')
        .send({ description: 'No title' })
        .expect(400);
      
      expect(response.body).toHaveProperty('message');
    });
  });

  describe('GET /api/todos/:id', () => {
    it('should return 404 for non-existent todo', async () => {
      const response = await request(app)
        .get('/api/todos/9999')
        .expect(404);
      
      expect(response.body).toHaveProperty('message');
    });
  });

});
