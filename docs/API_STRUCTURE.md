# Crafting Table — API Structure

A unified API surface backing the entire platform. Three transport
layers, one type system.

| Transport  | Use                                                    |
| ---------- | ------------------------------------------------------ |
| **REST**   | Mutations, file uploads, webhooks, payments            |
| **GraphQL**| Read-heavy product/feed/social queries with selection  |
| **WebSocket** | Realtime chat, presence, marketplace activity, AI |
| **SSE**    | Streaming AI tokens & long-running progress            |

All endpoints share the same TypeScript types (`src/types/index.ts` →
mirrors Prisma → mirrors GraphQL schema).

---

## 1. REST — versioned at `/v1`

### Auth
```
POST   /v1/auth/oauth/:provider/callback
POST   /v1/auth/magic-link
POST   /v1/auth/refresh
POST   /v1/auth/logout
GET    /v1/auth/me                              # current session/user
POST   /v1/auth/passkey/register
POST   /v1/auth/passkey/authenticate
```

### Users / Creators
```
GET    /v1/users/:handle
PATCH  /v1/users/me
POST   /v1/creators/onboard                     # Stripe Connect onboarding
POST   /v1/creators/verify                      # Stripe Identity flow
GET    /v1/creators/:handle/storefront
PATCH  /v1/creators/:handle/storefront          # blocks, theme, domain
```

### Marketplace
```
GET    /v1/products?category=&kind=&q=&sort=&page=
GET    /v1/products/:slug
POST   /v1/products
PATCH  /v1/products/:id
DELETE /v1/products/:id
POST   /v1/products/:id/assets                  # presigned upload
POST   /v1/products/:id/reviews
GET    /v1/categories
GET    /v1/discover/feed?cursor=                # AI-curated, personalized
```

### Search
```
GET    /v1/search?q=&type=products|creators|courses
POST   /v1/search/embed                         # for client-side query reformulation
```

### Cart & checkout
```
GET    /v1/cart
POST   /v1/cart/items
DELETE /v1/cart/items/:id
POST   /v1/checkout/sessions                    # → Stripe URL
POST   /v1/checkout/escrow/release              # buyer releases escrow
POST   /v1/checkout/escrow/dispute
```

### Orders & licenses
```
GET    /v1/orders
GET    /v1/orders/:id
GET    /v1/orders/:id/download/:licenseId       # signed S3 URL, time-bound
```

### Wallet & payouts
```
GET    /v1/wallet
GET    /v1/wallet/transactions?cursor=
POST   /v1/wallet/withdraw
POST   /v1/wallet/auto-payout                   # toggle daily/weekly
```

### Subscriptions
```
GET    /v1/subscriptions
POST   /v1/subscriptions
POST   /v1/subscriptions/:id/cancel
POST   /v1/subscriptions/:id/resume
```

### AI Gateway
```
POST   /v1/ai/run                               # SSE stream by default
GET    /v1/ai/runs?cursor=
GET    /v1/ai/runs/:id
DELETE /v1/ai/runs/:id
```

#### `/v1/ai/run` body
```jsonc
{
  "tool": "ai-image",        // ai-video | ai-code | ai-write | ...
  "input": {
    "prompt": "futuristic glass shop, neon, soft light",
    "negative": "low-quality, watermark"
  },
  "options": {
    "style": "cinematic",
    "aspect": "16:9",
    "quality": "pro",
    "seed": 429
  },
  "stream": true
}
```

#### Response (SSE)
```
event: progress
data: { "stage": "queued", "eta": 3.2 }

event: progress
data: { "stage": "rendering", "pct": 42 }

event: result
data: { "assets": [{ "url": "...", "w": 1024, "h": 576 }] }

event: done
data: { "runId": "ai_12k...", "costCents": 6 }
```

### Notifications
```
GET    /v1/notifications?cursor=
POST   /v1/notifications/read                   # bulk mark read
```

### Webhooks (incoming)
```
POST   /v1/webhooks/stripe
POST   /v1/webhooks/replicate
POST   /v1/webhooks/openai
```

---

## 2. GraphQL — read-optimised gateway

Mounted at `/graphql`. Persisted queries enabled, automatic batching,
DataLoader-backed N+1 prevention. Used by: home feed, discover,
marketplace browse, creator profiles, dashboard widgets.

```graphql
type Query {
  me: Me
  product(slug: ID!): Product
  products(filter: ProductFilter, sort: ProductSort, first: Int, after: String): ProductConnection!
  discoverFeed(first: Int, after: String): ProductConnection!
  creator(handle: ID!): Creator
  creators(filter: CreatorFilter, first: Int, after: String): CreatorConnection!
  channel(name: ID!): Channel
  trendingTags: [String!]!
  myDashboard(range: DateRange!): DashboardSnapshot!
}

type Mutation {
  followCreator(id: ID!): Creator!
  saveProduct(id: ID!): Product!
  reactToMessage(id: ID!, emoji: String!): Reaction!
}

type Subscription {
  channelMessages(channelId: ID!): Message!
  marketplaceActivity: MarketplaceEvent!
  notifications: Notification!
}

type DashboardSnapshot {
  earningsCents: BigInt!
  ordersCount: Int!
  storefrontViews: Int!
  followers: Int!
  earningsSeries: [Point!]!
  topProducts: [Product!]!
  recentActivity: [DashboardEvent!]!
  aiUsage: [AiUsageBucket!]!
}
```

---

## 3. WebSocket events

Connected at `wss://api.craftingtable.io/ws` after upgrade with bearer
token. Events are JSON `{ type, payload }`.

### Client → Server
```
chat.send             { channelId | threadId, body, meta? }
chat.typing           { channelId | threadId }
presence.heartbeat    { state: "online" | "idle" }
subscribe             { topic: "channel:ch1" | "user:c1" | "marketplace" }
unsubscribe           { topic }
```

### Server → Client
```
chat.message          Message
chat.update           { id, body | reactions | pinned }
chat.delete           { id }
presence.update       { userId, state, lastSeenAt }
notification          Notification
marketplace.event     { kind: "sale" | "drop" | "deploy", payload }
ai.progress           { runId, stage, pct }
```

### Topics & fan-out
- `channel:<id>`        — community channel timeline
- `dm:<threadId>`       — direct message thread
- `user:<id>`           — personal notifications + marketplace events
- `marketplace`         — global activity feed (rate-limited)
- `dashboard:<userId>`  — live KPI updates

---

## 4. Errors

All errors follow the same envelope:

```json
{
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "No product matches the given slug.",
    "hint": "Check the spelling or try search.",
    "traceId": "01HQ8N..."
  }
}
```

Common codes: `UNAUTHORIZED`, `FORBIDDEN`, `RATE_LIMIT`, `VALIDATION_FAILED`,
`PAYMENT_FAILED`, `AI_QUOTA_EXCEEDED`, `INTERNAL`.

---

## 5. Versioning & deprecation

- REST: URI-versioned (`/v1`, `/v2`).
- GraphQL: schema additive; deprecations marked with `@deprecated`.
- Breaking changes announced 90 days in advance via `/changelog`.

---

## 6. SDKs

The TypeScript types in `src/types` + a generated GraphQL client form
the foundation of:

- `@craftingtable/sdk` (browser + Node, fully typed)
- `@craftingtable/cli` (creator power-users)
- `@craftingtable/store-builder` (programmatic storefront API)

Every page in this repository can be re-pointed from mock data in
`src/lib/data.ts` to the real API by swapping the import — the
component contracts are designed to match this API 1:1.
