# ChronicleHub

A multi-author blogging platform I built to learn Django end-to-end. Think Medium — writers publish articles, readers discover stories, everything backed by a Django REST API.

## What this is

ChronicleHub is a hands-on Django learning project. The backend is Django + DRF with JWT auth, Google OAuth via django-allauth, rich-text articles, topic tagging, and author profiles. This repo is the Next.js frontend that consumes that API.

## Tech stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Rich text | Tiptap |
| Auth | JWT + Google OAuth |
| API | Django REST Framework at localhost:8000 |
| Package manager | Bun |

## Features

- Landing page with article grid and topic filters
- Email/password login and registration + Google OAuth
- Onboarding flow (set your name after signup)
- Rich text editor (Tiptap) with topic tagging while drafting
- Publish / unpublish / delete articles
- Author profiles with bio and social links
- Reading progress bar on article pages
- Dark mode toggle
- Gradient avatars seeded from email

## Getting started

### Prerequisites

- Bun (or Node.js 18+)
- The Django backend running at `http://localhost:8000`

### Clone and run

```bash
git clone git@github.com:yash27007/chronicle-hub.git
cd chronicle-hub
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

The Django backend must be running on port 8000 with CORS configured for `http://localhost:3000`.

## Project structure

```
src/
├── app/
│   ├── (auth)/         # Login, register pages
│   ├── (main)/         # Feed, write, article, profile, onboard pages
│   └── auth/callback/  # Google OAuth callback
├── components/
│   ├── editor/         # TipTap editor + prose renderer
│   └── shared/         # Navbar, footer, article card, avatar, etc.
├── context/            # AuthContext (JWT state + profile)
└── lib/                # Axios API client, utilities
```
