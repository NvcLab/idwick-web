<div align="center">

<img src="public/brand/idwick.svg" alt="idwick logo" width="84" height="84" />

# idwick Web

**Official website for [idwick](https://github.com/NvcLab/idwick) — [idwick.nvclab.com](https://idwick.nvclab.com)**

[![CI](https://github.com/NvcLab/idwick-web/actions/workflows/ci.yml/badge.svg)](https://github.com/NvcLab/idwick-web/actions/workflows/ci.yml)
[![Release](https://github.com/NvcLab/idwick-web/actions/workflows/release.yml/badge.svg)](https://github.com/NvcLab/idwick-web/actions/workflows/release.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg)](./LICENSE)
[![Live](https://img.shields.io/badge/Live-idwick.nvclab.com-f59e0b)](https://idwick.nvclab.com)

</div>

---

## Overview

`idwick-web` is the official public website and architecture showcase for **[idwick](https://github.com/NvcLab/idwick)** — a lightweight, headless-first OpenID Connect (OIDC) Identity Provider written in Rust.

## Stack

- **Frontend:** React 19, strict TypeScript, Vite 6, Tailwind CSS 4, `shadcn/ui`, self-hosted Geist Variable typography, and EN/RU `i18next` localization.
- **Runtime:** Zero-dependency Go HTTP static server (`server/main.go`) with immutable asset caching, strict security headers (CSP, Trusted Types, HSTS, COOP, `nosniff`, `DENY`), `/health` probe, and graceful shutdown.
- **Container:** Multi-stage BuildKit `Dockerfile` with digest-pinned base images and a non-root `distroless` runtime stage.

## Quick Start

```bash
npm ci
npm run dev
```

Build and verify locally:

```bash
npm run typecheck
npm run build
```

Run with Docker:

```bash
docker build -t idwick-web .
docker run --rm -p 8080:8080 idwick-web
```

## License

Website source code is released under the [MIT License](./LICENSE). The `idwick` Identity Provider itself is licensed under [MPL-2.0](https://github.com/NvcLab/idwick/blob/main/LICENSE).
