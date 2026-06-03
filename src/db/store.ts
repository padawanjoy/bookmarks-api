export interface Bookmark {
  id: string;
  url: string;
  title: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  ownerId: string;
}

// HACK: in-memory store resets on every restart — replace with a real DB
const bookmarks = new Map<string, Bookmark>();

// TODO: add an index for lookups by url

export function all(): Bookmark[] {
  return Array.from(bookmarks.values());
}

export function get(id: string): Bookmark | undefined {
  return bookmarks.get(id);
}

export function put(bookmark: Bookmark): Bookmark {
  bookmarks.set(bookmark.id, bookmark);
  return bookmark;
}

export function remove(id: string): boolean {
  return bookmarks.delete(id);
}

export function clear(): void {
  bookmarks.clear();
}
