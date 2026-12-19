# CGC International MUN 2027 — 10th Edition

Next.js (App Router) · TypeScript · Tailwind CSS 4 · Motion · Lucide.

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

- Images: see IMAGE-GUIDE.md. Content: `src/data/*`.
- Registrations are saved to `data/registrations.jsonl` (one JSON per line). Export: `node scripts/export-registrations.mjs`.
- **Hosting note:** that file storage works on a VPS/normal Node server. Serverless hosts (Vercel/Netlify) cannot persist files, so replace `save()` in `src/app/api/register/route.ts` with a database or Google Sheets call first. The form only shows success after `save()` succeeds.
- Not provided, so shown as "To be announced": fees, deadline, schedule, Secretariat, sponsors, background guides, accommodation, travel.
