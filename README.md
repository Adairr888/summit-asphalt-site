# Summit Asphalt website

Astro static site served by a Cloudflare Worker (`worker/index.js`), which also handles
lead submissions from the quiz and contact form at `POST /api/lead`.

Pages: `/`, `/services`, `/about`, `/contact`, `/quiz`, `/privacy`, plus a 404 page.

## How it deploys

`wrangler.jsonc` deploys to a **new** Worker named `summit-asphalt-v2`. The live
`summit-asphalt-worker` is not touched. Test on the `*.workers.dev` preview URL, then
move the `summit-asphalt.com` domain over when it's approved. To roll back, point the
domain back at `summit-asphalt-worker`.

### One-time Cloudflare setup
1. Cloudflare dashboard → **Workers & Pages → Create → Import a repository** →
   pick `Adairr888/summit-asphalt-site`.
2. Build command: `npm run build` · Deploy command: `npx wrangler deploy`.
3. Production branch: `main`. Pushes to other branches (like `redesign`) get preview URLs.

### Lead delivery (email)
Leads are emailed through [Resend](https://resend.com) (free tier is plenty).
1. Sign up at resend.com **with the email address that should receive leads**.
2. Create an API key.
3. In the Worker → **Settings → Variables and Secrets**, add a secret `RESEND_API_KEY`.
4. Set the variable `LEAD_TO_EMAIL` to that same address (default in `wrangler.jsonc`
   is `info@summit-asphalt.com`).

With the default sender `onboarding@resend.dev`, Resend only delivers to the address on
your Resend account. To send to any address (or several), verify `summit-asphalt.com` in
Resend (adds a few DNS records; does not change your email inbox), then set
`LEAD_FROM_EMAIL` to something like `Summit Website <leads@summit-asphalt.com>`.

### Lead delivery (Trello, optional)
Add these secrets and every lead also becomes a card at the top of a Trello list:
- `TRELLO_KEY` and `TRELLO_TOKEN`: from https://trello.com/power-ups/admin (create a
  Power-Up, generate an API key, then a token).
- `TRELLO_LIST_ID`: open the board, add `.json` to its URL, find the list by name and
  copy its `id`.

If email and Trello both fail, the visitor sees an error asking them to call.

## Editing content
- Reviews: `src/pages/index.astro`, the `reviews` array. The section stays hidden until it has entries.
- Services and FAQ: `src/pages/services.astro`.
- Quiz questions and recommendations: `src/pages/quiz.astro`.
- Colors and fonts: `src/styles/global.css` (`:root` variables).
- Photos: `public/images/`.

## Local development
```
npm install
npm run dev          # site only, at localhost:4321
npm run build && npx wrangler dev   # site + /api/lead (put secrets in .dev.vars)
```
