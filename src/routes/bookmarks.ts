import { Router, Request, Response } from 'express';
import * as service from '../services/bookmarkService';
import { ValidationError, isPlainObject } from '../utils/validate';
import { toCsv } from '../utils/csv';

const router = Router();

// TODO: add pagination (limit/offset) to GET /bookmarks
router.get('/', (_req: Request, res: Response) => {
  res.json(service.list());
});

router.get('/search', (req: Request, res: Response) => {
  const query = (req.query.q ?? '').toString();
  res.json(service.search(query));
});

router.get('/export.csv', (_req: Request, res: Response) => {
  const csv = toCsv(service.list());
  res.header('Content-Type', 'text/csv');
  res.attachment('bookmarks.csv');
  res.send(csv);
});

router.post('/', (req: Request, res: Response) => {
  // FIXME: missing validation on POST body — crashes on null input
  if (!isPlainObject(req.body)) {
    return res.status(400).json({ error: 'Request body must be a JSON object' });
  }
  const ownerId = (req.header('x-user-id') ?? 'anonymous').toString();
  try {
    const created = service.create(req.body as any, ownerId);
    res.status(201).json(created);
  } catch (err) {
    if (err instanceof ValidationError) {
      return res.status(400).json({ error: err.message });
    }
    throw err;
  }
});

router.get('/:id', (req: Request, res: Response) => {
  const bookmark = service.getById(req.params.id);
  if (!bookmark) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.json(bookmark);
});

router.put('/:id', (req: Request, res: Response) => {
  try {
    const updated = service.update(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Not found' });
    }
    res.json(updated);
  } catch (err) {
    if (err instanceof ValidationError) {
      return res.status(400).json({ error: err.message });
    }
    throw err;
  }
});

router.delete('/:id', (req: Request, res: Response) => {
  const deleted = service.remove(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(204).send();
});

export default router;
