# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # start dev server
npm run build        # production build
npm run lint         # ESLint check
npm run lint:fix     # ESLint auto-fix
npm run type-check   # TypeScript check (no emit)
npm run format       # Prettier format all TS/TSX/JSON/MD files
```

Before finalizing any relevant change, run `lint`, `type-check`, and `build` in sequence. If a command fails due to a pre-existing issue, document the command, error, likely cause, and suggested fix.

Run all three explicitly. As of Next.js 16, `next build` no longer runs ESLint — a green build says nothing about lint. There is no CI, so this sequence is the only gate that exists.

ESLint reads `eslint.config.mjs` (flat config) and the scripts invoke the ESLint CLI directly.

## Architecture

Single-page portfolio built with Next.js 16 App Router. There are no API routes or dynamic segments — the entire site is one static page.

**Data layer**: all content (profile info, stack, cases, experience, workflow) lives in [src/data/profile.ts](src/data/profile.ts), as one `SiteContent` object per locale (`pt` and `en`). Editing content means editing this file only, not the section components — and every change must be made in both locales.

**Routes and locales**: two route groups, each with its own root layout (`<html lang>` differs per locale): `src/app/(pt)/` serves `/` and `src/app/(en)/en/` serves `/en`. Both render [src/components/RootDocument.tsx](src/components/RootDocument.tsx) and [src/components/HomePage.tsx](src/components/HomePage.tsx) with a `locale`. Metadata, hreflang alternates and the JSON-LD `Person` come from [src/lib/site.ts](src/lib/site.ts).

**Page composition**: `HomePage` assembles seven section components in order: Hero → About → Stack → Cases → Experience → Workflow → Contact. Each section receives its slice of `SiteContent` as a `content` prop.

**Layout**: [src/components/Layout.tsx](src/components/Layout.tsx) is a client component that owns the mobile menu state. The page must render on the server: only [src/components/ThemeToggle.tsx](src/components/ThemeToggle.tsx) waits for mount (to avoid a theme hydration mismatch). Never put a `!mounted` early return around page content again — it empties the server HTML.

**Component organization**:

- `src/components/sections/` — one file per page section
- `src/components/ui/` — reusable primitives (`Badge`, `SectionHeading`)
- `src/components/*.tsx` — layout-level components (Header, Footer, MobileHeader, HamburguerMenu, Switch, ThemeToggle, RootDocument, HomePage)
- `src/components/index.tsx` — barrel re-export for layout components

**Styling**: Tailwind CSS with a custom `offwhite` background color. Dark mode via `class` strategy. Accent color is terracotta/copper. No CSS Modules or styled-components.

## Content and visual guidelines

- Content exists in Portuguese (pt-BR, `/`) and English (`/en`); keep both in sync.
- Tone: professional, direct, sober — no promotional excess or informal exaggeration.
- Do not mention completed graduation; if education appears, use "Ciência da Computação — graduação incompleta" or omit entirely.
- Professional cases without a public URL (`href`) must stay descriptive — no links, screenshots, internal data, or client details.
- Visual identity: clean, neutral base (graphite / off-white), terracotta accent, good contrast. No busy animations, emoji excess, or generic-template appearance.
- Keep sections well-spaced, text concise, visual hierarchy clear.
- Responsive across mobile, tablet, and desktop. Preserve accessibility and keyboard navigation.
- Avoid adding libraries unless clearly necessary.
