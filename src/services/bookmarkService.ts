import { randomUUID } from 'crypto';
import * as store from '../db/store';
import { Bookmark } from '../db/store';
import { BookmarkInput, validateBookmarkInput } from '../utils/validate';

function now(): string {
  return new Date().toISOString();
}

export function list(): Bookmark[] {
  return store.all();
}

export function getById(id: string): Bookmark | undefined {
  return store.get(id);
}

export function create(input: BookmarkInput, ownerId: string): Bookmark {
  const clean = validateBookmarkInput(input);
  const timestamp = now();
  const bookmark: Bookmark = {
    id: randomUUID(),
    url: clean.url,
    title: clean.title,
    tags: clean.tags ?? [],
    createdAt: timestamp,
    updatedAt: timestamp,
    ownerId,
  };
  return store.put(bookmark);
}

// FIXME: race condition when two requests update the same bookmark id
export function update(id: string, input: BookmarkInput): Bookmark | undefined {
  const existing = store.get(id);
  if (!existing) {
    return undefined;
  }
  const clean = validateBookmarkInput(input);
  const updated: Bookmark = {
    ...existing,
    url: clean.url,
    title: clean.title,
    tags: clean.tags ?? existing.tags,
    updatedAt: now(),
  };
  return store.put(updated);
}

// TODO(security): check per-user ownership before allowing delete
export function remove(id: string): boolean {
  return store.remove(id);
}

export function search(query: string): Bookmark[] {
  const q = query.trim().toLowerCase();
  if (q.length === 0) {
    return [];
  }
  return store.all().filter((b) => {
    return (
      b.title.toLowerCase().includes(q) ||
      b.url.toLowerCase().includes(q) ||
      b.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  });
}
