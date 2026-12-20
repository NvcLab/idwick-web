# Contributing to idwick Web

## Workflow

1. Fork the repository and create a branch from `main` (e.g. `feat/my-change` or `fix/typo-ru`).
2. Install dependencies with `npm ci`.
3. Keep `src/i18n/locales/en.json` and `src/i18n/locales/ru.json` in sync when editing user-facing copy.
4. Run local checks:
   ```bash
   npm run typecheck
   npm run build
   ```
5. Open a pull request describing what changed and why.

## Guidelines

- Keep pull requests small and scoped to one change.
- Do not commit secrets, `.env` files, or private infrastructure details.
- Follow the existing TypeScript, Tailwind CSS, `shadcn/ui`, and `KokonutUI` conventions.
