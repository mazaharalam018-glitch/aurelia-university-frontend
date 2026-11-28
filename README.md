# Aurelia University — Full-stack starter

A responsive, editorial university website built with **React + Vite + Tailwind CSS** and a **Django REST Framework API backed by PostgreSQL**. The Student Work/portfolio section has been removed from the homepage and navigation. The site now includes programs, university story and values, campus life and facilities, news/events, student voices, scholarships/career/alumni pathways, admissions and a dark teal/orange footer.

## Frontend setup

Requirements: Node.js 20+ recommended.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The default API base is `http://127.0.0.1:8000/api`. The site can be built with `npm run build`.

## Backend + PostgreSQL setup

Requirements: Python 3.11+ and Docker Desktop (or a PostgreSQL 15+ server).

### 1. Start PostgreSQL

From the project root:

```bash
docker compose up -d db
```

### 2. Install and configure Django

```bash
cd backend
python -m venv .venv
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
copy .env.example .env  # Windows; on macOS/Linux use: cp .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Django API: `http://127.0.0.1:8000/api/health/`  
Admin: `http://127.0.0.1:8000/admin/`

### API routes

- `POST /api/leads/` — validated application enquiry or campus-tour request. `kind` is `application` or `tour`; tour requests require `preferred_date` and `preferred_time`.
- `POST /api/newsletter/` — persist a newsletter subscriber.
- `POST /api/auth/register/` — create an account; password minimum is 12 characters and Django password validators apply.
- `POST /api/auth/token/` — email/password login; returns short-lived JWT access and refresh tokens.
- `POST /api/auth/token/refresh/` — rotate a refresh token.
- `POST /api/auth/logout/` — blacklist a refresh token by posting `{ "refresh": "..." }`.
- `GET /api/auth/me/` — authenticated profile; send `Authorization: Bearer <access-token>`.

Leads and newsletter subscriptions are stored in PostgreSQL and can be reviewed in Django Admin. Email delivery is intentionally not faked: configure a real email provider before claiming that a confirmation email has been sent.

## Security included

- Environment-based secret, database URL, allowed hosts and CORS configuration.
- Django password validators, email normalization and duplicate account protection.
- JWT access tokens expire after 10 minutes; refresh rotation and blacklist enabled.
- Rate limits on login/register, lead submissions and newsletter signup.
- Server-side validation, bounded field lengths, program allow-list, future-date validation and a honeypot field for lead submissions.
- JSON-only API renderer in production, secure cookie defaults, HSTS, HTTPS redirect, nosniff, referrer policy and clickjacking protection when `DEBUG=False`.
- Admin-only access to stored lead records; public API does not expose lead listings.

## Production checklist — do not skip

1. Set `DEBUG=False`, a unique random `DJANGO_SECRET_KEY`, real `ALLOWED_HOSTS`, production `DATABASE_URL`, and exact production CORS/CSRF origins.
2. Serve only behind HTTPS; configure a managed PostgreSQL instance, backups, monitoring and secrets management.
3. Configure transactional email and verified sender/domain; add privacy/consent language and data retention policy.
4. Add CAPTCHA or a WAF if public forms attract abuse, and test rate limits behind the actual reverse proxy.
5. Run `python manage.py check --deploy`, dependency vulnerability checks, accessibility checks and end-to-end tests before launch.
6. JWT refresh tokens are returned in JSON for this starter. For a high-assurance production browser app, prefer an HttpOnly, Secure, SameSite refresh cookie and a CSRF-protected refresh/logout flow rather than storing refresh tokens in browser storage.

## Notes

This is a production-oriented starter, not a claim that the site has been deployed or security-audited. Replace fictional university statistics, testimonials, addresses and event dates with verified institution data. Most editorial photos are loaded from Unsplash and require internet access; the hero artwork is bundled locally.
