# KreatorLab
 
**A local brand and influencer collaboration hub for Nairobi.**
 
KreatorLab connects local businesses (cafes, boutiques, restaurants, fitness studios) with nano- and micro-influencers (1,000 to 20,000 followers). Brands launch campaigns in minutes, creators apply with one tap, and every post is tied to real-world results through promo codes, trackable links, and in-store redemptions.
 
---
 
## Table of Contents
 
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Daily Workflow](#daily-workflow)
- [Data Model Overview](#data-model-overview)
- [Roadmap](#roadmap)
- [Design System](#design-system)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
---
 
## Features
 
### Business portal
- **Quick campaign launcher:** create a campaign in under 2 minutes (goal, compensation type, location, content guidelines).
- **Applicant Kanban pipeline:** review creators across Applied, Shortlisted, Accepted, and Completed.
- **ROI analytics:** clicks, promo code usage, verified redemptions, and revenue against campaign spend.
### Creator portal
- **Local gig feed:** browse paid and barter collaborations in your city.
- **One-tap application:** apply using your verified profile and media kit.
- **Deliverable and earnings tracker:** deadlines, approval status, and M-Pesa payout tracking.
### Trust and verification
- Creator verification (manual review first, Meta and TikTok OAuth later).
- Audience geography checks to confirm followers are in the target market.
- Engagement rate filtering to flag fake or low-quality audiences.
- Performance rating based on delivery reliability and verified redemptions.
### Offline-to-online attribution
- **Unique promo codes** per creator (for example `BREWHAUS_AMINA10`).
- **Trackable short links and QR codes** for bios, stories, and video overlays.
- **Flash Pass / VIP vouchers** scanned by cashiers to log confirmed foot traffic.
### Content performance
- Creators submit live post URLs; brands approve them.
- Periodic metric snapshots (views, likes, comments, shares).
- Unified view of post performance next to actual sales driven.
---
 
## Tech Stack
 
| Layer | Technology |
|---|---|
| Frontend | Next.js (App Router), React, TypeScript, Tailwind CSS |
| Backend | Django, Django REST Framework |
| Auth | JWT via `djangorestframework-simplejwt` |
| Database | SQLite (development), PostgreSQL (production) |
| Payments | M-Pesa (Safaricom Daraja API), planned |
| Other | `django-cors-headers`, Pillow (image uploads) |
 
---
 
## Project Structure
 
```
kreatorlab/
├── backend/                 # Django API
│   ├── config/              # Project settings and root URLs
│   ├── accounts/            # Custom user model and roles (brand / influencer)
│   ├── profiles/            # BrandProfile, InfluencerProfile
│   ├── campaigns/           # Campaign, Application
│   ├── tracking/            # PromoCode, ShortLink, Redemption
│   ├── content/             # PostSubmission, MetricSnapshot
│   ├── payouts/             # Payout (M-Pesa)
│   ├── manage.py
│   └── requirements.txt
├── frontend/                # Next.js app
│   └── src/
│       ├── app/             # Routes (login, register, campaigns, dashboards)
│       ├── components/      # Navbar and shared UI (Button, Card, StatusBadge)
│       └── lib/             # API helper
├── .gitignore
└── README.md
```
 
---
 
## Getting Started
 
### Prerequisites
 
- [Python 3.12+](https://www.python.org/downloads/) (tick **Add python.exe to PATH** and **pip** during install)
- [Node.js 20+](https://nodejs.org/) and npm
- [Git](https://git-scm.com/)
The commands below use Git Bash on Windows. On macOS or Linux, replace `source venv/Scripts/activate` with `source venv/bin/activate`.
 
### 1. Clone the repository
 
```bash
git clone https://github.com/oduordaizy/kreatorlab.git
cd kreatorlab
```
 
### 2. Set up the backend
 
```bash
cd backend
python -m venv venv
source venv/Scripts/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
 
The API runs at http://127.0.0.1:8000 and the admin at http://127.0.0.1:8000/admin.
 
> If `python -m venv venv` fails at the `ensurepip` step, see [Troubleshooting](#troubleshooting).
 
### 3. Set up the frontend
 
Open a second terminal:
 
```bash
cd frontend
npm install
npm run dev
```
 
The app runs at http://localhost:3000.
 
---
 
## Environment Variables
 
**`frontend/.env.local`**
 
```
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```
 
Never commit `.env` or `.env.local` files. Restart `npm run dev` after changing them.
 
The Django settings currently allow CORS from `http://localhost:3000`. Update `CORS_ALLOWED_ORIGINS` in `backend/config/settings.py` when you deploy.
 
---
 
## Daily Workflow
 
Keep two terminals open:
 
| Terminal | Commands |
|---|---|
| Backend | `cd backend` then `source venv/Scripts/activate` then `python manage.py runserver` |
| Frontend | `cd frontend` then `npm run dev` |
 
After changing any Django model:
 
```bash
python manage.py makemigrations
python manage.py migrate
```
 
After installing a new Python package:
 
```bash
pip freeze > requirements.txt
```
 
---
 
## Data Model Overview
 
```
User (role: brand | influencer)
 ├── BrandProfile ──< Campaign ──< Application >── InfluencerProfile
 └── InfluencerProfile
 
Application ──┬── PromoCode (one per accepted creator)
              ├──< ShortLink
              ├──< Redemption (promo code or flash pass)
              ├──< PostSubmission ──< MetricSnapshot
              └──< Payout
```
 
**Application statuses:** applied, shortlisted, accepted, rejected, completed.
**Campaign compensation types:** product gifting, barter, cash per conversion.
 
---
 
## Roadmap
 
**Phase 1: Working core**
- [x] Project structure (Django backend, Next.js frontend)
- [x] Core data models
- [ ] Authentication with roles (JWT)
- [ ] Brand and creator profiles
- [ ] Campaign launcher and creator gig feed (city and niche filters)
- [ ] Applications and Kanban pipeline
**Phase 2: Attribution**
- [ ] Auto-generated promo codes per accepted creator
- [ ] Short links with click tracking and QR codes
- [ ] Cashier page to log redemptions
- [ ] Brand ROI dashboard
**Phase 3: Content and payouts**
- [ ] Post URL submission and brand approval
- [ ] Earnings tracker
- [ ] M-Pesa payouts (Daraja API)
**Phase 4: Trust and automation**
- [ ] Manual creator verification workflow
- [ ] Meta and TikTok OAuth
- [ ] Automated engagement rate and trust score
- [ ] Flash Pass (QR scan web app)
---
 
## Design System
 
The UI uses a teal and orange palette defined in `frontend/src/app/globals.css`.
 
| Role | Colour | Hex |
|---|---|---|
| Primary | Deep Teal | `#0F766E` |
| Primary dark | Night Teal | `#0B544F` |
| Primary light | Mist | `#CCFBF1` |
| Accent | Sunset Orange | `#F97316` |
| Highlight | Marigold | `#FBBF24` |
| Background | Warm Cream | `#FFF9F2` |
| Border | Sand | `#E8DFD2` |
| Text | Ink | `#1C1917` |
 
Use teal for trust features (verification, ROI) and orange for action features (apply, launch, redeem). Always pair status colours with a text label or icon.
 
---
 
## Troubleshooting
 
**`python -m venv venv` fails with an `ensurepip` error (Windows)**
 
Create the venv without pip, then add it manually:
 
```bash
python -m venv venv --without-pip
./venv/Scripts/python.exe -m ensurepip --upgrade --default-pip
source venv/Scripts/activate
```
 
**`ModuleNotFoundError: No module named 'django'`**
 
The packages are not installed in the active venv. Confirm `which python` points inside `backend/venv`, then run `python -m pip install -r requirements.txt`.
 
**`git credential reject` says "missing host field"**
 
It reads input from stdin. Use:
 
```bash
printf "protocol=https\nhost=github.com\n\n" | git credential reject
```
 
**Custom user model errors on `migrate`**
 
`AUTH_USER_MODEL = "accounts.User"` must be set before the first migration. If you migrated too early, delete `db.sqlite3` and the migration files, then run `makemigrations` and `migrate` again.
 
---
 
## Contributing
 
1. Create a branch: `git checkout -b feature/your-feature`
2. Commit your changes: `git commit -m "Add your feature"`
3. Push the branch: `git push origin feature/your-feature`
4. Open a pull request
---
 
## Author
 
Daisy Oduor ([@oduordaizy](https://github.com/oduordaizy)