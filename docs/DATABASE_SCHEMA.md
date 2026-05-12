# Crafting Table — Database Schema (PostgreSQL + Prisma)

A normalized, scalable schema for the entire ecosystem. Designed for
millions of users, billions of events. All identifiers are `cuid2` for
uniqueness, sortability, and short URLs.

---

## High-level entities

```
users ─┐
       ├─ creators ─ products ─┬─ product_assets
       │                       ├─ product_variants
       │                       ├─ product_reviews
       │                       └─ product_collections
       ├─ orders ─ order_items ─ licenses
       ├─ subscriptions
       ├─ messages (DMs, channels)
       ├─ ai_runs ─ ai_assets
       ├─ wallet_transactions
       ├─ follows / saves / likes
       └─ notifications
```

---

## Prisma schema (core)

```prisma
// prisma/schema.prisma — abridged.
generator client { provider = "prisma-client-js" }
datasource db    { provider = "postgresql" url = env("DATABASE_URL") }

enum Role { USER CREATOR VERIFIED_CREATOR ADMIN }
enum ProductKind { DIGITAL PHYSICAL SERVICE SUBSCRIPTION }
enum OrderStatus { PENDING FUNDED RELEASED REFUNDED DISPUTED }
enum AssetKind { COVER GALLERY DOWNLOAD AI_GENERATED }

model User {
  id            String   @id @default(cuid())
  email         String   @unique
  handle        String   @unique
  name          String
  avatarUrl     String?
  role          Role     @default(USER)
  locale        String   @default("en")
  currency      String   @default("USD")
  createdAt     DateTime @default(now())
  lastSeenAt    DateTime?

  creator       Creator?
  orders        Order[]
  reviews       ProductReview[]
  follows       Follow[]   @relation("Follower")
  followers     Follow[]   @relation("Followed")
  savedProducts SavedProduct[]
  notifications Notification[]
  aiRuns        AiRun[]
  wallet        Wallet?

  @@index([handle])
  @@index([email])
  @@index([role])
}

model Creator {
  id             String   @id @default(cuid())
  userId         String   @unique
  user           User     @relation(fields: [userId], references: [id])
  bio            String?
  title          String?
  location       String?
  skills         String[]
  badges         String[]
  rating         Float    @default(0)
  followers      Int      @default(0)
  earningsCents  BigInt   @default(0)
  verifiedAt     DateTime?
  stripeAccount  String?  @unique  // Stripe Connect
  storefrontSlug String   @unique

  products       Product[]
  storefront     Storefront?

  @@index([rating])
  @@index([followers])
}

model Storefront {
  id           String   @id @default(cuid())
  creatorId    String   @unique
  creator      Creator  @relation(fields: [creatorId], references: [id])
  themeId      String   @default("aurora")
  blocks       Json     // ordered array of CMS blocks
  domain       String?  @unique // optional vanity domain
  publishedAt  DateTime?
  seoTitle     String?
  seoDesc      String?
}

model Product {
  id           String      @id @default(cuid())
  slug         String      @unique
  creatorId    String
  creator      Creator     @relation(fields: [creatorId], references: [id])
  title        String
  tagline      String
  description  String
  kind         ProductKind
  category     String
  tags         String[]
  priceCents   Int
  compareAtCents Int?
  currency     String      @default("USD")
  coverGradient String?
  trending     Boolean     @default(false)
  featured     Boolean     @default(false)
  aiGenerated  Boolean     @default(false)
  rating       Float       @default(0)
  reviewsCount Int         @default(0)
  salesCount   Int         @default(0)
  createdAt    DateTime    @default(now())

  variants     ProductVariant[]
  assets       ProductAsset[]
  reviews      ProductReview[]

  @@index([category, kind])
  @@index([trending])
  @@index([featured])
  @@index([slug])
  @@index([creatorId])
}

model ProductVariant {
  id        String   @id @default(cuid())
  productId String
  product   Product  @relation(fields: [productId], references: [id])
  name      String
  priceCents Int
  inventory Int?     // null = digital, infinite
  sku       String?
  attrs     Json?
}

model ProductAsset {
  id        String     @id @default(cuid())
  productId String
  product   Product    @relation(fields: [productId], references: [id])
  kind      AssetKind
  url       String
  bytes     BigInt?
  mime      String?
  width     Int?
  height    Int?
}

model ProductReview {
  id        String   @id @default(cuid())
  productId String
  product   Product  @relation(fields: [productId], references: [id])
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  rating    Int
  body      String
  createdAt DateTime @default(now())

  @@unique([productId, userId])
  @@index([productId])
}

model Order {
  id              String      @id @default(cuid())
  userId          String
  user            User        @relation(fields: [userId], references: [id])
  status          OrderStatus @default(PENDING)
  totalCents      Int
  currency        String      @default("USD")
  stripeSessionId String?     @unique
  paidAt          DateTime?
  releasedAt      DateTime?
  createdAt       DateTime    @default(now())

  items           OrderItem[]
  licenses        License[]

  @@index([userId])
  @@index([status])
}

model OrderItem {
  id         String  @id @default(cuid())
  orderId    String
  order      Order   @relation(fields: [orderId], references: [id])
  productId  String
  product    Product @relation(fields: [productId], references: [id])
  variantId  String?
  priceCents Int
  qty        Int     @default(1)
}

model License {
  id        String   @id @default(cuid())
  orderId   String
  order     Order    @relation(fields: [orderId], references: [id])
  productId String
  product   Product  @relation(fields: [productId], references: [id])
  key       String   @unique
  scope     String   @default("personal") // personal | commercial | extended
  expiresAt DateTime?
}

model Subscription {
  id              String   @id @default(cuid())
  userId          String
  productId       String
  stripeSubId     String?  @unique
  status          String   // active | past_due | canceled
  currentPeriodEnd DateTime?
}

// ─── Wallet & payouts ──────────────────────────────────────────────

model Wallet {
  id            String   @id @default(cuid())
  userId        String   @unique
  balanceCents  BigInt   @default(0)
  pendingCents  BigInt   @default(0)
  user          User     @relation(fields: [userId], references: [id])

  transactions  WalletTransaction[]
}

model WalletTransaction {
  id        String   @id @default(cuid())
  walletId  String
  wallet    Wallet   @relation(fields: [walletId], references: [id])
  kind      String   // sale | payout | refund | bonus | fee
  amountCents BigInt
  meta      Json?
  createdAt DateTime @default(now())

  @@index([walletId, createdAt])
}

// ─── Messaging & community ─────────────────────────────────────────

model Channel {
  id        String   @id @default(cuid())
  name      String   @unique
  topic     String?
  category  String   // global | creators | showcase | ai | trade
  members   Int      @default(0)
  createdAt DateTime @default(now())
}

model Message {
  id         String   @id @default(cuid())
  channelId  String?
  threadId   String?  // for DMs
  authorId   String
  body       String
  meta       Json?
  pinned     Boolean  @default(false)
  createdAt  DateTime @default(now())
  reactions  Reaction[]

  @@index([channelId, createdAt])
  @@index([threadId, createdAt])
}

model Reaction {
  id        String   @id @default(cuid())
  messageId String
  emoji     String
  userId    String
  createdAt DateTime @default(now())
  message   Message  @relation(fields: [messageId], references: [id])

  @@unique([messageId, userId, emoji])
}

// ─── AI Studio ─────────────────────────────────────────────────────

model AiRun {
  id         String   @id @default(cuid())
  userId     String
  user       User     @relation(fields: [userId], references: [id])
  tool       String   // ai-image | ai-video | ai-code | ...
  provider   String   // openai | anthropic | replicate | stability
  promptHash String   @index
  input      Json
  output     Json?
  status     String   // queued | running | succeeded | failed
  costCents  Int      @default(0)
  durationMs Int?
  createdAt  DateTime @default(now())
  finishedAt DateTime?

  assets     AiAsset[]

  @@index([userId, createdAt])
  @@index([tool, createdAt])
}

model AiAsset {
  id     String @id @default(cuid())
  runId  String
  run    AiRun  @relation(fields: [runId], references: [id])
  url    String
  kind   String // image | video | audio | code
  meta   Json?
}

// ─── Social graph & saves ──────────────────────────────────────────

model Follow {
  followerId String
  followedId String
  createdAt  DateTime @default(now())
  follower   User     @relation("Follower", fields: [followerId], references: [id])
  followed   User     @relation("Followed", fields: [followedId], references: [id])

  @@id([followerId, followedId])
  @@index([followedId])
}

model SavedProduct {
  userId    String
  productId String
  createdAt DateTime @default(now())
  user      User     @relation(fields: [userId], references: [id])

  @@id([userId, productId])
}

model Notification {
  id        String   @id @default(cuid())
  userId    String
  kind      String
  body      String
  meta      Json?
  readAt    DateTime?
  createdAt DateTime @default(now())
  user      User     @relation(fields: [userId], references: [id])

  @@index([userId, readAt])
}
```

---

## Indexing strategy

| Hot path                                    | Index                                  |
| ------------------------------------------- | -------------------------------------- |
| Product detail by slug                      | `Product.slug` (unique)                |
| Marketplace category browse                 | `Product (category, kind)`             |
| Trending feed                               | `Product.trending`                     |
| Channel timeline                            | `Message (channelId, createdAt)`       |
| Creator dashboard recent activity           | `WalletTransaction (walletId, createdAt)` |
| AI history (per user)                       | `AiRun (userId, createdAt)`            |
| Search re-ranker doc fetch                  | by `id` (clustered PK)                 |

---

## Materialized views (analytics)

- `creator_metrics_daily` — sales, AOV, conversion, refunds, AI runs.
- `product_velocity` — z-score of recent sales vs. historical for trending.
- `category_heat` — feeds Discover ranker.
- `user_taste_vector` — averaged embedding of last 100 interactions.

Refresh every 5 minutes via BullMQ scheduled job; pushed to Redis cache
and Clickhouse for ad-hoc analytics.

---

## Soft-delete & audit

- Common columns on all critical tables:
  - `deleted_at TIMESTAMPTZ` (nullable)
  - `version INT` (optimistic locking)
- Audit log table `audit_events` (append-only, 90-day TTL on hot store,
  archived to S3 thereafter).
