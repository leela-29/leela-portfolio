# Hosting this site outside Lovable

This is the full source of the portfolio (TanStack Start, React, Tailwind).

## Run it
1. Install Bun (https://bun.sh), then run `bun install`.
2. `bun run dev` starts it locally. `bun run build` makes the production build
   (the default target is Cloudflare Workers; see the Lovable self-hosting guide:
   https://docs.lovable.dev/tips-tricks/deployment-hosting-ownership).

## Pictures
All photos and certificates are in `public/media/`. The files in `src/assets/*.asset.json`
only point at them.

## Contact form
The form saves enquiries to the Lovable Cloud database and emails the Lovable project owner.
Outside Lovable it needs these server-side settings, which are NOT in this folder because
they are private and are not available for export from Lovable Cloud:
- `SUPABASE_SERVICE_ROLE_KEY` (saving enquiries)
- `LOVABLE_API_KEY` (the notification email)
The server also requires `SUPABASE_URL` to connect to the database.
Without these values the rest of the site works, but the form shows "could not be sent".
On Vercel, add all three values in Project Settings → Environment Variables for
Production, then redeploy. Add them to Preview too if you test preview deployments.
To use the form elsewhere, point `src/lib/contact.functions.ts` at your own database and
email service, or remove `<ContactForm />` from `src/components/portfolio/sections.tsx`.

## Editing content
All text, links, projects and certificates are in `src/lib/portfolio-data.ts`.
