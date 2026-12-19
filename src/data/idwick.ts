export const LINKS = {
  repo: 'https://github.com/NvcLab/idwick',
  releases: 'https://github.com/NvcLab/idwick/releases',
  releaseV01: 'https://github.com/NvcLab/idwick/releases/tag/v0.1.0',
  releaseV02: 'https://github.com/NvcLab/idwick/releases/tag/v0.2.0',
  releaseV03: 'https://github.com/NvcLab/idwick/releases/tag/v0.3.0',
  releaseV04: 'https://github.com/NvcLab/idwick/releases/tag/v0.4.0',
  releaseV05: 'https://github.com/NvcLab/idwick/releases/tag/v0.5.0',
  issues: 'https://github.com/NvcLab/idwick/issues',
  milestones: 'https://github.com/NvcLab/idwick/milestones',
  discussions: 'https://github.com/NvcLab/idwick/discussions',
  architecture: 'https://github.com/NvcLab/idwick/blob/main/docs/architecture.md',
  roadmap: 'https://github.com/NvcLab/idwick/blob/main/docs/roadmap.md',
  security: 'https://github.com/NvcLab/idwick/blob/main/SECURITY.md',
  license: 'https://github.com/NvcLab/idwick/blob/main/LICENSE',
  nvclab: 'https://nvclab.com',
  status: 'https://status.nvclab.com',
} as const;

export const HERO_METRICS = [
  { key: 'ram', value: '~18 MB' },
  { key: 'runtime', value: '0 Node.js' },
  { key: 'crates', value: '6 Crates' },
  { key: 'license', value: 'MPL-2.0' },
] as const;

export type FeatureKey =
  | 'headless'
  | 'oidc'
  | 'crypto'
  | 'providers'
  | 'selfhost'
  | 'dx';

export const FEATURES: { key: FeatureKey; tags: string[] }[] = [
  { key: 'headless', tags: ['OpenAPI 3.1', 'SERVE_UI', 'RFC 9457'] },
  { key: 'oidc', tags: ['OIDC 1.0', 'PKCE S256', 'Reuse Detection'] },
  { key: 'crypto', tags: ['EdDSA', 'AES-256-GCM', 'Argon2id'] },
  { key: 'providers', tags: ['Google', 'Telegram', 'Passkeys'] },
  { key: 'selfhost', tags: ['PostgreSQL 16+', 'Valkey 9', 'Zero Telemetry'] },
  { key: 'dx', tags: ['ForwardAuth', 'Prometheus', 'SDKs'] },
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
  { key: 'storage', name: 'idwick-storage', layer: 'adapter', deps: ['idwick-core', 'sqlx', 'fred'] },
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
  tags: string[];
}[] = [
  {
    key: 'v01',
    version: 'v0.1',
    status: 'done',
    releaseTag: 'v0.1.0',
    releaseUrl: LINKS.releaseV01,
    tags: ['6 Crates', 'PostgreSQL 16+', 'Valkey 9', 'EdDSA JWKS', 'PKCE S256', 'CLI'],
  },
  {
    key: 'v02',
    version: 'v0.2',
    status: 'done',
    releaseTag: 'v0.2.0',
    releaseUrl: LINKS.releaseV02,
    tags: ['Google OIDC', 'OpenAPI 3.1', 'Admin UI', 'React SPA', 'ForwardAuth', 'GHCR'],
  },
  {
    key: 'v03',
    version: 'v0.3',
    status: 'done',
    releaseTag: 'v0.3.0',
    releaseUrl: LINKS.releaseV03,
    tags: ['Telegram Auth', 'Account Linking', 'GitHub / Discord / Apple', 'Python & TS SDKs'],
  },
  {
    key: 'v04',
    version: 'v0.4',
    status: 'done',
    releaseTag: 'v0.4.0',
    releaseUrl: LINKS.releaseV04,
    tags: ['Passkeys', 'WebAuthn / FIDO2', 'webauthn-rs', 'Conditional UI'],
  },
  {
    key: 'v05',
    version: 'v0.5',
    status: 'done',
    releaseTag: 'v0.5.0',
    releaseUrl: LINKS.releaseV05,
    tags: ['Argon2id', 'HIBP', 'Magic Links', 'Email OTP', 'TOTP / WebAuthn 2FA'],
  },
  {
    key: 'v06',
    version: 'v0.6',
    status: 'active',
    tags: ['M2M / Device Flow', 'RBAC', 'Back-Channel Logout', 'HMAC Webhooks'],
  },
  {
    key: 'v07',
    version: 'v0.7',
    status: 'planned',
    tags: ['Invite-Only', 'Suspend / Ban', 'Step-Up Auth', 'Login Alerts', 'GDPR Export'],
  },
  {
    key: 'v08',
    version: 'v0.8',
    status: 'planned',
    tags: ['App Presets', 'SQLite WAL Mode', 'KEK Rotation CLI', 'Offline GeoIP'],
  },
  {
    key: 'v09',
    version: 'v0.9',
    status: 'planned',
    tags: ['PAR (RFC 9126)', 'Personal Access Tokens', 'MCP OAuth 2.1', 'DCR (RFC 7591)'],
  },
  {
    key: 'v10',
    version: 'v1.0',
    status: 'planned',
    tags: ['Production Ready', 'CodeQL', 'RAM / RPS Benchmarks', 'Upgrade Guides'],
  },
  {
    key: 'v20',
    version: 'v2.0+',
    status: 'future',
    tags: ['Organizations', 'DPoP', 'Token Exchange', 'ABAC / Wasm', 'Hot Reload'],
  },
];

export const CODE_SNIPPETS = {
  compose: `# Isolated self-host stack (v0.5.0 · signed multi-arch GHCR image)
services:
  idwick:
    image: ghcr.io/nvclab/idwick:v0.5.0
    restart: unless-stopped
    read_only: true
    environment:
      OIDC_ISSUER: https://auth.example.com
      SERVE_UI: "false" # headless API-only (or "true" for bundled React SPA)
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
  discovery: `GET /.well-known/openid-configuration HTTP/1.1
Host: auth.example.com

{
  "issuer": "https://auth.example.com",
  "authorization_endpoint": "https://auth.example.com/oauth/authorize",
  "token_endpoint": "https://auth.example.com/oauth/token",
  "userinfo_endpoint": "https://auth.example.com/oauth/userinfo",
  "revocation_endpoint": "https://auth.example.com/oauth/revoke",
  "end_session_endpoint": "https://auth.example.com/oauth/logout",
  "jwks_uri": "https://auth.example.com/.well-known/jwks.json",
  "response_types_supported": ["code"],
  "grant_types_supported": ["authorization_code", "refresh_token"],
  "scopes_supported": ["openid", "profile", "email", "offline_access"],
  "code_challenge_methods_supported": ["S256"],
  "id_token_signing_alg_values_supported": ["EdDSA"],
  "token_endpoint_auth_methods_supported": ["client_secret_basic", "client_secret_post", "none"]
}`,
  cli: `# Generate a 256-bit Key Encryption Key (AES-256-GCM)
idwick keys generate-kek

# Run pre-flight diagnostics (DB, Valkey, KEK, issuer config)
idwick doctor

# Zero-downtime JWKS signing key rotation (active -> verify_only -> retired)
idwick keys rotate

# Start local sandbox with mock login & OpenAPI 3.1 docs (/docs)
idwick serve --dev

# Promote an administrator directly against PostgreSQL
idwick admin promote alice@example.com`,
} as const;
