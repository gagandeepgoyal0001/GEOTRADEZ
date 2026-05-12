# Crafting Table — System Architecture

> A revolutionary creator ecosystem at the scale of millions.
> This document describes how the platform is engineered end-to-end.

---

## 1. Architecture at a glance

```
                                     ┌─────────────────────────────┐
                                     │        Edge / CDN           │
                                     │  Cloudflare · Vercel Edge   │
                                     └──────────────┬──────────────┘
                                                    │ HTTPS · HTTP/3
                                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                         Web App (Next.js 14)                          │
│   App Router · React Server Components · Streaming · PWA · Edge SSR   │
│   Marketplace · AI Studio · Discover · Dashboard · Community …         │
└──────────────┬───────────────────┬──────────────────────┬──────────────┘
               │ REST / GraphQL    │ WebSocket            │ Direct upload
               ▼                   ▼                      ▼
       ┌──────────────┐    ┌──────────────────┐    ┌──────────────────┐
       │  API Gateway │    │  Realtime Gateway│    │ S3 / Cloudflare  │
       │ (NestJS)     │◄──►│ (Socket.IO/uWS)  │    │ R2 (presigned)   │
       └──┬───────────┘    └─────────┬────────┘    └──────────────────┘
          │
   ┌──────┴──────────────────────────────────────────────────────┐
   │                                                              │
   ▼                                                              ▼
┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐
│  Auth      │  │ Marketplace│  │   AI       │  │ Messaging  │  │ Payments   │
│  Service   │  │   Service  │  │  Gateway   │  │   Service  │  │ (Stripe)   │
└─────┬──────┘  └─────┬──────┘  └─────┬──────┘  └─────┬──────┘  └─────┬──────┘
      │               │                │                │               │
      └───────────────┴────────────────┴────────────────┴───────────────┘
                                       │
                  ┌────────────────────┼────────────────────┐
                  ▼                    ▼                    ▼
            ┌───────────┐       ┌────────────┐        ┌────────────┐
            │ Postgres  │       │   Redis    │        │   Search   │
            │ (Prisma)  │       │ (cache,    │        │ Meilisearch│
            │           │       │  presence, │        │ + AI rerank│
            │           │       │  queues)   │        │            │
            └───────────┘       └────────────┘        └────────────┘
                                       │
                                       ▼
                              ┌────────────────┐
                              │  Job runners   │
                              │ (BullMQ workers│
                              │  · webhooks ·  │
                              │  · AI batches) │
                              └────────────────┘
```

---

## 2. Frontend (this repository)

- **Next.js 14 App Router** with React Server Components for cached,
  streamed pages and lower TTFB at edge.
- **TypeScript** for end-to-end type safety with the API.
- **TailwindCSS** with a Crafting Table token system: `ink-*`, `neon-*`,
  `glass-*`, plus design components in `src/components/ui`.
- **Framer Motion** for cinematic motion (hero, layout transitions,
  presence, command palette).
- **Zustand** for ephemeral client state (cart, palette, drafts). Server
  state via React Query / RSC fetches once wired to the API.
- **PWA**: installable, offline-friendly product detail & dashboard
  shells. Push notifications via service worker.

---

## 3. Backend services (NestJS modules)

All services share the same Postgres cluster but own non-overlapping
table prefixes and have their own Redis namespaces.

### 3.1 Auth Service
- NextAuth.js + JWT (15min) + refresh (30d, rotated).
- Providers: Google, GitHub, Apple, Magic Link, Passkeys.
- Sessions in Redis (`sess:<sub>`), revocable via key suffix.
- Roles: `user`, `creator`, `verified_creator`, `admin`.
- KYC for verified creators via Stripe Identity.

### 3.2 Marketplace Service
- CRUD for products (digital, physical, service, subscription).
- Listings, variants, inventory, reviews, ratings, auctions.
- Order creation + escrow lifecycle (`pending → funded → released`).
- Commission engine (default 8%, scaling down with creator volume).
- Affiliate links + multi-tier referral attribution.

### 3.3 AI Gateway
- Single internal contract: `POST /v1/ai/run { tool, input, options }`.
- **Providers** behind a strategy interface:
  - OpenAI (text, vision, audio)
  - Anthropic Claude (long context, agents)
  - Google Gemini (multimodal)
  - Stability / Replicate (image, video)
  - Eleven Labs (voice)
- **Routing**: cost+latency optimizer picks provider per tool/tier.
- **Streaming**: SSE → client (RSC `Suspense`) for low-latency tokens.
- **Quotas**: per-plan (Free, Plus, Pro, Studio) + abuse limits in Redis
  (`ratelimit:<userId>:<tool>`).
- **Caching**: hash(prompt+params) → Cloudflare KV for popular outputs.

### 3.4 Messaging Service
- Channels (community), DMs, group chats.
- Backed by Postgres for history + Redis Streams for live fan-out.
- Realtime delivered via WebSocket Gateway (Socket.IO over uWS).
- Files: presigned uploads to S3/R2 with virus scan job.
- AI features: summarize-thread, draft-reply, translate-on-the-fly.

### 3.5 Payments
- Stripe Connect (Express) for creator payouts.
- Escrow via separate balances + manual `transfer.create` on release.
- Subscriptions for `kind: subscription` products.
- 1099 / VAT / GST handled via Stripe Tax.
- Webhooks → BullMQ jobs (idempotent, retry with exponential backoff).

### 3.6 Search
- Meilisearch primary index (products, creators, courses, posts).
- Hybrid retrieval: BM25 + dense embeddings (OpenAI `text-embedding-3`).
- AI re-ranker for top-50 results given the user's query intent.
- Personalization signals: viewed, purchased, followed, saved.

---

## 4. Realtime architecture

```
WebSocket Gateway ──► Redis Pub/Sub ──► Service consumers
                  ◄── Presence (Redis SET, TTL 30s)
                  ◄── Typing (Redis Stream)
                  ◄── Marketplace activity broadcast
```

- One persistent WS connection per tab → multiplexed channels.
- Server-Sent Events for less-bidirectional flows (AI streaming,
  notifications, dashboard tickers).
- Backpressure: per-connection bucket (1000 msg/min), rejected with code
  `4290 RATE_LIMIT`.

---

## 5. Data flow examples

### Buying a digital product
1. User clicks **Buy** on `/marketplace/[slug]`.
2. Web → `POST /api/checkout/sessions` → Stripe Checkout.
3. Stripe webhook → Payments service → `orders.status = paid`.
4. AI Gateway pre-warms personalised "more like this" recs.
5. Marketplace service grants license + signs S3 download URL.
6. Realtime gateway pushes `purchase.completed` to creator dashboard.

### Generating an AI image
1. Web → `POST /api/ai/run { tool: 'ai-image', prompt, params }` (SSE).
2. AI Gateway picks provider, deducts credits, streams tokens/preview.
3. Final assets stored in `assets` table + S3.
4. Output appears in `/dashboard?tab=ai-studio` "Recent" panel.

### A creator verification
1. Dashboard → "Verify" → Stripe Identity flow.
2. Webhook → Auth service → `users.role = verified_creator`.
3. Verified badge appears across platform via cached profile read.

---

## 6. Scaling & reliability

- **Stateless services**, horizontally autoscaled on CPU + WS count.
- **Postgres**: primary + 2 replicas, logical replication for analytics
  (Clickhouse export for dashboard insights).
- **Read-through cache**: Redis with cache-aside (`product:<id>`,
  `user:<id>`) and event-driven invalidation.
- **Queues**: BullMQ for background jobs (emails, payouts, AI batches,
  webhooks, fraud checks).
- **CDN**: all static + signed media via Cloudflare R2 + workers.
- **Edge SSR**: top 3 routes (landing, product, creator profile) edge-
  rendered with stale-while-revalidate of 60s.
- **Observability**: OpenTelemetry → Grafana Tempo (traces), Loki (logs),
  Mimir (metrics). Sentry for client errors. PagerDuty rotation.
- **SLOs**:
  - p95 page TTFB < 250ms (edge)
  - p95 API < 200ms (uncached) / < 25ms (cached)
  - 99.99% uptime monthly

---

## 7. Security

- TLS 1.3 only, HSTS preload.
- All tokens scoped + short-lived; refresh rotation.
- CSRF: SameSite=lax cookies + double-submit token for unsafe verbs.
- Rate limits at edge + per-user buckets.
- Content security: AI-based image/text moderation pipeline.
- Secrets in AWS Secrets Manager / Vercel encrypted env.
- Encrypted at rest (Postgres KMS) + in transit.
- Bug bounty program + quarterly third-party pentest.

---

## 8. Compliance

- **GDPR**: per-user data export + delete jobs.
- **CCPA**: do-not-sell endpoint, recorded preference.
- **PCI**: Stripe-hosted checkout (no card data on our infra).
- **DMCA**: takedown workflow, repeat-offender policy.
- **Tax**: Stripe Tax integration for global VAT/GST.

---

## 9. Why this architecture wins

- One TypeScript schema from DB to UI ⇒ ship features in days, not weeks.
- Provider-agnostic AI gateway ⇒ never locked into one model vendor.
- Realtime by default ⇒ marketplace feels alive (Linear / Discord-grade).
- Edge-first rendering ⇒ fast everywhere on Earth, including mobile.
- Modular services ⇒ each team can scale independently as we grow.

The frontend in this repository is built to drop directly on top of the
above. Component contracts (`src/types`) match the database schema in
`DATABASE_SCHEMA.md` 1:1 by design.
