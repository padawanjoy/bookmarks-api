# bookmarks-api

A small REST API for managing bookmarks, built with Node.js, Express, and TypeScript.

## Features

- Create, read, update, and delete bookmarks (`/bookmarks`)
- Search bookmarks by title, URL, or tag (`GET /bookmarks/search?q=...`)
- Export all bookmarks as CSV (`GET /bookmarks/export.csv`)

## API

| Method | Path                    | Description                  |
| ------ | ----------------------- | ---------------------------- |
| GET    | `/bookmarks`            | List all bookmarks           |
| POST   | `/bookmarks`            | Create a bookmark            |
| GET    | `/bookmarks/:id`        | Fetch a single bookmark      |
| PUT    | `/bookmarks/:id`        | Replace an existing bookmark |
| DELETE | `/bookmarks/:id`        | Delete a bookmark            |
| GET    | `/bookmarks/search`     | Search bookmarks by query    |
| GET    | `/bookmarks/export.csv` | Export bookmarks as CSV      |

## Getting started

```bash
npm install
npm run dev      # start the dev server with ts-node
npm run build    # compile TypeScript to dist/
npm test         # run the test suite
```

Configuration is read from environment variables; copy `.env.example` to `.env`
to get started.

## Project layout

```
src/
  index.ts                     bootstrap and route wiring
  routes/bookmarks.ts          HTTP handlers
  services/bookmarkService.ts  business logic
  db/store.ts                  in-memory data store
  utils/validate.ts            input and URL validation
  utils/csv.ts                 CSV serialization
tests/
  bookmarks.test.ts            service-level tests
```

## License

MIT
