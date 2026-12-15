# next-template

Starter for every frontend: Next.js 16 + MUI 9, ESLint + Prettier, and the same folders in every
project.

Create a new project with **Use this template** and follow
[docs/how-to/how-to-create-fe-project.md](docs/how-to/how-to-create-fe-project.md).

## Run

```bash
nvm use
npm ci
npm run dev
```

- `npm run build`: ESLint first, then `next build`
- `npm run lint` / `npm run lint:fix`: ESLint with Prettier as a rule
- `npm run format`: Prettier (`.prettierrc`, printWidth 100)

Structure and conventions: [CLAUDE.md](CLAUDE.md).
