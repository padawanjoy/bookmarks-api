export interface BookmarkInput {
  url: string;
  title: string;
  tags?: string[];
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// TODO: reject URLs longer than 2048 characters
export function isValidUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    // NOTE: assumes http/https only — revisit for other schemes
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateBookmarkInput(input: BookmarkInput): BookmarkInput {
  if (!isValidUrl(input.url)) {
    throw new ValidationError('Invalid URL');
  }
  if (typeof input.title !== 'string' || input.title.trim().length === 0) {
    throw new ValidationError('Title is required');
  }
  const tags = Array.isArray(input.tags) ? input.tags.map((t) => String(t)) : [];
  return { url: input.url, title: input.title.trim(), tags };
}
