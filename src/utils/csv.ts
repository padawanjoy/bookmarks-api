import { Bookmark } from '../db/store';

const COLUMNS: Array<keyof Bookmark> = [
  'id',
  'url',
  'title',
  'tags',
  'createdAt',
  'updatedAt',
  'ownerId',
];

// FIXME: CSV breaks when a title contains a comma, quote, or newline
function toRow(bookmark: Bookmark): string {
  return COLUMNS.map((col) => {
    const value = bookmark[col];
    return Array.isArray(value) ? value.join('|') : String(value);
  }).join(',');
}

// TODO: stream large exports instead of building the whole string in memory
export function toCsv(bookmarks: Bookmark[]): string {
  const header = COLUMNS.join(',');
  const rows = bookmarks.map(toRow);
  return [header, ...rows].join('\n');
}
