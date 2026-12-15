# Contributing to idwick Web

Thank you for your interest in contributing to `idwick-web`!

## How to Contribute

1. Fork the repository and create a feature branch from `main` (e.g. `feat/my-improvement` or `fix/typo-ru`).
2. Install dependencies with `npm ci`.
3. Make your changes, keeping both `src/i18n/locales/en.json` and `src/i18n/locales/ru.json` in sync if you modify any user-facing text.
4. Verify your changes locally:
   ```bash
   npm run typecheck
   npm run build
   ```
5. Open a Pull Request describing what changed and why.

## Guidelines

- Keep PRs focused and small.
- Do not commit secrets, environment files, or private infrastructure details.
- Follow existing TypeScript, Tailwind CSS, `shadcn/ui`, and `KokonutUI` conventions.
