# LU Frontend — Architecture Guide

## Overview

This project follows a **feature-based architecture** built on Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, and shadcn/ui. The structure is designed to scale cleanly as the codebase grows.

## Directory Structure

```text
src/
├── app/                    # Routing layer (pages, layouts, global styles)
├── components/             # Shared, reusable UI components
│   ├── common/             # App-level components (AppButton, form fields)
│   └── ui/                 # shadcn/ui primitives (auto-generated)
├── features/               # Feature modules (self-contained)
├── types/                  # Shared/global TypeScript type definitions
├── hooks/                  # Shared custom React hooks
├── config/                 # App-level configuration constants
└── lib/                    # Low-level utilities (cn, helpers)
```

## Layer Responsibilities

### `app/`

Pure routing. Contains only Next.js file conventions (`page.tsx`, `layout.tsx`, `globals.css`, etc.). No business logic. Pages import from `features/` and `components/`.

### `components/`

Shared UI that is **not tied to any single feature**.

- **`ui/`** — shadcn/ui primitives. Auto-generated via `npx shadcn add`. Do not edit manually.
- **`common/`** — App-level reusable components built on top of `ui/` (e.g. `AppButton`, form field wrappers). These are generic and feature-agnostic.

### `features/`

The core of the architecture. Each feature is a **self-contained module** with its own components, schemas, constants, and types.

```text
features/<feature-name>/
├── components/         # Feature-specific UI components
├── hooks/              # Feature-specific hooks (if any)
├── constants.ts        # Feature-specific option data / enums
├── schema.ts           # Zod validation schemas
├── types.ts            # Feature-specific TypeScript types (if needed beyond schema inference)
└── index.ts            # Public barrel export (the feature's API)
```

**Rules:**

- Features never import from other features directly. Shared code goes in `components/`, `hooks/`, `types/`, or `lib/`.
- The `index.ts` barrel is the only public entry point. Internal files are implementation details.
- Schemas live here because validation is business logic, not UI.

### `types/`

Shared TypeScript types used across multiple features or components. Named with the `*.types.ts` suffix for clarity.

- `common.types.ts` — Generic UI types (`SelectOption`, `RadioOption`, etc.)

### `hooks/`

Shared custom React hooks used across multiple features. Feature-specific hooks live inside their respective `features/<name>/hooks/` directory.

### `config/`

App-level configuration that may be consumed by layouts, metadata, or multiple features.

- `site.ts` — Site name, description, and other global metadata.

### `lib/`

Low-level, framework-agnostic utilities with **no business logic**.

- `utils.ts` — Tailwind `cn()` merge helper.
- Future: API client wrappers, date formatters, etc.

## Import Conventions

All imports use the `@/` path alias (mapped to `src/`).

```ts
import { AppButton } from "@/components/common";
import { InputField } from "@/components/common/form-fields";
import { OperationalSideEntryForm } from "@/features/operational-side-entry";
import type { SelectOption } from "@/types";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
```

## Adding a New Feature

1. Create `src/features/<feature-name>/`
2. Add the internal structure as needed:

   ```text
   features/my-feature/
   ├── components/
   ├── constants.ts
   ├── schema.ts
   └── index.ts
   ```

3. Export only the public API from `index.ts`.
4. Import the feature in `app/` pages via `@/features/my-feature`.

## Adding a Shared Component

- **shadcn primitive** → `npx shadcn add <component>` (lands in `components/ui/`)
- **App-level wrapper** → Add to `components/common/` and re-export from its `index.ts`.

## Tech Stack

| Layer         | Technology                      |
| ------------- | ------------------------------- |
| Framework     | Next.js 16 (App Router)         |
| UI Library    | React 19                        |
| Language      | TypeScript 5 (strict mode)      |
| Styling       | Tailwind CSS 4 + tw-animate-css |
| Components    | shadcn/ui (base-nova style)     |
| Icons         | Lucide React                    |
| Forms         | React Hook Form + Zod           |
| Theming       | next-themes + CSS variables     |
| Notifications | Sonner                          |
