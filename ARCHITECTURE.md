# Project Architecture — Devolution '27

This document defines the feature-based folder structure, naming conventions, styling boundaries, and collaboration guidelines for the Devolution '27 Next.js repository.

Read this document together with [DESIGN.md](./DESIGN.md) (visual design system) and [README.md](./README.md) (Bun & Git workflow).

---

## Folder Structure

The target architecture accommodates current and planned event features. **Only create directories for features that are actively being implemented** — do not commit empty directories or placeholder pages.

```text
Devolution-27/
├── app/
│   ├── hackathon/
│   │   ├── register/
│   │   │   └── page.tsx         # /hackathon/register route
│   │   ├── hackathon.css        # Feature-scoped CSS (.hk-root)
│   │   ├── layout.tsx           # Feature layout shell
│   │   └── page.tsx             # /hackathon route
│   ├── job-fair/                # (Planned — do not create until implemented)
│   ├── speaker-session/         # (Planned — do not create until implemented)
│   ├── globals.css              # Tailwind import, Google Sans font, root tokens
│   ├── layout.tsx               # Root HTML layout
│   └── page.tsx                 # / homepage route
├── components/
│   ├── home/                    # Homepage-specific sections & animations
│   ├── hackathon/               # Hackathon-specific components
│   ├── job-fair/                # (Planned — do not create until implemented)
│   ├── speaker-session/         # (Planned — do not create until implemented)
│   ├── layout/                  # Shared layout chrome (e.g., Navbar)
│   └── ui/                      # Reusable, domain-agnostic UI primitives & icons
├── config/
│   ├── home.ts                  # Homepage static content & card configuration
│   ├── hackathon.ts             # Hackathon static content, rules & form config
│   ├── job-fair.ts              # (Planned — do not create until implemented)
│   └── speaker-session.ts       # (Planned — do not create until implemented)
├── lib/                         # Shared pure utilities (e.g., validation.ts)
├── public/
│   ├── assets/                  # Official logos and static images
│   └── fonts/                   # Local variable font files (Google Sans)
├── ARCHITECTURE.md
├── DESIGN.md
├── AGENTS.md
└── README.md
```

---

## Folder Responsibilities

- **`app/`**: Next.js App Router routes, nested layouts, route metadata, and feature-scoped CSS files. Keep pages thin by delegating interactive UI to `components/` and static data to `config/`.
- **`components/home/`**: Components used exclusively by the homepage (`DesktopPreloader`, `ScrollStreamSection`, `SlotRollWord`, `EventStatsSection`).
- **`components/hackathon/`**: Components used exclusively by `/hackathon` routes (`HackathonNavbar`, `HackathonFooter`, `FaqAccordion`, `RegistrationForm`).
- **`components/layout/`**: Shared site chrome reused across multiple features (such as `Navbar`). Components here accept optional props and default cleanly to homepage values so feature pages can customize links without altering `/`.
- **`components/ui/`**: Generic, reusable UI primitives and monochrome icons (`Icons.tsx`) with zero feature-specific copy or state.
- **`config/`**: Typed static event data, copy, schedules, tracks, and feature flags (one lowercase file per feature: `home.ts`, `hackathon.ts`, etc.). Never mix UI components into `config/` or static event copy into `lib/`.
- **`lib/`**: Pure, reusable utility functions (e.g., `validation.ts` for email/phone validation helpers). Keep domain-agnostic and framework-free where possible.
- **`public/`**: Static assets (`assets/`) and self-hosted fonts (`fonts/`). Reuse the official GDG logo PNGs (`/assets/gdg-logo-left.png` and `/assets/gdg-logo-right.png`) rather than duplicating brand marks as inline SVGs.

---

## Naming Conventions

| Category | Convention | Example |
| --- | --- | --- |
| Route folders | `kebab-case` | `app/hackathon/`, `app/job-fair/`, `app/speaker-session/` |
| Feature component folders | `kebab-case` | `components/hackathon/`, `components/job-fair/` |
| React component files | `PascalCase.tsx` | `FaqAccordion.tsx`, `RegistrationForm.tsx`, `Navbar.tsx` |
| Config files | `lowercase` / `kebab-case.ts` | `config/home.ts`, `config/hackathon.ts` |
| Utility files | `kebab-case.ts` | `lib/validation.ts` |
| Feature stylesheets | `<feature>.css` | `app/hackathon/hackathon.css` |
| CSS class prefixes | Short feature prefix | `.hk-*` for Hackathon |

---

## Styling & Design Isolation Rules

1. Follow [DESIGN.md](./DESIGN.md) (GDG MITWPU Editorial Minimal v2.2) across every route:
   - Pure neutral charcoal surfaces (`#090909`, `#111111`, `#141414`, `#181818`).
   - Off-white text `#F3F2EE` and alpha-derived muted/border tokens.
   - `Google Sans` exclusively, sentence case, and `tabular-nums` for dates, times, stats, and indices.
   - Strictly flat architecture — no drop shadows, neon glows, gradients, or floating loops.
   - Brand accent colors (`#4384F3`, `#EA4335`, `#FABB05`, `#236232`, `#F2781B`) contained to the GDG mark, `6px` category dots, focus rings, and isolated status indicators.
2. Put feature-specific CSS inside `app/<feature>/<feature>.css` and scope all selectors beneath a feature root class (e.g., `.hk-root`) so styles cannot leak into teammates' routes.
3. Prefer `overflow-x-clip` instead of `overflow: hidden` on ancestors of sticky elements.

---

## Adding a New Feature (e.g., Job Fair or Speaker Session)

1. Create `app/<feature>/page.tsx`, `app/<feature>/layout.tsx`, and optionally `app/<feature>/<feature>.css`.
2. Add feature-specific components inside `components/<feature>/`.
3. Add typed static event data inside `config/<feature>.ts`.
4. Reuse `components/layout/Navbar.tsx` (via a small feature wrapper if route-aware CTA switching is needed), `components/ui/`, and `lib/` helpers.
5. Do not modify other features' directories or homepage files unless coordinating a shared link or component API update.

---

## Team Collaboration Guidelines

- Follow the personal-branch & Pull Request workflow in [README.md](./README.md).
- Use **Bun** as the package manager (`bun install`, `bun run dev`, `bun run build`) — do not introduce `npm`, `yarn`, or `pnpm` lockfiles.
- Keep commits and PRs scoped to your assigned feature folder whenever possible to avoid merge conflicts.
- Mark unconfirmed event details clearly as `TBA` or `Provisional` in `config/<feature>.ts` rather than inventing placeholder facts.
- Run `bunx tsc --noEmit`, `bun run lint`, and `bun run build` before opening a Pull Request.
