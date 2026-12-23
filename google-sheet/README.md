# Connect the website forms to the Google Sheet

About ten minutes, once. Use the Google account that should own the sign-ups, ideally a company one.

**Check its storage first** at https://one.google.com/storage. When an account is full, Google can block new files and edits, and sign-ups would stop saving.

1. Go to https://sheets.new, name the Sheet "AjoGangan website forms", then choose **Extensions > Apps Script**.
2. Delete what is in the editor, paste in all of `Code.gs`, and save.
3. Choose **setup** in the toolbar and press **Run**. Approve the access Google asks for.
4. The log shows a line starting `FORMS_WEBHOOK_SECRET=`. Treat it like a password: put it only in the website's hosting settings.
5. Choose **Deploy > New deployment**, type **Web app**, with **Execute as: Me** and **Who has access: Anyone**. Press **Deploy** and copy the web app URL, which ends in `/exec`.
6. In the website's hosting settings, add `FORMS_WEBHOOK_URL` (that URL) and `FORMS_WEBHOOK_SECRET`, then redeploy the site.
7. Send one test through each form and check that both rows appear.

"Anyone" lets the website reach the script. It does not share the Sheet, and requests without the secret are refused.

If you edit the script later, use **Deploy > Manage deployments > Edit > New version**. A new deployment would change the URL.
The tabs are named "Waitlist" and "Contact messages". If you rename one, the script creates a new tab with the original name.
The Sheet holds personal details, so share it only with people who need them.
