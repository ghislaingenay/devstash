# 🚀 DevStash Complete Project Specifications

> **The Centralized Developer Knowledge Hub** — One searchable, AI‑enhanced workspace for your code snippets, prompts, docs, and commands.

---

## 📌 1. Executive Summary & Vision

### 1.1 The Problem

Modern software development demands managing an overwhelming volume of fragmented digital assets. Developers waste significant cognitive load and time context-switching because their essential day-to-day resources are scattered across incompatible ecosystems:

- 💾 **Code Snippets:** Stored in local VS Code scratchpads, temporary files, or scattered Notion pages.
- 🤖 **AI Prompts:** Buried deep within conversational histories in ChatGPT, Claude, or proprietary chat windows.
- 📄 **Context Files:** Architectural guidelines (`.md`), configurations (`.json`), or boilerplate layers isolated within individual git repositories.
- 🔗 **Useful Links:** Forgotten in unorganized browser bookmarks or shared Slack/Discord channels.
- 🐚 **Terminal Commands:** Lost in random `.txt` scratch files or terminal histories (`.bash_history`, `.zsh_history`).

This fragmentation creates **knowledge decay, severe friction during onboarding, and broken, inefficient engineering workflows**.

### 1.2 The Solution

**DevStash** is an all-in-one, developer-first SaaS platform designed to centralize, categorize, and supercharge engineering knowledge. Featuring quick-capture tools, markdown rendering, advanced metadata control, and an embedded orchestration layer backed by state-of-the-art LLMs, DevStash turns scattered fragments into a high-leverage organizational asset.

---

## 👥 2. Target User Personas

| Persona                           | Core Needs                                                                                         | Technical Environment                   | Ultimate Value Metric                                              |
| :-------------------------------- | :------------------------------------------------------------------------------------------------- | :-------------------------------------- | :----------------------------------------------------------------- |
| **Everyday Developer** 💻         | Rapid retrieval of utility scripts, config blocks, and shell commands.                             | VS Code, Zsh, Ubuntu/macOS, GitHub.     | Time-to-retrieval reduced to seconds via keyboard shortcuts.       |
| **AI-First Engineer** 🤖          | Centralized storage for multi-shot prompts, system instructions, and structural context baselines. | Cursor, Claude, LLM APIs, Next.js.      | High reliability and uniformity of generated code output.          |
| **Content Creator / Educator** 🎓 | Organizing clear instructional notes, clean code snippets, and reusable asset libraries.           | Markdown, Obsidian, YouTube, Teachable. | Effortless copy-pasting and asset deployment for student tracks.   |
| **Full‑Stack Builder** 🧱         | Managing complex architectural patterns, Docker configurations, and multi-service scripts.         | AWS, Docker, PostgreSQL, TurboRepo.     | Reusability of production-grade boilerplates across microservices. |

---

## ✨ 3. Functional Architecture & Core Features

### 3.1 Polymorphic Item Management

The underlying foundation of DevStash treats all items as data elements containing specialized fields. Native core asset configurations include:

- **Snippet:** Syntax-highlighted code blocks supporting multiple source programming languages with clean copy-to-clipboard functionality.
- **Prompt:** Parameterized strings with user variables designed to easily feed context into Large Language Models.
- **Note:** Rich Markdown documents used for internal system documentation, standard operating procedures (SOPs), or logs.
- **Command:** One-liner terminal utilities (`bash`, `git`, `docker`, `kubectl`) complete with variable placeholder annotations.
- **File / Image:** Arbitrary assets, templates, configurations, or visual diagrams tied directly to specific coding tasks.
- **URL:** Bookmarked documentation references, monitoring links, or API endpoints.

> 🌟 **Pro Feature:** _Custom Item Types._ Advanced users can construct bespoke metadata schemas to fit custom domain data pipelines.

### 3.2 Dynamic Collections

Unlike static file structures, collections in DevStash serve as fluid spaces capable of housing any arrangement of item types simultaneously. A single collection named `"Production Kubernetes Deployment"` can contain deployment YAMLs (Snippets), runbooks (Notes), scaling workflows (Prompts), cluster dashboard URLs (URLs), and kubectl context scripts (Commands).

### 3.3 Ultra-Fast Global Search

A centralized search engine indexing:

- Raw Item Contents & Embedded Code blocks
- Taxonomy Tags & Categories
- Titles, File names, and Multi-line Descriptions
- Item Typings & Syntax Mime-types

### 3.4 Artificial Intelligence Engine

Powered by advanced LLM endpoints (e.g., OpenAI models), DevStash operates as an active, smart collaborator:

- **Auto-Tagging:** Automatically analyzes new entries to generate relevant taxonomy metadata, minimizing manual entry fatigue.
- **Contextual Summaries:** Generates punchy, bulleted overviews of long-form logs, markdown specs, or context schemas.
- **Code Explanation:** Visual, deep-dive structural teardowns of complex legacy scripts or regex logic.
- **Prompt Refinement:** Automatically transforms simple user input phrases into clean, multi-shot system prompts optimized for LLM processing.

---

## 🗄️ 4. Data Model (Production-Grade Prisma Schema)

This relational database layout leverages standard multi-tenant separation, appropriate cascade constraints on deletions, and strategic indexes to guarantee highly performant full-text searches.

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id                   String        @id @default(cuid())
  email                String        @unique
  password             String?
  isPro                Boolean       @default(false)
  stripeCustomerId     String?       @unique
  stripeSubscriptionId String?       @unique
  createdAt            DateTime      @default(now())
  updatedAt            DateTime      @updatedAt

  items                Item[]
  itemTypes            ItemType[]
  collections          Collection[]
  tags                 Tag[]
}

model Item {
  id           String      @id @default(cuid())
  title        String
  contentType  String      // "text" | "file" | "url"
  content      String?     @db.Text // Support for long-form code blocks/prompts
  fileUrl      String?
  fileName     String?
  fileSize     Int?
  url          String?
  description  String?     @db.Text
  isFavorite   Boolean     @default(false)
  isPinned     Boolean     @default(false)
  language     String?     // e.g., "typescript", "bash", "go"
  createdAt    DateTime    @default(now())
  updatedAt    DateTime    @updatedAt

  userId       String
  user         User        @relation(fields: [userId], references: [id], onDelete: Cascade)

  typeId       String
  type         ItemType    @relation(fields: [typeId], references: [id])

  collectionId String?
  collection   Collection? @relation(fields: [collectionId], references: [id], onDelete: SetNull)

  tags         ItemTag[]

  @@index([userId])
  @@index([collectionId])
  @@index([typeId])
}

model ItemType {
  id       String   @id @default(cuid())
  name     String   // e.g., "Snippet", "Prompt", "CustomType"
  icon     String?  // Lucide icon name reference for flexible UI rendering
  color    String?  // Hex string for group badge visualization
  isSystem Boolean  @default(false)

  userId   String?
  user     User?    @relation(fields: [userId], references: [id], onDelete: Cascade)

  items    Item[]

  @@index([userId])
}

model Collection {
  id          String   @id @default(cuid())
  name        String
  description String?  @db.Text
  isFavorite  Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  items       Item[]

  @@index([userId])
}

model Tag {
  id        String    @id @default(cuid())
  name      String    @unique
  userId    String
  user      User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  items     ItemTag[]

  @@index([userId])
}

model ItemTag {
  itemId String
  tagId  String

  item   Item @relation(fields: [itemId], references: [id], onDelete: Cascade)
  tag    Tag  @relation(fields: [tagId], references: [id], onDelete: Cascade)

  @@id([itemId, tagId])
  @@index([itemId])
  @@index([tagId])
}
```

---

## 🛠️ 5. Technical Stack

| Infrastructure Layer              | Tool Selection                                                                    | Core Responsibility                                                              |
| :-------------------------------- | :-------------------------------------------------------------------------------- | :------------------------------------------------------------------------------- |
| **Framework Engine**              | [Next.js (App Router)](https://nextjs.org/)                                       | Multi-page layout parsing, React Server Components, SSR optimization.            |
| **Language System**               | [TypeScript](https://www.typescriptlang.org/)                                     | End-to-end explicit data modeling and contract typing.                           |
| **Primary Database**              | [Neon PostgreSQL](https://neon.tech/)                                             | Serverless cloud relational database layer with integrated pooling.              |
| **Data Lifecycle / ORM**          | [Prisma](https://www.prisma.io/)                                                  | Declarative schema design, data-safe migrations, and query generation.           |
| **State Caching & Rate Limiting** | [Upstash Redis](https://upstash.com/)                                             | Low-latency edge session storage, request throttling, API rate protection.       |
| **Binary Object Storage**         | [Cloudflare R2](https://www.cloudflare.com/products/r2/)                          | S3-compatible, high-performance blob storage with zero egress fees.              |
| **Design / Frontend Layer**       | [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) | Declarative layout engineering, theme tokens, accessible interactive components. |
| **Identity / Guard Routing**      | [Auth.js v5 (NextAuth)](https://authjs.dev/)                                      | Session propagation, GitHub OAuth workflows, and traditional validation.         |
| **AI Synthesis Framework**        | [OpenAI API](https://openai.com/api/)                                             | Payload translation, token parsing, structural metadata inference.               |
| **Log Metrics / Diagnostics**     | [Sentry](https://sentry.io/)                                                      | Production exception profiling and real-time middleware tracking.                |

---

## 💰 6. Monetization & Pricing Models

### 6.1 Feature Tiers

- **Free Forever Tier ($0)**
  - **Usage Constraints:** 50 items maximum, up to 3 individual collections.
  - **Features:** Core text keyword searching, custom text tagging, light image previews, standard dark mode dashboard layout.
- **Pro Workspace Subscription ($8/Month or $72/Year - 25% Annual Discount)**
  - **Usage Constraints:** Unlimited items, unlimited structural collections.
  - **Features:** Comprehensive third-party file uploads, bespoke custom type builders, unlimited access to the integrated AI features suite, full JSON environment exports, early priority access to upcoming IDE tool chains.

### 6.2 Payment Operations

Synced seamlessly via **Stripe Checkout**. Account access state is managed and synchronized in real-time through secure webhook handling endpoints (`/api/webhooks/stripe`) parsing incoming state transitions (`customer.subscription.updated`, `customer.subscription.deleted`).

---

## 📐 7. Architectural Flow Diagrams

### 7.1 Distributed Infrastructure Topology

```mermaid
graph TD;
    Client[Client UI / IDE Extension] <-->|Secure JSON / HTTPS| NextAPI[Next.js App Router API Engines]
    NextAPI -->|Pooled Connection Lifecycle| Postgres[(Neon Serverless Database)]
    NextAPI -->|Signed Pre-Authorized Handshakes| R2[(Cloudflare R2 Object Storage)]
    NextAPI -->|Context Instruction Streams| OpenAI[OpenAI Cognitive Framework]
    NextAPI -->|High-Performance In-Memory Lookups| Redis[(Upstash Distributed Cache)]
```

### 7.2 Secure Identity Matrix

```mermaid
flowchart LR
    User([Developer Identity]) --> AuthUI[Dashboard Gateway UI]
    AuthUI --> NextAuth[Auth.js Middleware Broker]
    NextAuth --> Providers{Identity Provider Verification}
    Providers -->|OAuth Access Key Exchange| GitHub[GitHub Dev API Auth]
    Providers -->|Salted Argon2 Hash Match| Credentials[Secure DB Password Storage]
    GitHub --> Session[Issue Encrypted Session Cookie / JWT]
    Credentials --> Session
    Session --> AppAccess[Activate Secured Route Guard access]
```

### 7.3 Cognitive AI Transformation Loop

```mermaid
flowchart TD
    RawInput[User Uploads Block or Asset File] --> APIEndpoint[/api/items/generate-ai/]
    APIEndpoint --> ContextAsm[Assemble Multi-Shot Structural Prompt Injection]
    ContextAsm --> OpenAI{OpenAI Inference Kernel}
    OpenAI -->|Token Response Streams| Extraction[Sanitize and Parse Response JSON Structure]
    Extraction --> AutoTags[Map Generated Multi-Tags Matrix]
    Extraction --> Summary[Generate Short Documentation Breakdown]
    Extraction --> Optimization[Format Code Block Syntax]
    AutoTags & Summary & Optimization --> DBWrite[Commit updates to PostgreSQL state]
    DBWrite --> WorkspaceUI[Broadcast State Refresh to Server Components]
```

---

## �️ 8. Screenshots

See @context/screenshots.md

---

## 📂 9. Recommended Workspace Directory Architecture

This Next.js layout employs a highly scaleable layout framework grouped into specific operational contexts:

```plaintext
devstash/
├── prisma/
│   ├── migration/             # Incremental database schema version records
│   └── schema.prisma          # Database relational schema blueprints
├── public/                    # Immutable asset files (vectors, branding logos, icons)
├── src/
│   ├── app/                   # Next.js App Router Root Directory
│   │   ├── (auth)/            # Auth Layout Group (Login, Register, Password Reset)
│   │   ├── (dashboard)/       # Core Application Protected Layout Group
│   │   │   ├── collections/   # Collection UI Matrix Spaces
│   │   │   ├── items/         # Asset Creation/Editing CRUD views
│   │   │   └── page.tsx       # Unified Stream Flow Dashboard Entrypoint
│   │   ├── api/               # Serverless Edge-Ready Backend Router Nodes
│   │   │   ├── items/         # Standard item metadata actions
│   │   │   └── webhooks/      # High-security external transactional endpoints (Stripe)
│   │   ├── layout.tsx         # Root Application Layout wrapper
│   │   └── page.tsx           # Product Marketing/Conversion Landing view
│   ├── components/            # Reusable Structural Element modules
│   │   ├── dashboard/         # Collapsible sidebar, query filters, item grid panels
│   │   ├── shared/            # Reusable structural tools (Copy buttons, Inputs, Dropdowns)
│   │   └── ui/                # Automatically scaffolded primitive design blocks (shadcn)
│   ├── hooks/                 # System state lifecycle hooks (useDebounce, useShortcut)
│   ├── lib/                   # Singletons and external API configuration wrapper cores
│   │   ├── ai.ts              # Abstracted structural payloads for OpenAI execution
│   │   ├── db.ts              # Initialized Prisma client wrapper instance
│   │   └── stripe.ts          # Subscription checkout orchestration wrappers
│   └── types/                 # Standard explicit TypeScript interfaces
├── .env.example               # Template file for distributed team environment variables
├── package.json               # Package manifests and deployment runtime commands
└── tsconfig.json              # TypeScript compilation constraints configuration
```

---

## ⚙️ 9. Environment Template Configuration (`.env.example`)

```env
# Core Deployment App Settings
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Database Configuration (Neon Serverless PostgreSQL connection string)
DATABASE_URL="postgresql://<user>:<password>@<host>/devstash?sslmode=require"

# Identity Configuration (Auth.js / NextAuth v5 - Generate secret using 'npx auth secret')
AUTH_SECRET="your_nextauth_jwt_encryption_secret_key"
AUTH_GITHUB_ID="your_github_oauth_client_id"
AUTH_GITHUB_SECRET="your_github_oauth_client_secret"

# Monetization Configuration (Stripe API Processing Keys)
STRIPE_API_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PRO_PRICE_ID="price_..."

# Object File Storage Configuration (Cloudflare R2 Bucket Framework)
R2_ACCOUNT_ID="your_cloudflare_account_id"
R2_ACCESS_KEY_ID="your_r2_access_key_id"
R2_SECRET_ACCESS_KEY="your_r2_secret_access_key"
R2_BUCKET_NAME="devstash-assets-prod"

# Cognitive AI Kernel Integration (OpenAI Secret Workspace Token)
OPENAI_API_KEY="sk-proj-..."

# In-Memory Cache Optimization Framework (Upstash Redis URL Connection)
REDIS_URL="redis://..."
```

---

## 🧭 10. Development Workflow & Engineering Roadmap

### 🏁 Phase 1: MVP Infrastructure & Core CRUD Flow

- [ ] Initialize repository space, configure TSConfig constraints, and link the database layer using Prisma Client setups.
- [ ] Code secure GitHub OAuth login loops backed by functional Auth.js router configurations.
- [ ] Wire foundational backend routes supporting creation, deletion, and updates for `Snippet` and `Note` variants.
- [ ] Deploy the global interface framework displaying responsive, dark-mode-first sidebar navigation panels.
- [ ] Implement instantaneous full-text user search queries over local indexed states.

### 🚀 Phase 2: Pro Optimization Ecosystem

- [ ] Establish secure Cloudflare R2 binary integrations using signed upload URLs for `File` and `Image` categories.
- [ ] Implement asynchronous background processing workflows for OpenAI auto-tag and format execution.
- [ ] Integrate Stripe payment forms, and code resilient processing blocks for automated webhook ingestion.
- [ ] Build user workspace snapshot tools to export all database states into portable `.zip`/`.json` archives.

### 🔮 Phase 3: Ubiquitous IDE Integration Matrix

- [ ] Refactor the application layer to support collaborative workspace shares and access permissions for teams.
- [ ] Engineer a dedicated Chrome/Firefox web extension for instantaneous documentation context clipping.
- [ ] Architect and distribute the official **DevStash VS Code Extension**, allowing developers to query or commit snippets via command palettes without ever leaving their code editor.
- [ ] Roll out a headless cross-platform developer CLI tool (`stash push "docker compose up -d"`).

---

## 📌 11. Current Status & Next Execution Items

- **Current Milestone:** 🗺️ Architectural Planning & High-Fidelity Schema Definition Complete.
- **Immediate Next Step:** Initialize standard project templates, run initial Prisma db pushes, and configure multi-provider OAuth access configurations inside the staging workspace.

---

### 🛠️ DevStash — Store Smarter. Build Faster.
