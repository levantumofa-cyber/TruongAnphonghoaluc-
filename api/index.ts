import { attachErrorMiddleware, createApiApp } from '../server/createApiApp.ts';

const app = createApiApp();

app.all('/api/*', (_req, res) => {
  res.status(404).json({ error: 'API route not found.' });
});

attachErrorMiddleware(app);

export default app;
