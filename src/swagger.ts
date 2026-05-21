import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Toán Vui API',
      version: '1.0.0',
      description: 'API server cho ứng dụng học toán Toán Vui (ICBM-Z79)',
    },
    servers: [{ url: '/api', description: 'API base' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        Success: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            data: { type: 'object' },
          },
        },
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            error: {
              type: 'object',
              properties: {
                code: { type: 'string', example: 'INVALID_CREDENTIALS' },
                message: { type: 'string', example: 'Email hoặc mật khẩu không đúng' },
              },
            },
          },
        },
        User: {
          type: 'object',
          properties: {
            id:     { type: 'string', example: '665f1a2b3c4d5e6f7a8b9c0d' },
            email:  { type: 'string', example: 'be@example.com' },
            name:   { type: 'string', example: 'Bé Khuê' },
            avatar: { type: 'string', example: '😊' },
          },
        },
        GameResult: {
          type: 'object',
          properties: {
            _id:            { type: 'string' },
            userId:         { type: 'string' },
            skillId:        { type: 'string', example: 'f04' },
            levelId:        { type: 'integer', example: 2 },
            score:          { type: 'integer', example: 9 },
            totalQuestions: { type: 'integer', example: 10 },
            stars:          { type: 'integer', example: 3, minimum: 1, maximum: 3 },
            durationMs:     { type: 'integer', example: 45000 },
            completedAt:    { type: 'string', format: 'date-time' },
          },
        },
        UserSkillProgress: {
          type: 'object',
          properties: {
            skillId:    { type: 'string', example: 'f04' },
            bestStars:  { type: 'integer', example: 3 },
            totalPlays: { type: 'integer', example: 7 },
            lastPlayed: { type: 'string', format: 'date-time' },
          },
        },
      },
    },
    tags: [
      { name: 'Auth',        description: 'Đăng ký, đăng nhập, token' },
      { name: 'Users',       description: 'Quản lý profile' },
      { name: 'Results',     description: 'Kết quả game' },
      { name: 'Summary',     description: 'Tổng hợp tiến độ' },
      { name: 'Leaderboard', description: 'Bảng xếp hạng' },
      { name: 'Stickers',    description: 'Bộ sưu tập sticker' },
    ],
  },
  apis: ['./src/docs/*.yaml'],
};

export function setupSwagger(app: Express): void {
  const spec = swaggerJsdoc(options);
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec, {
    customSiteTitle: 'Toán Vui API Docs',
    swaggerOptions: { persistAuthorization: true },
  }));
}
