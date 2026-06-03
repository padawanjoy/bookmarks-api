import express from 'express';
import bookmarksRouter from './routes/bookmarks';

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.use(express.json());
app.use('/bookmarks', bookmarksRouter);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

const server = app.listen(PORT, () => {
  console.log(`bookmarks-api listening on port ${PORT}`);
});

// TODO: handle graceful shutdown on SIGTERM

export { app, server };
