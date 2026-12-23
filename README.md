# AjoGangan website

Next.js (App Router), TypeScript, Tailwind, GSAP and Three.js. Needs Node 20 or newer.

    npm install
    cp .env.example .env.local
    npm run dev

- **Change wording:** edit `src/content/site.ts`. Lines marked TODO need a decision from the team.
- **Articles and legal pages:** `src/content/articles.ts` and `src/content/legal.ts`. An article's `slug` is its address.
- **Forms:** both save to a Google Sheet through the script in `google-sheet/`. Follow `google-sheet/README.md`, then set `FORMS_WEBHOOK_URL` and `FORMS_WEBHOOK_SECRET`. The site reports success only when the script replies `{ "saved": true }`. Until both are set, the forms say the details were not saved.
- **Old addresses:** redirects and removed WordPress demo pages are listed in `next.config.ts`.
- **Hosting:** needs a Node server or a Next.js host (forms, `/download/` and redirects run on the server). `NEXT_PUBLIC_SITE_URL` is read at build time.
- **Spam protection:** hidden field, minimum fill time and a per-server rate limit. Add a limit at the host for heavier protection.
- **Download QR code:** points to `/download/` on `NEXT_PUBLIC_SITE_URL`, which sends phones to the right store. It works once this site is live at that address.
- **Fonts:** `src/fonts` holds subsets with Latin letters, common punctuation and ₦. Characters outside that set (such as ẹ, ọ, ṣ) fall back to a system font; re-subset the originals from Google Fonts to add them.
- **Hero stills:** `public/hero` are frames of the 3D scene. Re-export them if `ajo-circle-scene.ts` changes.
- **Hero 3D:** skipped with reduced motion, data saver, slow connections, 4 GB of memory or less, 4 cores or fewer, or no hardware WebGL. To preview it anyway, run `localStorage.setItem("hero-3d", "force")` in the console and reload.

## Putting it online with Vercel

1. In Vercel choose **Add New > Project** and import the GitHub repository. Vercel detects Next.js; leave the build settings alone.
2. Under **Environment Variables** add `NEXT_PUBLIC_SITE_URL` (`https://ajogangan.com`), `FORMS_WEBHOOK_URL` and `FORMS_WEBHOOK_SECRET`. Redeploy after changing any of them.
3. Test on the temporary `.vercel.app` address: every page, one submission through each form, and both store buttons on a phone. The QR code opens ajogangan.com, so it works only after step 4.
4. When everything is approved, add `ajogangan.com` and `www.ajogangan.com` under **Settings > Domains** and make the one without www the main address. Vercel shows the DNS records to set.

Before changing DNS, back up the WordPress site and write down every current DNS record. Change only the website records (A, AAAA and CNAME for the domain and www). Leave MX and TXT records alone, or company email may stop. Keep the old hosting until the new site has run well for a few weeks: putting the old records back is how to undo the switch.
