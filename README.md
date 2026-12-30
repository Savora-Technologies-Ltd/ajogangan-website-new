# AjoGangan website

Next.js (App Router), TypeScript, Tailwind, GSAP and Three.js. Needs Node 20 or newer.

    npm install
    cp .env.example .env.local
    npm run dev

- **Change wording:** edit `src/content/site.ts`. Lines marked TODO need a decision from the team.
- **Blog:** posts come from Sanity once its project ID is in `src/content/blog.json`, and the site checks for changes every minute. Until then it shows `src/content/articles.ts`. The editor and its guide are in `studio/`.
- **Legal pages:** `src/content/legal.ts`.
- **Forms:** both save to a Google Sheet through the script in `google-sheet/`. Follow `google-sheet/README.md`, then set `FORMS_WEBHOOK_URL` and `FORMS_WEBHOOK_SECRET`. The site reports success only when the script replies `{ "saved": true }`. Until both are set, the forms say the details were not saved.
- **Old addresses:** redirects and removed WordPress demo pages are listed in `next.config.ts`.
- **Hosting:** needs a Node server or a Next.js host (forms, `/download/` and redirects run on the server). `NEXT_PUBLIC_SITE_URL` is read at build time.
- **Spam protection:** hidden field, minimum fill time and a per-server rate limit. Add a limit at the host for heavier protection.
- **Download QR code:** points to `qrLink` in `src/content/site.ts`, a short link managed on appy.to. If that link is deleted or changed there, the code on the site follows it. The Download App button uses `/download/` instead.
- **Security headers:** set in `next.config.ts`. Only the framing, plugin, base address and form rules are enforced. The full script policy is report-only: check the browser console with cookies accepted, add any host that Google Tag Manager needs, then move it to the enforced header.
- **Fonts:** `src/fonts` holds subsets with Latin letters, common punctuation and ₦. Characters outside that set (such as ẹ, ọ, ṣ) fall back to a system font; re-subset the originals from Google Fonts to add them.
- **People:** AI-generated portraits of invented people, cut out into `public/art/people`. They are not customers. The site no longer says so on screen, so never present them as members or in testimonials, and replace the files with photos of real people who agreed in writing (same names: `amaka.webp` 480px plus `amaka-96`, `-160`, `-240` and `-320`; bayo, halima and dayo also need `-tall` 480x720 and `-tall-240` 240x360).
- **Drawn people and cloth pattern:** made by `scripts/draw-art.mjs` into `public/art`. Edit the script and run `node scripts/draw-art.mjs`. The people are invented characters, so do not present them as customers or testimonials.

## Putting it online with Vercel

1. In Vercel choose **Add New > Project** and import the GitHub repository. Vercel detects Next.js; leave the build settings alone.
2. Under **Environment Variables** add `NEXT_PUBLIC_SITE_URL` (`https://ajogangan.com`), `FORMS_WEBHOOK_URL` and `FORMS_WEBHOOK_SECRET`. Redeploy after changing any of them.
3. Test on the temporary `.vercel.app` address: every page, one submission through each form, and both store buttons on a phone. The QR code opens ajogangan.com, so it works only after step 4.
4. When everything is approved, add `ajogangan.com` and `www.ajogangan.com` under **Settings > Domains** and make the one without www the main address. Vercel shows the DNS records to set.

Before changing DNS, back up the WordPress site and write down every current DNS record. Change only the website records (A, AAAA and CNAME for the domain and www). Leave MX and TXT records alone, or company email may stop. Keep the old hosting until the new site has run well for a few weeks: putting the old records back is how to undo the switch.

## Countdown before the launch

Until 12 midnight on 1 January 2027, Nigerian time, `src/proxy.ts` shows the countdown in place of every page. The site then opens by itself: nothing needs publishing. The time is in `src/lib/launch.ts`; the `LAUNCH_AT` environment variable (for example `2027-01-01T00:00:00+01:00`) overrides it and needs a redeploy. Vercel preview copies show the full site, except branches with "countdown" in their name. The forms, `/download/`, the legal pages and all files stay open. After the launch, `src/proxy.ts`, `src/lib/launch.ts`, `src/app/countdown/` `src/components/countdown.tsx`, `src/components/fireworks.tsx`, `src/lib/countdown-sound.ts` and `public/audio/` can be deleted.

The countdown sounds are free to use without credit (CC0). The fireworks are recordings by Freesound authors, taken from the CC0 clips in the `game-sound-effects` npm package. The music was arranged for this site from the CC0 instrument recordings in VSCO 2 Community Edition (`@minicut/music-samples-1` and `-2`).
