# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Gym Web Application

### Features
- **Homepage** (`/`): Hero section with "WEAKNESS LEAVES HERE" tagline, CTAs, services teaser, coach teaser
- **Inscription** (`/inscription`): Registration form (name, phone, email, goal) → stored in PostgreSQL
- **Reservation** (`/reservation`): Booking form (name, phone, session type, date, time) → double-booking prevention
- **Coach** (`/coach`): Professional coach profile with experience, certifications, philosophy
- **Services** (`/services`): Personal Training and Group Classes with pricing
- **Contact** (`/contact`): Phone, WhatsApp button, location info
- **Admin** (`/admin`): Password-protected panel (password: `gym2024admin`) with:
  - Stats dashboard
  - Inscriptions & reservations tables
  - Delete entries
  - CSV export

### Database Schema
- `inscriptions`: id, full_name, phone, email (optional), goal, created_at
- `reservations`: id, name, phone, session_type, date, time, created_at

### API Endpoints
- `POST /api/inscriptions` — register new member
- `GET /api/reservations/availability` — check slot availability
- `POST /api/reservations` — book session (prevents double-booking)
- `GET /api/admin/inscriptions?adminPassword=gym2024admin` — list all inscriptions
- `DELETE /api/admin/inscriptions/:id?adminPassword=gym2024admin` — delete inscription
- `GET /api/admin/reservations?adminPassword=gym2024admin` — list all reservations
- `DELETE /api/admin/reservations/:id?adminPassword=gym2024admin` — delete reservation
- `GET /api/admin/stats?adminPassword=gym2024admin` — dashboard statistics

### Design
- Dark theme (near-black backgrounds)
- Red/orange accent colors (#E53E3E)
- Mobile-first responsive
- Gym brand name: IRONFORGE
