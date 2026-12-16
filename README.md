<div align="center">

<img src="public/brand/idwick.svg" alt="idwick logo" width="76" height="76" />

# idwick Web

**Official website for [idwick](https://github.com/NvcLab/idwick) — [idwick.nvclab.com](https://idwick.nvclab.com)**

[![Live](https://img.shields.io/badge/Live-idwick.nvclab.com-f59e0b?style=flat-square)](https://idwick.nvclab.com)
[![CI](https://img.shields.io/github/actions/workflow/status/NvcLab/idwick-web/ci.yml?label=CI&style=flat-square)](https://github.com/NvcLab/idwick-web/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/actions/workflow/status/NvcLab/idwick-web/release.yml?label=Release&style=flat-square)](https://github.com/NvcLab/idwick-web/actions/workflows/release.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-zinc?style=flat-square)](./LICENSE)

</div>

---

Public website and architecture showcase for **[idwick](https://github.com/NvcLab/idwick)** — a lightweight, headless-first OpenID Connect (OIDC) Identity Provider written in Rust (`~25–35 MB` RAM, zero custom cryptography, optional bundled SPA UI).

## What's Inside

- **Core Design:** Overview of idwick's OIDC 1.0 / OAuth 2.1 core, audited cryptography, modular auth providers, and zero-telemetry self-hosting defaults.
- **Architecture:** Interactive breakdown of the 6-crate hexagonal Rust workspace, headless vs. bundled deployment modes, and security invariants.
- **Self-Hosting & CLI:** Isolated `docker-compose.yml` (GHCR), OIDC Discovery document, and `idwick` CLI reference (`v0.2.0`).
- **Public Roadmap:** Incremental milestone timeline from `v0.1` to `v1.0` and beyond.

## Built With

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS 4, `shadcn/ui`, `KokonutUI`, `Motion`, self-hosted Geist Variable typography, and EN/RU `i18next` localization.
- **Runtime:** Zero-dependency Go static server (`server/main.go`) in a non-root `distroless` container with strict security headers (CSP, Trusted Types, HSTS, COOP) and `/health` probe.

## Links

- **Live site:** [idwick.nvclab.com](https://idwick.nvclab.com) · **NvcLab:** [nvclab.com](https://nvclab.com)
- **idwick source & docs:** [NvcLab/idwick](https://github.com/NvcLab/idwick)
- **Contributing:** see [CONTRIBUTING.md](./CONTRIBUTING.md) · **Security:** see [SECURITY.md](./SECURITY.md)

## License

Website source code is released under the [MIT License](./LICENSE). The `idwick` Identity Provider itself is licensed under [MPL-2.0](https://github.com/NvcLab/idwick/blob/main/LICENSE).
