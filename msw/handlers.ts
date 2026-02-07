import { rest } from 'msw';

export const handlers = [
  // успешный ответ
  rest.get('/api/metrics', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        { cpu: 30, memory: 40, disk: 50, timestamp: Date.now() }
      ])
    );
  }),

  // ошибка сервера
  rest.get('/api/metrics-error', (req, res, ctx) => {
    return res(
      ctx.status(500),
      ctx.json({ message: 'Internal Server Error' })
    );
  })
];
