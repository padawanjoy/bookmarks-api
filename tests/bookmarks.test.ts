import * as service from '../src/services/bookmarkService';
import * as store from '../src/db/store';

describe('bookmarkService', () => {
  beforeEach(() => {
    store.clear();
  });

  it('creates a bookmark with a generated id', () => {
    const created = service.create(
      { url: 'https://example.com', title: 'Example', tags: ['demo'] },
      'user-1',
    );
    expect(created.id).toBeDefined();
    expect(created.url).toBe('https://example.com');
    expect(created.ownerId).toBe('user-1');
  });

  it('rejects an invalid URL', () => {
    expect(() =>
      service.create({ url: 'not-a-url', title: 'Bad' }, 'user-1'),
    ).toThrow();
  });

  it('lists created bookmarks', () => {
    service.create({ url: 'https://a.com', title: 'A' }, 'user-1');
    service.create({ url: 'https://b.com', title: 'B' }, 'user-1');
    expect(service.list()).toHaveLength(2);
  });

  it('deletes a bookmark by id', () => {
    const created = service.create({ url: 'https://c.com', title: 'C' }, 'user-1');
    expect(service.remove(created.id)).toBe(true);
    expect(service.getById(created.id)).toBeUndefined();
  });

  // TODO: add tests for the CSV export edge cases
});
