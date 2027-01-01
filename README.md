<div align="center">

<img src="public/brand/idwick.svg" alt="idwick logo" width="76" height="76" />

# idwick Web

**Website for [idwick](https://github.com/NvcLab/idwick) ([idwick.nvclab.com](https://idwick.nvclab.com))**

[![Live](https://img.shields.io/badge/Live-idwick.nvclab.com-f59e0b?style=flat-square)](https://idwick.nvclab.com)
[![CI](https://img.shields.io/github/actions/workflow/status/NvcLab/idwick-web/ci.yml?label=CI&style=flat-square)](https://github.com/NvcLab/idwick-web/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/actions/workflow/status/NvcLab/idwick-web/release.yml?label=Release&style=flat-square)](https://github.com/NvcLab/idwick-web/actions/workflows/release.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-zinc?style=flat-square)](./LICENSE)

</div>

---

Public website for **[idwick](https://github.com/NvcLab/idwick)**, a self-hosted OpenID Connect (OIDC) Identity Provider written in Rust (`~18 MB` RSS, no custom cryptography, optional bundled SPA UI).

## Contents

- **Core design:** overview of idwick's OIDC 1.0 / OAuth 2.1 core, cryptography crates, authentication providers, and self-hosting defaults.
- **Architecture:** breakdown of the 7-crate hexagonal Rust workspace, headless vs. bundled deployment modes, and security invariants.
- **Self-hosting and CLI:** `docker-compose.yml` (GHCR), OIDC Discovery example, and `idwick` CLI reference (`v1.0.0`).
- **Roadmap:** milestone timeline from `v0.1` to `v1.0.0` GA and beyond.

## Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS 4, `shadcn/ui`, `KokonutUI`, `Motion`, self-hosted Geist Variable fonts, and EN/RU `i18next` locales.
- **Runtime:** static Go HTTP server (`server/main.go`) in a non-root `distroless` container with CSP, Trusted Types, HSTS, COOP headers, and a `/health` endpoint.

## Links

- Live site: [idwick.nvclab.com](https://idwick.nvclab.com) · NvcLab: [nvclab.com](https://nvclab.com)
- idwick source and docs: [NvcLab/idwick](https://github.com/NvcLab/idwick)
- [CONTRIBUTING.md](./CONTRIBUTING.md) · [SECURITY.md](./SECURITY.md)

## License

Website source code is licensed under the [MIT License](./LICENSE). The `idwick` Identity Provider is licensed under [MPL-2.0](https://github.com/NvcLab/idwick/blob/main/LICENSE).
