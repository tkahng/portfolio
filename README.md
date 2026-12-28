# Portfolio

Personal portfolio site for Tchunoo Rhee Kahng: a single landing page plus a
case-study page for each project.

Built with [TanStack Start](https://tanstack.com/start) (React 19), TypeScript,
Tailwind CSS v4 and [shadcn/ui](https://ui.shadcn.com/), with the Netlify
plugin for deployment.

## Development

```bash
npm install
npm run dev # http://localhost:3000
```

| Command          | Description                             |
| ---------------- | --------------------------------------- |
| `npm run build`  | Build for production                    |
| `npm run test`   | Run the Vitest tests                    |
| `npm run lint`   | Run ESLint                              |
| `npm run format` | Check formatting with Prettier          |
| `npm run check`  | Fix formatting and lint issues in place |

## Structure

- `src/data/`: all site content, as typed data. Edit these files to change copy or add projects.
- `src/routes/`: pages, using file-based routing. `src/routeTree.gen.ts` is generated from these.
- `src/components/sections/`: landing page sections.
- `src/components/ui/`: shadcn/ui components.
- `public/projects/`: project images.
