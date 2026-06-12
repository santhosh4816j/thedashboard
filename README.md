# Student Dashboard

A simple Next.js (App Router) student dashboard with a dark Bento grid layout, Framer Motion animations, and Supabase data fetching.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and add your Supabase URL + anon key.
3. Create a `courses` table in Supabase:
   - `id` (uuid, primary key)
   - `title` (text)
   - `progress` (integer)
   - `icon_name` (text) — name of a Lucide icon, e.g. `Code2`
   - `created_at` (timestamp)
4. Insert a few sample rows.
5. `npm run dev`

## Architecture notes

- `CoursesList` is an async server component that fetches courses directly from Supabase. If env vars are missing or the query fails, it falls back to sample data so the UI never breaks.
- `loading.tsx` and a `Suspense` boundary show pulsing skeleton cards while data loads.
- Sidebar, tiles, progress bars, and grid stagger animations are client components using Framer Motion (`"use client"`), kept separate from the server-fetching components.
- Animations use only `transform`/`opacity` and spring physics to avoid layout shifts.

## Challenges

- Keeping the server/client split clean: data fetching stays on the server, animation logic stays on the client.
- Handling missing/failed Supabase config gracefully with fallback data.
