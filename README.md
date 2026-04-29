# Drashti Hydration Tracker

Production-style React + Supabase hydration tracker with login, database history, streaks, weekly insights, hidden personal details, and Netlify-ready deployment.

## Features

- Attractive login and signup page
- Supabase email/password authentication
- Daily water log saved in database
- Row Level Security so each user can access only their own records
- Daily target: 1.5 tumblers = 1.8 L
- Bonus target: 2 tumblers = 2.4 L
- Mood and private daily note
- Weekly insights
- History page
- CSV export
- Mobile-first design for Google Pixel 8

## Setup

1. Create a Supabase project.
2. Go to SQL Editor and run `supabase.sql`.
3. Go to Authentication > Providers and enable Email provider.
4. Copy `.env.example` to `.env`.
5. Add your Supabase URL and anon key.

```bash
npm install
npm run dev
```

## Netlify deploy

Build command:

```bash
npm run build
```

Publish directory:

```bash
dist
```

Add these environment variables in Netlify:

```text
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

## Notes

- Age and weight are not displayed in the UI.
- Supabase anon key is safe to use in browser when RLS policies are correctly enabled.
- Do not put service role keys in frontend code.


## Admin dashboard setup

1. Run `supabase.sql`.
2. Open `supabase-admin.sql`.
3. Replace `your_admin_email@gmail.com` with your email.
4. Run `supabase-admin.sql` in Supabase SQL Editor.
5. Add this in `.env`:

```env
VITE_ADMIN_EMAIL=your_admin_email@gmail.com
```

Only this email will see the Admin tab.
