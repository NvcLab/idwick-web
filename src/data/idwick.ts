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
  releaseV09: 'https://github.com/NvcLab/idwick/releases/tag/v0.9.0',
  releaseV10: 'https://github.com/NvcLab/idwick/releases/tag/v1.0.0',
  releaseV11: 'https://github.com/NvcLab/idwick/releases/tag/v1.1.0',
  issues: 'https://github.com/NvcLab/idwick/issues',
  milestones: 'https://github.com/NvcLab/idwick/milestones',
  discussions: 'https://github.com/NvcLab/idwick/discussions',
  architecture: 'https://github.com/NvcLab/idwick/blob/main/docs/architecture.md',
  roadmap: 'https://github.com/NvcLab/idwick/blob/main/docs/roadmap.md',
  security: 'https://github.com/NvcLab/idwick/blob/main/SECURITY.md',
  license: 'https://github.com/NvcLab/idwick/blob/main/LICENSE',
  docs: 'https://docs.nvclab.com/idwick',
  docsQuickstart: 'https://docs.nvclab.com/idwick/quickstart',
  docsConfig: 'https://docs.nvclab.com/idwick/configuration',
  docsSdks: 'https://docs.nvclab.com/idwick/sdks',
  docsPresets: 'https://docs.nvclab.com/idwick/presets',
  docsArchitecture: 'https://docs.nvclab.com/idwick/architecture',
  docsOperations: 'https://docs.nvclab.com/idwick/operations',
  docsSecurity: 'https://docs.nvclab.com/idwick/security',
  demo: 'https://id.nvclab.com',
  nvclab: 'https://nvclab.com',
  status: 'https://status.nvclab.com',
} as const;

export type HeroCommandKey = 'sqlite' | 'docker' | 'cli' | 'sandbox';

export const HERO_COMMANDS: { key: HeroCommandKey; label: string; command: string }[] = [
  { key: 'sqlite', label: 'SQLite', command: 'docker compose -f docker-compose.sqlite.yml up -d' },
  { key: 'docker', label: 'Postgres', command: 'docker compose pull && docker compose up -d' },
  { key: 'cli', label: 'CLI', command: 'idwick init && idwick doctor' },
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

export interface PresetApp {
  id: string;
  name: string;
  mode: 'OIDC' | 'ForwardAuth' | 'Native RFC 8252' | 'MCP OAuth 2.1';
  redirectExample: string;
}

export const APP_PRESETS: PresetApp[] = [
  {
    id: 'grafana',
    name: 'Grafana',
    mode: 'OIDC',
    redirectExample: 'https://grafana.example.com/login/generic_oauth',
  },
  {
    id: 'forgejo',
    name: 'Forgejo',
    mode: 'OIDC',
    redirectExample: 'https://git.example.com/user/oauth2/idwick/callback',
  },
  {
    id: 'nextcloud',
    name: 'Nextcloud',
    mode: 'OIDC',
    redirectExample: 'https://cloud.example.com/apps/user_oidc/code',
  },
  {
    id: 'opencloud',
    name: 'OpenCloud',
    mode: 'OIDC',
    redirectExample: 'https://files.example.com/oidc-callback.html',
  },
  {
    id: 'immich',
    name: 'Immich',
    mode: 'Native RFC 8252',
    redirectExample: 'app.immich:///oauth-callback',
  },
  {
    id: 'outline',
    name: 'Outline',
    mode: 'OIDC',
    redirectExample: 'https://wiki.example.com/auth/oidc.callback',
  },
  {
    id: 'portainer',
    name: 'Portainer',
    mode: 'OIDC',
    redirectExample: 'https://portainer.example.com',
  },
  {
    id: 'caddy-forward',
    name: 'Caddy / Nginx / Traefik',
    mode: 'ForwardAuth',
    redirectExample: 'GET /api/v1/auth/forward?mode=redirect',
  },
  {
    id: 'mcp-server',
    name: 'MCP Server',
    mode: 'MCP OAuth 2.1',
    redirectExample: 'https://mcp.example.com/.well-known/oauth-protected-resource',
  },
];

export type SdkKey = 'typescript' | 'python' | 'rust' | 'oidc';

export const SDK_SNIPPETS: Record<SdkKey, { label: string; pkg: string; file: string; code: string }> = {
  typescript: {
    label: 'TypeScript',
    pkg: '@idwick/sdk',
    file: 'auth.ts',
    code: `import { IdwickClient } from '@idwick/sdk';

const idwick = new IdwickClient({
  issuer: 'https://auth.example.com',
  clientId: process.env.IDWICK_CLIENT_ID!,
});

// Verify Ed25519 JWT access token + check live session revocation
const claims = await idwick.verifyAccessToken(bearerToken);
const introspection = await idwick.introspect(bearerToken);

if (!introspection.active) {
  throw new Error('Session revoked');
}`,
  },
  python: {
    label: 'Python (FastAPI)',
    pkg: 'idwick[fastapi]',
    file: 'app.py',
    code: `from fastapi import Depends, FastAPI
from idwick.fastapi import IdwickAuth, TokenClaims

app = FastAPI()
auth = IdwickAuth(
    issuer="https://auth.example.com",
    audience="my-api",
)

@app.get("/api/me")
async def read_profile(user: TokenClaims = Depends(auth.require_user)):
    return {"sub": user.sub, "sid": user.sid, "amr": user.amr}`,
  },
  rust: {
    label: 'Rust (Axum)',
    pkg: 'idwick-sdk',
    file: 'main.rs',
    code: `use idwick_sdk::{IdwickValidator, ValidatorConfig};

let validator = IdwickValidator::new(ValidatorConfig {
    issuer: "https://auth.example.com".into(),
    audience: Some("my-api".into()),
    ..Default::default()
}).await?;

// Validates EdDSA/ES256/RS256 signature via cached JWKS
let claims = validator.verify_access_token(&token).await?;`,
  },
  oidc: {
    label: 'Standard OIDC',
    pkg: 'PKCE S256',
    file: 'discovery.http',
    code: `GET /.well-known/openid-configuration HTTP/1.1
Host: auth.example.com

# Works with any standard OIDC 1.0 / OAuth 2.1 / MCP client:
# NextAuth / Auth.js, Passport, Spring Security, Go oidc, Grafana, Forgejo
# Mandatory PKCE S256 · PAR (RFC 9126) · EdDSA JWKS · RFC 7662 Introspection`,
  },
};

export interface ModuleItem {
  name: string;
  category: 'Core' | 'Auth' | 'Provider' | 'Security' | 'Proxy' | 'Ops';
}

export const MODULES: ModuleItem[] = [
  { name: 'OIDC 1.0 + OAuth 2.1 PAR', category: 'Core' },
  { name: 'MCP OAuth 2.1 + Guarded DCR', category: 'Core' },
  { name: 'Unified MCP Gateway', category: 'Proxy' },
  { name: 'Personal Access Tokens (PAT)', category: 'Auth' },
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
  { name: 'OpenAPI 3.1 + TS/Py/Rust SDKs', category: 'Core' },
  { name: 'Ed25519 JWKS + KEK Rotation', category: 'Security' },
  { name: 'Offline MaxMind .mmdb GeoIP', category: 'Ops' },
  { name: 'Prometheus & Audit Logs', category: 'Ops' },
  { name: 'SQLite WAL Single-Container', category: 'Core' },
];

export type CrateKey =
  | 'core'
  | 'crypto'
  | 'mcpGateway'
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
  { key: 'mcpGateway', name: 'idwick-mcp-gateway', layer: 'adapter', deps: ['idwick-core', 'reqwest'] },
  { key: 'storage', name: 'idwick-storage', layer: 'adapter', deps: ['sqlx', 'sqlite', 'redis-rs'] },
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

export const CRYPTO_PRIMITIVES = [
  { area: 'JWT Signing', primitive: 'Ed25519 (EdDSA), ES256, RS256', notes: 'Zero-downtime JWKS rotation with ETag cache' },
  { area: 'At-Rest Encryption', primitive: 'AES-256-GCM (versioned KEK)', notes: '8 KEK-encrypted stores, online idwick keys rotate-kek' },
  { area: 'Password Hashing', primitive: 'Argon2id + HIBP k-Anonymity', notes: 'Optional passwords (disabled by default)' },
  { area: 'OAuth PKCE', primitive: 'S256 (SHA-256) mandatory', notes: 'Plain PKCE and unverified code exchanges rejected' },
  { area: 'Webhooks & Telegram', primitive: 'Constant-time HMAC-SHA256', notes: 'Timing-safe verification + Outbox retries' },
  { area: 'Secret Memory', primitive: 'secrecy::SecretString / zeroize', notes: 'Redacted Debug/Display + zeroized on drop' },
] as const;

export interface CompareRow {
  key: string;
  idwick: string;
  keycloak: string;
  authentik: string;
  ory: string;
  logto: string;
}

export const COMPARE_ROWS: CompareRow[] = [
  {
    key: 'runtime',
    idwick: 'Rust single binary',
    keycloak: 'Java (JVM / Quarkus)',
    authentik: 'Python / Django + Go',
    ory: 'Go microservices',
    logto: 'Node.js / TypeScript',
  },
  {
    key: 'ram',
    idwick: '~15–18 MB RSS',
    keycloak: '400–800+ MB',
    authentik: '350–650 MB',
    ory: '100–250 MB',
    logto: '150–300 MB',
  },
  {
    key: 'zeroDb',
    idwick: 'Yes (SQLite WAL)',
    keycloak: 'External DB required',
    authentik: 'PostgreSQL + Redis',
    ory: 'External SQL DB',
    logto: 'PostgreSQL required',
  },
  {
    key: 'uiMode',
    idwick: 'Optional (SERVE_UI=true|false)',
    keycloak: 'Bundled themes',
    authentik: 'Bundled flow UI',
    ory: 'Headless (Ory Elements)',
    logto: 'Bundled CIAM UI',
  },
  {
    key: 'forwardAuth',
    idwick: 'Built-in (/api/v1/auth/forward)',
    keycloak: 'Via oauth2-proxy',
    authentik: 'Built-in Outposts',
    ory: 'Via Oathkeeper',
    logto: 'External proxy',
  },
  {
    key: 'protocols',
    idwick: 'OIDC 1.0, OAuth 2.1 (PAR), MCP, Passkeys',
    keycloak: 'OIDC, SAML, LDAP, Kerberos',
    authentik: 'OIDC, SAML, LDAP, SCIM, Proxy',
    ory: 'OIDC, OAuth 2.0',
    logto: 'OIDC, OAuth 2.0, SAML',
  },
  {
    key: 'license',
    idwick: 'MPL-2.0 (100% open)',
    keycloak: 'Apache-2.0',
    authentik: 'MIT + Enterprise license',
    ory: 'Apache-2.0 + Cloud',
    logto: 'MPL-2.0 + Cloud',
  },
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
  | 'v11'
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
  { key: 'v09', version: 'v0.9', status: 'done', releaseTag: 'v0.9.0', releaseUrl: LINKS.releaseV09 },
  { key: 'v10', version: 'v1.0', status: 'done', releaseTag: 'v1.0.0', releaseUrl: LINKS.releaseV10 },
  { key: 'v11', version: 'v1.1', status: 'done', releaseTag: 'v1.1.0', releaseUrl: LINKS.releaseV11 },
  { key: 'v20', version: 'v2.0+', status: 'future' },
];

export type ConfigTabKey = 'sqlite' | 'compose' | 'config' | 'caddy' | 'discovery' | 'cli';

export const CODE_SNIPPETS: Record<ConfigTabKey, { file: string; code: string }> = {
  sqlite: {
    file: 'docker-compose.sqlite.yml',
    code: `# Single-container zero-dependency mode (~15 MB RAM)
services:
  idwick:
    image: ghcr.io/nvclab/idwick:v1.1.0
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
    image: ghcr.io/nvclab/idwick:v1.1.0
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
  "pushed_authorization_request_endpoint": "https://auth.example.com/oauth/par",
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
    code: `# Interactive setup wizard (generates KEK, .env, and config)
idwick init

# Verify PostgreSQL/SQLite, Valkey, KEK, and GeoIP settings
idwick doctor

# Manage OIDC clients & inspect JWT/PAT tokens from CLI
idwick client list
idwick token inspect <token>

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
