# Blog editor

The form your team uses to write posts for the Insights page. It runs on Sanity, apart from the website.

## Writing a post

1. Sign in at https://ajogangan.sanity.studio, open **Blog post** and press the plus sign.
2. Fill in the title, then press **Generate** beside Web address. Do not change the address after publishing.
3. Add a summary, a date and the article. A cover photo is optional.
4. Press **Publish**. The post reaches the website within a minute or two.

Drafts save by themselves and are never public. To schedule a post, pick a future date and press Publish: it appears on that day. To take a post down, choose **Unpublish** from the menu beside the Publish button.

Only upload photos you have the right to use, and get written permission from anyone recognisable in them.

## Changing the form

The fields are in `post.ts`. After a change, run `npm install` and `npm run deploy` here. Deploying needs a Sanity token with the Deploy Studio permission in `SANITY_AUTH_TOKEN`, or `npx sanity login`.

The project ID in `src/content/blog.json` is not a secret. Never put a token in this repository.
