# ChronicleHub — Multi-Author Django Blog & Analytics Portal

## Project Goal

Build a production-grade multi-author blog platform to learn Django end-to-end by doing. Every feature is chosen to exercise a specific Django concept.

## Learning Philosophy

**Claude is a mentor here, not a co-developer.**
- Claude provides code snippets and explains *why* each piece works — you type it yourself.
- Claude never edits project files directly. You write every line.
- When in doubt, check the [Django 6.0 official docs](https://docs.djangoproject.com/en/6.0/) — Claude will always reference them before suggesting code.

---

## Architecture: Hybrid Django + DRF

```
Browser / Next.js
      |
      |  (HTML)              (JSON)
      v                        v
Django Templates          DRF API endpoints
(Writer panel,            (/api/articles/,
 Reader views,             /api/topics/)
 Admin dashboard)
      |                        |
      +----------+-------------+
                 |
           Django ORM
                 |
           PostgreSQL
```

**Phase 1** — Django templates (server-rendered): master the fundamentals.  
**Phase 2** — DRF API layer: expose data for your Next.js frontend.

---

## Feature Roadmap → Django Topic Map

| Feature | Django Concepts Covered |
|---|---|
| Email-based login + Google/Apple OAuth | Custom User Model, `django-allauth` |
| Auto-create Profile on signup | Signals (`post_save`) |
| Article & Topic management | Models, ORM, ForeignKey, ManyToManyField, `slugify` |
| Writer panel (create/edit articles) | ModelForm, CBVs, `LoginRequiredMixin`, CSRF, Template Inheritance |
| Rich text article editor | `django-tiptap` or Quill stored as HTML/JSON in `TextField` |
| Admin analytics dashboard | Admin customization, ORM Aggregations (`Count`, `Sum`, `Avg`) |
| Public API for Next.js | Django REST Framework, Serializers, JWT auth |

---

## Database Schema

```
CustomUser          Article
----------          -------
id (PK)      1──*  id (PK)
email               title
password            slug (auto-generated)
                    content (rich text)
    |               pub_date
    | 1             author_id (FK → CustomUser)
    |                   |
Profile             M2M |
-------             Topic
id (PK)             -----
user_id (FK)        id (PK)
bio                 name
avatar              slug
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Language | Python 3.13 |
| Framework | Django 6.0 |
| Database | PostgreSQL (prod) / SQLite (dev) |
| Auth | `django-allauth` (email + Google + Apple) |
| API | Django REST Framework + `djangorestframework-simplejwt` |
| Rich Text | TBD: `django-tiptap` or Quill.js |
| Package manager | `uv` |

---

## Critical Constraint — Custom User Model First

> **Before running `python manage.py migrate` for the very first time**, `AUTH_USER_MODEL` must be set to your custom user model in `settings.py`. Changing the user model after the first migration is painful and can corrupt the database schema.

**Order of operations:**
1. Create Django project
2. Create `accounts` app with `CustomUser(AbstractUser)` — set email as `USERNAME_FIELD`
3. Set `AUTH_USER_MODEL = 'accounts.CustomUser'` in `settings.py`
4. Only then run `makemigrations` + `migrate`

---

## Build Sequence

1. **Project init** — Django project scaffold, custom user model, first migration
2. **Models** — `Topic`, `Article`, `Profile` + signals
3. **Admin** — register models, custom analytics dashboard
4. **Seed data** — Django shell / management command
5. **Template views** — reader flow (list, detail), writer flow (create, edit)
6. **Auth** — allauth for email/password + Google + Apple OAuth
7. **Rich text** — integrate editor, store and render content
8. **DRF API** — serializers, viewsets, JWT auth
9. **Next.js integration** — consume the API

---

## Reference Links

- Django 6.0 docs: https://docs.djangoproject.com/en/6.0/
- django-allauth docs: https://docs.allauth.org/en/latest/
- DRF docs: https://www.django-rest-framework.org/
- simplejwt docs: https://django-rest-framework-simplejwt.readthedocs.io/
