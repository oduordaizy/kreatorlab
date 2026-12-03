# Local Brand & Influencer Collaboration Hub: Frontend

The web app for the Hub, a platform that connects local businesses with nano- and micro-influencers and shows which collaborations bring real customers. This repository holds the Next.js frontend. It talks to the Django backend over a REST API.

## Contents

- [What it does](#what-it-does)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Pages and roles](#pages-and-roles)
- [Talking to the backend](#talking-to-the-backend)
- [Design system](#design-system)
- [Testing](#testing)
- [Deployment](#deployment)
- [Working on the project](#working-on-the-project)
- [Roadmap](#roadmap)

## What it does

Three kinds of people use the app:

- **Business owners** (salons, restaurants, boutiques, fitness studios) launch campaigns, review applicants, and see how many people used each creator's code, link, or pass.
- **Creators** browse a local gig feed, apply in one tap, and get their own codes, links, and QR codes.
- **Cashiers** scan customers' passes at the shop so each visit is recorded.

A public landing page explains the product and collects sign-ups for the pilot.

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js (App Router) with TypeScript |
| Styling | Tailwind CSS, with the design tokens below |
| Fonts | Plus Jakarta Sans and Inter, loaded with `next/font` |
| Data fetching | Server components where possible, and a small typed API client in `lib/api.ts` |
| Forms | React Hook Form with Zod validation |
| Testing | Vitest and React Testing Library, with Playwright for end-to-end checks |
| Hosting | Vercel |

These are the defaults for the project. Change this table if you swap anything.

## Getting started

**You will need**

- Node.js 20 or newer and npm
- The backend running locally (see the backend repository), by default at `http://127.0.0.1:8000`

**Steps**

```bash
git clone <your-repo-url> frontend
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app reloads as you edit files.

To try it end to end, start the backend first, register a business account from the sign-up page, and create a campaign.

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values. Never commit `.env.local`.

| Variable | Example | Purpose |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://127.0.0.1:8000/api` | Base URL of the Django API |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Public address of the site, used for links and page metadata |

Anything starting with `NEXT_PUBLIC_` is visible in the browser, so never put secrets in those variables.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Check the code with ESLint |
| `npm run typecheck` | Check TypeScript types |
| `npm test` | Run unit and component tests |
| `npm run test:e2e` | Run end-to-end tests with Playwright |

## Project structure

```
frontend/
├── app/                     Pages and layouts (Next.js App Router)
│   ├── (public)/            Landing page, login, sign-up
│   ├── business/            Business dashboard, campaigns, applicants, results
│   ├── creator/             Gig feed, applications, my offers
│   ├── cashier/             Pass scanning screen
│   ├── api/                 Route handlers (for example, setting the login cookie)
│   ├── layout.tsx           Root layout, fonts, and global styles
│   └── globals.css          Design tokens
├── components/
│   ├── ui/                  Buttons, inputs, cards, badges
│   ├── forms/               Campaign launcher, sign-up, application forms
│   └── layout/              Navigation, page headers, empty states
├── lib/
│   ├── api.ts               Typed client for the backend
│   ├── auth.ts              Reading the session and protecting routes
│   └── format.ts            Dates, numbers, and currency
├── types/                   Shared TypeScript types for API data
├── public/                  Images and icons
└── tests/                   Unit, component, and end-to-end tests
```

Keep a component in the folder of the feature that uses it, and move it to `components/` only once a second feature needs it.

## Pages and roles

| Route | Who can open it | Purpose |
|---|---|---|
| `/` | Everyone | Landing page with waitlist sign-up |
| `/login` | Everyone | Log in with a username or an email |
| `/signup/business`, `/signup/creator` | Everyone | Create an account |
| `/business` | Businesses | Dashboard with campaigns and results |
| `/business/campaigns/new` | Businesses | Campaign launcher |
| `/business/campaigns/[id]` | Businesses | Campaign details, applicant board, and results |
| `/creator` | Creators | Gig feed with filters |
| `/creator/applications` | Creators | My applications and their status |
| `/creator/offers` | Creators | My codes, links, and QR codes |
| `/cashier/scan` | Cashiers | Scan a customer's pass |
| `/creators/[id]`, `/businesses/[id]` | Businesses and creators | Public profile pages |

Route protection happens in `middleware.ts`. A signed-in user who opens a page for another role is redirected to their own home page. This is a convenience only. The backend enforces the real permissions on every request.

## Talking to the backend

The app uses the Django REST API. These are the endpoints available so far:

| Area | Endpoints |
|---|---|
| Accounts | `POST /auth/register/business/`, `POST /auth/register/creator/`, `POST /auth/login/`, `POST /auth/logout/`, `GET` and `PATCH /me/` |
| Cashiers | `GET` and `POST /cashiers/`, `POST /cashiers/{id}/deactivate/`, `POST /cashiers/{id}/reactivate/` |
| Profiles | `GET /creators/{id}/`, `GET /businesses/{id}/` |
| Campaigns | `GET` and `POST /campaigns/`, `PATCH /campaigns/{id}/`, `POST /campaigns/{id}/publish/`, `POST /campaigns/{id}/close/`, `GET /campaigns/{id}/applications/`, `POST /campaigns/{id}/apply/` |
| Applications | `GET /applications/`, `POST /applications/{id}/approve/`, `/reject/`, `/withdraw/` |

**Login.** The backend returns a token when someone logs in or registers. The frontend stores it in an `httpOnly` cookie through a route handler in `app/api/`, so browser scripts can never read it. Server code reads the cookie and sends it as `Authorization: Token <token>`.

**Errors.** The backend returns `{ "detail": "..." }` for most problems and a field-by-field object for form errors. The API client in `lib/api.ts` turns both into one error type that forms can show next to the right field.

**CORS.** If the browser calls the backend directly, the backend must allow `http://localhost:3000` (and your deployed address) in its CORS settings. Calls made from server components or route handlers don't need this.

## Design system

**Colors**

| Token | Value | Use |
|---|---|---|
| `--primary` | `#0F5C5C` | Primary buttons, links, navigation, headings |
| `--accent` | `#FF6B4A` | Badges and key highlights. Use dark text on it |
| `--highlight` | `#FFC145` | Passes, rewards, and redeemed states |
| `--bg` | `#FAF7F2` | Page background |
| `--surface` | `#FFFFFF` | Cards |
| `--ink` | `#1B2B2B` | Main text |
| `--muted` | `#5B6B6B` | Secondary text |
| `--border` | `#E6E0D6` | Borders and dividers |
| `--success` | `#2E9E6B` | Success fills and icons. Use `#1F7A50` for success text |
| `--warning` | `#E8A100` | Warnings |
| `--danger` | `#D64545` | Errors |

**Typography**

- Headings use Plus Jakarta Sans (weights 600 and 700), and body text uses Inter.
- Body text is 16px at minimum. Secondary text is 14px.
- Use the `.num` class (`font-variant-numeric: tabular-nums`) for every number in a table or results view, so digits line up.

**Rules**

- One filled primary button per screen.
- Text and background combinations must keep a contrast ratio of at least 4.5 to 1.
- Design for phones first. Most creators and cashiers will use the app on a phone.
- Write interface text in sentence case, with plain words and no jargon.

## Testing

- **Unit and component tests** (`npm test`) cover forms, validation, and anything with logic, such as formatting results.
- **End-to-end tests** (`npm run test:e2e`) cover the main journeys: sign up, launch a campaign, apply as a creator, approve, and scan a pass.
- Run `npm run lint`, `npm run typecheck`, and `npm test` before every merge. The same checks run automatically on every push.

## Deployment

The app deploys to Vercel.

1. Connect the repository to a Vercel project.
2. Add the environment variables from the table above. Use the staging API address for the staging environment and the production address for production.
3. Every push to a branch gets a preview link. The `main` branch deploys to staging, and a tagged release deploys to production.

Before a release, check that the backend allows the deployed address in its CORS and allowed-hosts settings.

## Working on the project

- **Branches:** `feature/HUB-12-shortlink-screen`, with the Jira ticket key at the start. Replace `HUB` with your project's key.
- **Commits:** start with the ticket key, for example `HUB-12: show creator's link and QR code`.
- **Before merging:** read your own diff once, run the checks, and confirm the change works on the staging site.
- **Accessibility:** every input needs a label, every icon-only button needs an accessible name, and the whole flow must work with a keyboard.

## Roadmap

| Sprint | Frontend focus |
|---|---|
| 1 | Project setup, deployment, and the landing page with waitlist sign-up |
| 2 | Sign-up and login, business dashboard, campaign launcher, creator gig feed |
| 3 | Applicant board and the creator's offers screen |
| 4 | Cashier scan screen and post submission |
| 5 | Campaign results dashboard and profile pages |
| 6 | Production launch and pilot fixes |

Deliverables, payouts, reviews, and social verification screens come in a later phase.