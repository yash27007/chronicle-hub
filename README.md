# ChronicleHub

![ChronicleHub preview](image.png)

A multi-author blog platform I built to learn Django end-to-end. Think Medium — writers publish articles, readers discover stories. The backend is Django + DRF, the frontend is Next.js.

This is a learning project. Every feature was chosen to exercise a specific Django concept: custom user models, signals, ORM relationships, DRF serializers, JWT auth, Google OAuth with django-allauth, and more.

## Tech stack

| Layer | Tech |
|---|---|
| Backend | Django 6, Django REST Framework |
| Auth | django-allauth (email + Google OAuth), simplejwt |
| Database | SQLite (dev) |
| Frontend | Next.js 16, Tailwind CSS v4, shadcn/ui, Tiptap |
| Package managers | uv (Python), Bun (Node) |

## Features

- Email/password signup + Google OAuth
- Onboarding flow after signup
- Write and edit rich-text articles (Tiptap editor)
- Topic tagging, publish / unpublish / delete
- Author profiles with bio and social links
- Public feed filtered by topic
- JWT auth with auto-refresh
- Dark mode

## Project structure

```
chronicle-hub/
├── account/          # Custom User model, JWT + OAuth views
├── article/          # Article & Topic models, DRF viewsets
├── userprofile/      # Profile model, signals
├── config/           # Django settings, URLs
├── frontend/         # Next.js app
│   └── src/
│       ├── app/      # Pages (auth, feed, write, article, profile)
│       ├── components/
│       ├── context/  # AuthContext
│       └── lib/      # Axios API client, utilities
├── manage.py
└── pyproject.toml
```

## Getting started

### Clone

```bash
git clone git@github.com:yash27007/chronicle-hub.git
cd chronicle-hub
```

### Backend

```bash
# Install uv if you don't have it
curl -Ls https://astral.sh/uv/install.sh | sh

# Create virtualenv and install dependencies
uv sync

# Set up environment variables
cp .env.example .env
# Edit .env and add your DJANGO_SECRET_KEY and Google OAuth credentials

# Run migrations
uv run python manage.py migrate

# (Optional) Seed demo data
uv run python manage.py shell < seed.py

# Start the server
uv run python manage.py runserver
```

Backend runs at `http://localhost:8000`.

### Frontend

```bash
cd frontend
bun install
bun dev
```

Frontend runs at `http://localhost:3000`.

### Environment variables

Create a `.env` file in the project root:

```env
DJANGO_SECRET_KEY=your-secret-key-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

## API overview

```
POST   /api/auth/token/           Email/password login → JWT
POST   /api/auth/token/refresh/   Refresh access token
GET    /api/auth/google/init/     Start Google OAuth flow
GET    /api/articles/             List published articles
POST   /api/articles/             Create article (auth)
GET    /api/articles/{slug}/      Single article
PATCH  /api/articles/{slug}/      Edit article (auth)
POST   /api/articles/{slug}/publish/  Publish (auth)
GET    /api/topics/               List topics
GET    /api/profile/              Own profile (auth)
PATCH  /api/profile/              Update profile (auth)
```
