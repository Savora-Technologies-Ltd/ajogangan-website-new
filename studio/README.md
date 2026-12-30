# Blog editor

The form your team uses to write posts for the Insights page. It runs on Sanity, apart from the website.

## Writing a post

1. Sign in, open **Blog post** and press the plus sign.
2. Fill in the title, then press **Generate** beside Web address. Do not change the address after publishing.
3. Add a summary, a date and the article. A cover photo is optional.
4. Press **Publish**. The post reaches the website within a minute or two.

Drafts save by themselves and are never public. To schedule a post, pick a future date and press Publish: it appears on that day. To take a post down, choose **Unpublish** from the menu beside the Publish button.

Only upload photos you have the right to use, and get written permission from anyone recognisable in them.

## Setting up

1. Put the Sanity project ID in `src/content/blog.json`. It is not a secret. Until it is there, the website shows the articles in `src/content/articles.ts`.
2. `npm install`, then `node scripts/export-articles.ts > posts.ndjson` and `npx sanity datasets import posts.ndjson production` to copy the original articles across.
3. `npm run deploy` puts the editor online.

Never put a Sanity token in this repository.
