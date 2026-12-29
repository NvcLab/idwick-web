export const LINKS = {
  repo: 'https://github.com/NvcLab/idwick',
  releases: 'https://github.com/NvcLab/idwick/releases',
  releaseV01: 'https://github.com/NvcLab/idwick/releases/tag/v0.1.0',
  releaseV02: 'https://github.com/NvcLab/idwick/releases/tag/v0.2.0',
  releaseV03: 'https://github.com/NvcLab/idwick/releases/tag/v0.3.0',
  releaseV04: 'https://github.com/NvcLab/idwick/releases/tag/v0.4.0',
  releaseV05: 'https://github.com/NvcLab/idwick/releases/tag/v0.5.0',
  releaseV06: 'https://github.com/NvcLab/idwick/releases/tag/v0.6.0',
  releaseV07: 'https://github.com/NvcLab/idwick/releases/tag/v0.7.0',
  releaseV08: 'https://github.com/NvcLab/idwick/releases/tag/v0.8.0',
  issues: 'https://github.com/NvcLab/idwick/issues',
  milestones: 'https://github.com/NvcLab/idwick/milestones',
  discussions: 'https://github.com/NvcLab/idwick/discussions',
  architecture: 'https://github.com/NvcLab/idwick/blob/main/docs/architecture.md',
  roadmap: 'https://github.com/NvcLab/idwick/blob/main/docs/roadmap.md',
  security: 'https://github.com/NvcLab/idwick/blob/main/SECURITY.md',
  license: 'https://github.com/NvcLab/idwick/blob/main/LICENSE',
  docs: 'https://docs.nvclab.com/idwick/0.8.0/overview',
  docsQuickstart: 'https://docs.nvclab.com/idwick/0.8.0/quickstart',
  docsArchitecture: 'https://docs.nvclab.com/idwick/0.8.0/architecture',
  docsOperations: 'https://docs.nvclab.com/idwick/0.8.0/operations',
  demo: 'https://id.nvclab.com',
  nvclab: 'https://nvclab.com',
  status: 'https://status.nvclab.com',
} as const;

export type HeroCommandKey = 'docker' | 'cli' | 'sandbox';

export const HERO_COMMANDS: { key: HeroCommandKey; label: string; command: string }[] = [
  { key: 'docker', label: 'Docker', command: 'docker compose pull && docker compose up -d' },
  { key: 'cli', label: 'CLI', command: 'idwick keys generate-kek && idwick doctor' },
  { key: 'sandbox', label: 'Sandbox', command: 'idwick serve --dev' },
];

export type FeatureKey =
  | 'stack'
  | 'api'
  | 'providers'
  | 'credentials'
  | 'security'
  | 'audit';

export const FEATURE_ORDER: FeatureKey[] = [
  'stack',
  'api',
  'providers',
  'credentials',
  'security',
  'audit',
];

export interface ModuleItem {
  name: string;
  category: 'Core' | 'Auth' | 'Provider' | 'Security' | 'Proxy' | 'Ops';
}

export const MODULES: ModuleItem[] = [
  { name: 'OIDC 1.0 + PKCE S256', category: 'Core' },
  { name: 'Passkeys (WebAuthn)', category: 'Auth' },
  { name: 'Two-Factor (TOTP)', category: 'Auth' },
  { name: 'Magic Links', category: 'Auth' },
  { name: 'Email OTP', category: 'Auth' },
  { name: 'Backup Codes', category: 'Auth' },
  { name: 'Google / GitHub / Apple', category: 'Provider' },
  { name: 'Discord & Custom OIDC', category: 'Provider' },
  { name: 'Telegram Mini App / OTP', category: 'Provider' },
  { name: 'Argon2id + HIBP Check', category: 'Security' },
  { name: 'Turnstile / hCaptcha / PoW', category: 'Security' },
  { name: 'Disposable Email Filter', category: 'Security' },
  { name: 'Caddy / Nginx ForwardAuth', category: 'Proxy' },
  { name: 'OpenAPI 3.1 + TS/Py SDKs', category: 'Core' },
  { name: 'Ed25519 JWKS + KEK Rotation', category: 'Security' },
  { name: 'Prometheus & Audit Logs', category: 'Ops' },
];

export type CrateKey =
  | 'core'
  | 'crypto'
  | 'storage'
  | 'oidc'
  | 'providers'
  | 'server';

export const WORKSPACE_CRATES: {
  key: CrateKey;
  name: string;
  layer: 'domain' | 'adapter' | 'edge';
  deps: string[];
}[] = [
  { key: 'core', name: 'idwick-core', layer: 'domain', deps: ['zero I/O'] },
  { key: 'crypto', name: 'idwick-crypto', layer: 'adapter', deps: ['idwick-core'] },
  { key: 'storage', name: 'idwick-storage', layer: 'adapter', deps: ['sqlx', 'redis-rs'] },
  { key: 'oidc', name: 'idwick-oidc', layer: 'adapter', deps: ['idwick-core'] },
  { key: 'providers', name: 'idwick-providers', layer: 'adapter', deps: ['idwick-core'] },
  { key: 'server', name: 'idwick-server', layer: 'edge', deps: ['axum', 'utoipa', 'clap'] },
];

export type SecurityInvariantKey =
  | 'singleUse'
  | 'reuseDetection'
  | 'keyRotation'
  | 'identityBinding'
  | 'rateLimit'
  | 'noTelemetry';

export const SECURITY_INVARIANTS: SecurityInvariantKey[] = [
  'singleUse',
  'reuseDetection',
  'keyRotation',
  'identityBinding',
  'rateLimit',
  'noTelemetry',
];

export type MilestoneKey =
  | 'v01'
  | 'v02'
  | 'v03'
  | 'v04'
  | 'v05'
  | 'v06'
  | 'v07'
  | 'v08'
  | 'v09'
  | 'v10'
  | 'v20';

export const ROADMAP_MILESTONES: {
  key: MilestoneKey;
  version: string;
  status: 'done' | 'active' | 'planned' | 'future';
  releaseTag?: string;
  releaseUrl?: string;
}[] = [
  { key: 'v01', version: 'v0.1', status: 'done', releaseTag: 'v0.1.0', releaseUrl: LINKS.releaseV01 },
  { key: 'v02', version: 'v0.2', status: 'done', releaseTag: 'v0.2.0', releaseUrl: LINKS.releaseV02 },
  { key: 'v03', version: 'v0.3', status: 'done', releaseTag: 'v0.3.0', releaseUrl: LINKS.releaseV03 },
  { key: 'v04', version: 'v0.4', status: 'done', releaseTag: 'v0.4.0', releaseUrl: LINKS.releaseV04 },
  { key: 'v05', version: 'v0.5', status: 'done', releaseTag: 'v0.5.0', releaseUrl: LINKS.releaseV05 },
  { key: 'v06', version: 'v0.6', status: 'done', releaseTag: 'v0.6.0', releaseUrl: LINKS.releaseV06 },
  { key: 'v07', version: 'v0.7', status: 'done', releaseTag: 'v0.7.0', releaseUrl: LINKS.releaseV07 },
  { key: 'v08', version: 'v0.8', status: 'done', releaseTag: 'v0.8.0', releaseUrl: LINKS.releaseV08 },
  { key: 'v09', version: 'v0.9', status: 'active' },
  { key: 'v10', version: 'v1.0', status: 'planned' },
  { key: 'v20', version: 'v2.0+', status: 'future' },
];

export type ConfigTabKey = 'sqlite' | 'compose' | 'config' | 'caddy' | 'discovery' | 'cli';

export const CODE_SNIPPETS: Record<ConfigTabKey, { file: string; code: string }> = {
  sqlite: {
    file: 'docker-compose.sqlite.yml',
    code: `# Single-container zero-dependency mode (~15 MB RAM)
services:
  idwick:
    image: ghcr.io/nvclab/idwick:v0.8.0
    restart: unless-stopped
    read_only: true
    environment:
      OIDC_ISSUER: https://auth.example.com
      SERVE_UI: "true"
      DATABASE_URL: sqlite:///data/idwick.db
      MASTER_ENCRYPTION_KEY: \${MASTER_ENCRYPTION_KEY}
      TRUSTED_PROXIES: "127.0.0.1/32,10.0.0.0/8"
    volumes:
      - idwick_data:/data
    ports:
      - "127.0.0.1:8080:8080"

volumes:
  idwick_data:`,
  },
  config: {
    file: 'config.yml',
    code: `# Declarative config (overridden by env vars)
server:
  serve_ui: true # false = headless OpenAPI 3.1 API only
  enable_docs: true

oidc:
  issuer: "https://auth.example.com"
  access_token_ttl_secs: 900
  refresh_token_ttl_secs: 2592000

proxy:
  trusted_proxies: ["127.0.0.1/32", "10.0.0.0/8"]
  forward_auth_allowed_origins: ["https://app.example.com"]

providers:
  google:
    enabled: true
  github:
    enabled: true

webauthn:
  enabled: true
  rp_id: "auth.example.com"
  rp_origin: "https://auth.example.com"`,
  },
  compose: {
    file: 'docker-compose.yml',
    code: `# Isolated self-host stack (signed multi-arch GHCR image)
services:
  idwick:
    image: ghcr.io/nvclab/idwick:v0.8.0
    restart: unless-stopped
    read_only: true
    environment:
      OIDC_ISSUER: https://auth.example.com
      SERVE_UI: "true"
      DATABASE_URL: postgres://idwick:\${POSTGRES_PASSWORD}@postgres:5432/idwick
      VALKEY_URL: redis://valkey:6379
      MASTER_ENCRYPTION_KEY: \${MASTER_ENCRYPTION_KEY}
      TRUSTED_PROXIES: "127.0.0.1/32,10.0.0.0/8"
    ports:
      - "127.0.0.1:8080:8080"
    networks: [internal, ingress]

  postgres:
    image: postgres:18-alpine
    networks: [internal]

  valkey:
    image: valkey/valkey:9-alpine
    command: ["valkey-server", "--save", "", "--appendonly", "no"]
    networks: [internal]

networks:
  internal:
    internal: true
  ingress: {}`,
  },
  caddy: {
    file: 'Caddyfile',
    code: `# Protect any internal or homelab app with idwick ForwardAuth
app.example.com {
  forward_auth idwick:8080 {
    uri /api/v1/auth/forward?mode=redirect
    copy_headers X-Idwick-User-Id X-Idwick-Username X-Idwick-Email X-Idwick-Role
  }

  reverse_proxy internal-app:3000
}`,
  },
  discovery: {
    file: '/.well-known/openid-configuration',
    code: `GET /.well-known/openid-configuration HTTP/1.1
Host: auth.example.com

{
  "issuer": "https://auth.example.com",
  "authorization_endpoint": "https://auth.example.com/oauth/authorize",
  "token_endpoint": "https://auth.example.com/oauth/token",
  "userinfo_endpoint": "https://auth.example.com/oauth/userinfo",
  "revocation_endpoint": "https://auth.example.com/oauth/revoke",
  "end_session_endpoint": "https://auth.example.com/oauth/logout",
  "jwks_uri": "https://auth.example.com/.well-known/jwks.json",
  "code_challenge_methods_supported": ["S256"],
  "id_token_signing_alg_values_supported": ["EdDSA"]
}`,
  },
  cli: {
    file: 'idwick CLI',
    code: `# Generate a 256-bit Key Encryption Key (AES-256-GCM)
idwick keys generate-kek

# Verify PostgreSQL/SQLite, Valkey, KEK, and GeoIP settings
idwick doctor

# Rotate JWKS signing keys or KEK encryption without downtime
idwick keys rotate
idwick keys rotate-kek --dry-run

# Declarative non-secret config export/import (GitOps)
idwick config export --output idwick-config.yml

# Local in-memory sandbox with /docs OpenAPI UI
idwick serve --dev

# Grant admin role directly via PostgreSQL
idwick admin promote alice@example.com`,
  },
};
