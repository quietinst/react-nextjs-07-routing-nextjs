# 07 — NoteHub (routing)

🔗 [Live demo](https://react-nextjs-07-routing-nextjs.vercel.app)

A note-taking app: browse your notes, filter them by tag, search them, create
new ones, delete the ones you no longer need, and open the details of a single
note. Notes are stored on a remote backend.

The NoteHub from the previous module with advanced routing: a custom 404 page, a
tag filter built with parallel and catch-all routes, and a note preview in a
modal built with intercepting routes.

## Features

- Pages: home (`/`), notes filtered by tag (`/notes/filter/[...slug]`), and note
  details (`/notes/[id]`)
- Sidebar with tag links (All notes, Todo, Work, Personal, Meeting, Shopping);
  the notes area changes without reloading the whole page
- Note preview in a modal over the list; opening the same link directly shows
  the full details page
- Custom 404 page for unknown routes
- Notes list prefetched on the server and hydrated on the client
- Debounced search and pagination (shown only when there is more than one page)
- Modal with a form to create a note, with validation: title (3–50 characters,
  required), content (up to 500 characters), tag (one of five values, required)
- Delete a note with an instant refresh of the list
- Loading and error states for the routes

## Tech stack

- Next.js (App Router) + TypeScript
- TanStack Query
- Formik + Yup
- React Paginate
- use-debounce
- Axios
- CSS Modules
- modern-normalize

## Project structure

```text
app/
├── @modal/
├── layout.tsx
├── loading.tsx
├── not-found.tsx
├── page.tsx
└── notes/
    ├── [id]/
    └── filter/
        ├── @sidebar/
        ├── [...slug]/
        └── layout.tsx
components/
├── ApiError/
├── EmptyState/
├── Footer/
├── Header/
├── Loader/
├── Modal/
├── NoteForm/
├── NoteList/
├── Pagination/
├── SearchBox/
└── TanStackProvider/
lib/
└── api.ts
types/
└── note.ts
```

Each component folder contains the component (`.tsx`) and its styles
(`.module.css`). The shared `Note` and `NoteTag` types live in `types/note.ts`.
The HTTP functions and their response types live in `lib/api.ts`.

## Getting started

Get an access token in the
[NoteHub API docs](https://notehub-public.goit.study/api/docs) and put it in a
local `.env` file (never commit it):

```bash
cp .env.example .env   # then set NEXT_PUBLIC_NOTEHUB_TOKEN
npm install
npm run dev
```

## Concepts covered

| Concept                       | Where                                        |
| ----------------------------- | -------------------------------------------- |
| Not found page                | `app/not-found.tsx`                          |
| Parallel routes               | `@sidebar` and `@modal` slots                |
| Catch-all routes              | `app/notes/filter/[...slug]`                 |
| Intercepting routes           | note preview in the `@modal` slot            |
| Filtering on the backend      | `tag` param in `lib/api.ts`                  |
| Server prefetch and hydration | `page.tsx` with `HydrationBoundary`          |
| Client components             | `Notes.client.tsx`, `NoteDetails.client.tsx` |
| Loading and error states      | `loading.tsx`, `error.tsx`                   |
| Server state and caching      | TanStack Query, `TanStackProvider`           |
| Forms and validation          | Formik and Yup in `NoteForm`                 |
| Environment variables         | `NEXT_PUBLIC_NOTEHUB_TOKEN`                  |
