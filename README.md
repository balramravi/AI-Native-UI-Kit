# ai-native-ui-kit-site

This is a Next.js application generated with
[Create Fumadocs](https://github.com/fuma-nama/fumadocs).

Run development server:

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open http://localhost:3000 with your browser to see the result.

## Standalone projects (`/projects`)

Anything in `public/projects/<name>/` is published as-is at
`https://ai-native-ui.com/projects/<name>/`, separate from the Next.js site.

1. Create `public/projects/<name>/index.html` (plus any CSS/JS/images it uses).
2. Give it a `<title>` and `<meta name="description">`; these fill its card.
3. Push to `main`. The build regenerates `public/projects/index.html` (the
   listing at `/projects/`) via `scripts/build-projects.mjs`.

Use relative asset paths (`./app.js`) or full paths (`/projects/<name>/app.js`).
Folders starting with `_` or `.` are not listed. Run `npm run projects` to
regenerate the listing locally.

## Explore

In the project, you can see:

- `lib/source.ts`: Code for content source adapter, [`loader()`](https://fumadocs.dev/docs/headless/source-api) provides the interface to access your content.
- `lib/layout.shared.tsx`: Shared options for layouts, optional but preferred to keep.

| Route                     | Description                                            |
| ------------------------- | ------------------------------------------------------ |
| `app/(home)`              | The route group for your landing page and other pages. |
| `app/docs`                | The documentation layout and pages.                    |
| `app/api/search/route.ts` | The Route Handler for search.                          |

### Fumadocs MDX

A `source.config.ts` config file has been included, you can customise different options like frontmatter schema.

Read the [Introduction](https://fumadocs.dev/docs/mdx) for further details.

## Learn More

To learn more about Next.js and Fumadocs, take a look at the following
resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js
  features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Fumadocs](https://fumadocs.dev) - learn about Fumadocs
