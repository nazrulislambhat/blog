# Newsletter setup (M4, Kit)

About 15 minutes. Kit's free plan covers forms, broadcasts and the incentive email the site relies on (check current
limits at kit.com/pricing). The sign-up boxes on fossnoobs.com stay hidden until step 4 is done. Kit's menu names
change now and then; if a label below doesn't match, look for the closest one.

## 1. Account and sending domain
1. Sign up at **kit.com** with the address you want replies to go to.
2. Kit asks for a physical mailing address; it goes in every email footer (anti-spam law). A PO box works.
3. **Settings → Email → Sending domain**: add `fossnoobs.com`. Kit shows a few DNS records. Add each one in
   **Cloudflare → fossnoobs.com → DNS → Records** exactly as shown, with the **proxy off (DNS only)** for CNAMEs.
   Back in Kit, click verify. This stops your emails landing in spam.

## 2. Create the form
1. **Grow → Landing pages & forms → Create new → Form → Inline**, any template (the site uses its own design; only
   the form's id and settings matter). Name it `fossnoobs site`.
2. Form **Settings → General**: after subscribing, **redirect to an external page**:
   `https://fossnoobs.com/newsletter/thanks`
3. Form **Settings → Incentive**: turn on **Send incentive email** (double opt-in). Subject `Your Linux cheat sheet`.
   Set the confirm button's destination to **Download**, and upload
   `brand/assets/08-lead-magnets/fossnoobs-linux-cheat-sheet.pdf` from the repo
   (GitHub → the file → **Download raw file**).
4. Save.

## 3. Find the form ID
Open the form → **Publish / Embed → HTML**. The code contains
`action="https://app.kit.com/forms/1234567/subscriptions"`. The number is the form ID. It isn't secret.

## 4. Switch the sign-up boxes on
github.com/nazrulislambhat/fossnoobs → **Settings → Secrets and variables → Actions → Variables → New repository
variable**: `KIT_FORM_ID` = the number. Then **Actions → Deploy site → Run workflow**.

The form appears at the end of every how-to, on the homepage and at fossnoobs.com/newsletter.

## 5. Test it
1. Subscribe on fossnoobs.com/newsletter with a second address of yours. You should land on the thanks page.
2. Confirm from the email; the PDF should download.
3. In Kit, check the subscriber appears, then delete the test subscriber.

## Every week
Write the issue in Kit (**Send → Broadcasts**). From M8 the pipeline drafts it for you to paste.
