# StayHub — Full Responsive Web App

A full-featured property rental platform built with Next.js 14, TypeScript, and Tailwind CSS.
Designed mobile-first with responsive layouts for all screen sizes.

## 🚀 Quick Start

```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

---

## 📱 Responsive Breakpoints

| Screen | Layout |
|--------|--------|
| Mobile (<768px) | Single column, bottom nav bar |
| Tablet (768–1024px) | Top header nav, 2-col grids |
| Desktop (>1024px) | Fixed sidebar, 3-col grids, more spacing |

---

## 📄 Pages

| Route | Description |
|-------|-------------|
| `/login` | Authentication — sign in with validation |
| `/signup` | Registration with password strength indicator |
| `/home` | Hero section, featured listings, quick actions |
| `/listings` | Filterable/searchable listings grid |
| `/place` | Property details, booking form |
| `/add-listing` | Multi-step form to add a listing |
| `/posts` | Community social feed |
| `/reviews` | Star ratings and review submission |
| `/profile` | User profile with tabs |
| `/edit-profile` | Update personal info |
| `/complaints` | Submit a complaint or report |

---

## 🧩 Components

```
components/
  layout/
    Navbar.tsx       — Responsive: sidebar (desktop), top nav (tablet), bottom nav (mobile)
    MainLayout.tsx   — Wrapper that applies correct padding per breakpoint
  cards/
    ListingCard.tsx  — Property card (grid + horizontal variants)
    PostCard.tsx     — Social post with like/bookmark interactions
  ui/
    StarRating.tsx   — Interactive/readonly star rating component
```

---

## 🎨 Design System

- **Primary color**: `brand-600` (#2563eb)
- **Dark accent**: `brand-900` (#1e3a8a)
- **Background**: `slate-50` / `f0f6ff`
- **Radius**: `rounded-2xl`, `rounded-3xl`
- **Shadows**: Custom `shadow-card`, `shadow-card-hover`
- **Typography**: System UI / Segoe UI

### Utility Classes
- `.btn-primary` — Blue filled button
- `.btn-outline` — Blue outlined button
- `.btn-ghost` — Ghost/text button
- `.card` — White card with border + shadow
- `.card-hover` — Adds hover lift effect
- `.input-field` — Styled input/select/textarea
- `.label` — Form label
- `.badge` — Pill badge
- `.page-container` — Centered content with responsive padding
- `.section-title` — Section heading

---

## 🛠 Tech Stack

- **Next.js 14** App Router
- **TypeScript**
- **Tailwind CSS 3** — utility-first, mobile-first
- **Lucide React** — icons
- **Mock data** — fully functional with useState interactions
