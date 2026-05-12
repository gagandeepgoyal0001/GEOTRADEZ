# Crafting Table

> **Create. Sell. Discover. Build the Future.**
>
> Crafting Table is the world's first AI-powered creator marketplace —
> combining ecommerce, creativity, collaboration, and intelligent tools
> into one ecosystem. Think Shopify × Amazon × Pinterest × Fiverr ×
> Gumroad × Etsy × Discord × Canva AI × ChatGPT, fused into a single
> cinematic, premium product.

This repository is the **production-ready frontend foundation** for
Crafting Table — Next.js 14 + TypeScript + TailwindCSS + Framer Motion —
plus a full architecture spec for the backend, database, AI integration,
auth, payments, and realtime messaging that powers the platform.

---

## What's inside

A complete, navigable, beautifully designed app:

| Route                   | What it is                                                                |
| ----------------------- | ------------------------------------------------------------------------- |
| `/`                     | Cinematic landing — hero, AI showcase, trending, creators, live activity |
| `/discover`             | Pinterest-style infinite, AI-curated masonry feed                         |
| `/marketplace`          | Smart AI search + filters + sort + categories                             |
| `/marketplace/[slug]`   | Premium product detail page (digital, physical, service, subscription)    |
| `/ai-studio`            | All-in-one AI workspace (Image / Video / Code / Voice / Edit / Chat …)    |
| `/community`            | Discord-grade channels, members, voice, presence                          |
| `/messages`             | Real-time DM inbox with presence, files, voice/video                      |
| `/store-builder`        | Drag-and-drop store builder + AI generator + theme system + responsive    |
| `/learn`                | Creator Academy — courses, tracks, AI summaries                           |
| `/dashboard`            | Creator dashboard — earnings chart, KPIs, products, wallet, AI usage      |

A reusable design system:

- Glassmorphism + neon + dark mode primitives (`src/app/globals.css`)
- Aurora animated background (`src/components/ui/AuroraBackground.tsx`)
- Logo, Buttons, Badges, Glass Cards, Conic-border highlight
- Cmd+K command palette (`src/components/layout/CommandPalette.tsx`)
- Sticky animated navbar with active-link layout transitions

A full domain model:

- Strong TypeScript types for products, creators, AI tools, channels, courses
- Mock data layer that mirrors the real production schema (see `docs/`)

A full architecture spec:

- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
- [`docs/DATABASE_SCHEMA.md`](./docs/DATABASE_SCHEMA.md)
- [`docs/API_STRUCTURE.md`](./docs/API_STRUCTURE.md)

---

## Stack

- **Framework**: Next.js 14 (App Router) + React 18 + TypeScript
- **Styling**: TailwindCSS 3 + custom design tokens
- **Motion**: Framer Motion
- **Icons**: lucide-react
- **State**: Zustand (ready to wire up server state)
- **Fonts**: Inter + Space Grotesk
- **Build**: Vercel-ready, edge-friendly

The architecture for the **production backend** (out of scope of this
session, but fully specified in `/docs`) is:

- **Backend**: Node.js + NestJS, REST + GraphQL gateway, WebSockets
- **DB**: PostgreSQL + Prisma + Redis (cache, presence, queues)
- **Search**: Meilisearch / Typesense + AI re-ranker
- **AI**: OpenAI, Anthropic, Gemini, Stable Diffusion, Replicate via a
  unified provider abstraction
- **Realtime**: WebSocket gateway for chats, presence, marketplace activity
- **Payments**: Stripe (Connect for creators, escrow, subscriptions)
- **Storage**: S3-compatible + Cloudflare CDN
- **Auth**: NextAuth (Google, GitHub, Apple, magic link, passkeys) + JWT
- **Infra**: Vercel (web), AWS (services), Cloudflare (edge), Docker

---

## Run it

```bash
# 1. install
npm install

# 2. dev
npm run dev    # http://localhost:3000

# 3. production build
npm run build && npm start
```

> Optional: copy `.env.example` → `.env.local` if you want to wire up
> real providers later.

---

## Folder structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root shell — nav, footer, command palette
│   ├── page.tsx            # Landing
│   ├── globals.css         # Design system base + glassmorphism layer
│   ├── discover/           # Pinterest-style discovery
│   ├── marketplace/        # Marketplace + product detail
│   ├── ai-studio/          # AI workspace (12 tools)
│   ├── community/          # Channels, members, voice
│   ├── messages/           # DM inbox
│   ├── store-builder/      # Drag-and-drop builder + AI
│   ├── learn/              # Creator Academy
│   └── dashboard/          # Creator dashboard
│
├── components/
│   ├── layout/             # Navbar, Footer, CommandPalette
│   ├── ui/                 # GlassCard, Button, Badge, Logo, AuroraBackground
│   └── home/               # Landing-page sections
│
├── lib/
│   ├── data.ts             # Mock data (creators, products, channels, courses)
│   └── utils.ts            # cn(), formatters
│
└── types/
    └── index.ts            # Domain types (Product, Creator, ChatChannel…)

docs/
├── ARCHITECTURE.md         # System + scaling + AI + realtime + payments
├── DATABASE_SCHEMA.md      # Postgres tables, relationships, indexes
└── API_STRUCTURE.md        # REST + GraphQL + WebSocket events
```

---

## What was built (this session)

- ✅ 9 fully designed pages, all wired into navigation
- ✅ Premium design system (glass + neon + aurora + motion)
- ✅ Cmd+K command palette
- ✅ ~50 reusable, themed components
- ✅ Strong domain types + mock data the API can drop into
- ✅ Architecture, DB schema, and API structure documents
- ✅ Build verified, lint-clean

## What's next (production roadmap)

1. Backend bootstrap (NestJS + Prisma + Postgres + Redis)
2. NextAuth integration + sessions + Stripe Connect onboarding
3. Real product CRUD + checkout (Stripe + escrow)
4. WebSocket gateway for realtime chats & marketplace activity
5. AI provider gateway (OpenAI, Anthropic, Replicate, Stability)
6. Search service (Meilisearch + AI re-ranker)
7. Creator verification, fraud-AI, content moderation
8. PWA, push notifications, mobile shell
9. Multi-language + multi-currency + regional pricing
10. Pro analytics + experimentation framework

The frontend in this repo is intentionally architected to slot all of
that in *behind* the existing component contracts.
