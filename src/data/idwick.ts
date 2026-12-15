export const LINKS = {
  repo: 'https://github.com/NvcLab/idwick',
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
  { key: 'ram', value: '~25–35 MB' },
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
  | 'v10'
  | 'v20';

export const ROADMAP_MILESTONES: {
  key: MilestoneKey;
  version: string;
  status: 'active' | 'planned' | 'future';
  tags: string[];
}[] = [
  {
    key: 'v01',
    version: 'v0.1',
    status: 'active',
    tags: ['6 Crates', 'PostgreSQL 16+', 'Valkey 9', 'EdDSA JWKS', 'PKCE S256'],
  },
  {
    key: 'v02',
    version: 'v0.2',
    status: 'planned',
    tags: ['Google OIDC', 'OpenAPI 3.1', 'Admin UI', 'React SPA', 'ForwardAuth'],
  },
  {
    key: 'v03',
    version: 'v0.3',
    status: 'planned',
    tags: ['Telegram Mini App', 'Account Linking', 'GitHub / Discord', 'Python & TS SDKs'],
  },
  {
    key: 'v04',
    version: 'v0.4',
    status: 'planned',
    tags: ['Passkeys', 'WebAuthn / FIDO2', 'webauthn-rs', 'Conditional UI'],
  },
  {
    key: 'v05',
    version: 'v0.5',
    status: 'planned',
    tags: ['Argon2id', 'HIBP', 'Magic Links', 'Email OTP', 'TOTP 2FA'],
  },
  {
    key: 'v06',
    version: 'v0.6',
    status: 'planned',
    tags: ['M2M / Device Flow', 'RBAC', 'Back-Channel Logout', 'HMAC Webhooks'],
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
    tags: ['Organizations', 'DPoP', 'Token Exchange', 'ABAC / Wasm', 'SQLite WAL'],
  },
];

export const CODE_SNIPPETS = {
  compose: `# Preview: isolated self-host stack (planned v0.1+ release)
services:
  idwick:
    image: ghcr.io/nvclab/idwick:v0.2
    restart: unless-stopped
    read_only: true
    environment:
      ISSUER_URL: https://auth.example.com
      SERVE_UI: "true" # set "false" for headless API-only mode
      DATABASE_URL: postgres://idwick:\${DB_PASS}@postgres:5432/idwick
      VALKEY_URL: redis://valkey:6379/0
      MASTER_KEK_V1: \${IDWICK_KEK_V1}
    ports:
      - "127.0.0.1:8080:8080"
    networks: [internal, edge]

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
  edge: {}`,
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
  "code_challenge_methods_supported": ["S256"],
  "id_token_signing_alg_values_supported": ["EdDSA"],
  "token_endpoint_auth_methods_supported": ["client_secret_basic", "none"]
}`,
  cli: `# Generate a 256-bit Key Encryption Key (AES-256-GCM)
idwick keys generate-kek

# Run pre-flight diagnostics (DB, Valkey, KEK, issuer config)
idwick doctor

# Zero-downtime JWKS signing key rotation (active -> verify_only -> retired)
idwick keys rotate

# Start local sandbox with test tokens & OpenAPI docs (v0.2+)
idwick serve --dev`,
} as const;
