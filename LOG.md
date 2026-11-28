# Small Odd Web gallery preview

Mason, Saturday, Nov 28, 2026, America/Chicago. Dash order 9:36 AM CT, v2 notes later the same morning. Due Sun 11/29 6 PM CT. Preview only. No DNS, no custom domain, no purchase, no messages, no new accounts.

## What this is

A noindex GitHub Pages preview of a curator gallery of sites @smalloddweb has already posted. Other people's sites lead. Our own sites are held until they can appear as at most one of every six cards, and never first. Host: evanmack45.github.io/small-odd-web-preview/.

## Items included (1), newest first

1. The Crawler Zoo. Posted Saturday, Nov 28, 2026, 10:31 AM CT (X `created_at` 2026-11-28T16:31:28Z; the curation log row says 10:32 AM CT). https://x.com/i/status/2126715608280821798. Link out: https://crawlerzoo.com/. Hook is the posted text, which matches the queue hook. Credit: Khalil Henry, linked to the LinkedIn post named below. Shot: desktop uses `shots/crawler-zoo.png` from the curation folder; phone hero is a live 390×520 capture from later on Nov 28 (the live gate count differs from the Friday shot).

## Posted but not shown

- Clever Dates, most common birthday, Friday, Nov 27, 2026, 8:17 AM CT, and a 8:18 AM CT reply in the same thread (not a second card). Ours. Held: never first, and one third-party card is not enough for the 1-in-6 cap.
- Total Monthly Pricing, Friday, Nov 27, 2026, 7:21 AM CT. Ours. Held for the same cap. Dropped from the top of this preview.

## Skipped, and why

Every remaining item in `queue.md` and `queue-31-60.md`, and every `posts-ready.md` draft, is skipped because it has not been posted yet. The live @smalloddweb account had 4 posts when this was built (the two ours posts, the Crawler Zoo post, and the Clever Dates reply).

## Credit source (verified Sat Nov 28, 2026, 11:31 AM CT)

Fetched https://www.linkedin.com/posts/khalil-henry-6b584b32_ever-wondered-how-many-bots-visit-your-website-activity-7512263385359675392-Pb1T (it was not walled). The post is under the name Khalil Henry and reads, in the first person: "Ever wondered how many bots visit your website? I built a site that counts them, names them and puts them in a zoo. Fake Googlebots go to the Trap Room. Bots that ignore robots.txt fall into an endless labyrinth, and you can watch them live. Yes, vibe-coded. https://crawlerzoo.com" I also fetched https://moltbook.com/u/crawlerzookeeper, which lists "Human Owner Khalil Henry." I did not use a handle for the credit. The card credit is plain "Khalil Henry" linked to that LinkedIn post. Dash's curation files were not changed.

## Removal line and contact

The footer has the visible line: "Made this? Want it removed or credited differently?" followed by a mailto to hello@cleverdates.com. Dash confirmed that address at 11:03 AM CT on Sat Nov 28, 2026.

## Open Graph

1200×630 `img/og.jpg` (114,521 bytes, under 300KB): a composition of the posted Crawler Zoo card shot plus a Small Odd Web bar. Tags: og:title, og:description, og:image, og:image:width, og:image:height, og:type, twitter:card=`summary_large_image`, twitter:title, twitter:description, twitter:image. `og:url` is https://cleverdates.com/small-odd-web/ , with an HTML comment that this preview stays on github.io.

## Sign-up

The form is below the first card (and below both folds). Headline is "Five small, odd sites, once a week." Email field (`email_address`), label (48px), 48px "Get the list" button, and a hidden `referrer` field set to the page URL plus `?ref=` (default `direct`). `SIGNUP_ENDPOINT` is https://app.kit.com/forms/10255637/subscriptions (Kit Free, owner: Dash, list address: hello@cleverdates.com). The form uses our markup and a fetch/XHR submit; thank-you copy is "Check your email to confirm." because double opt-in is on. If Kit returns `status: "quarantined"`, the page follows the guard URL instead of showing that thank-you. A line under the button says "You may get a quick I'm-not-a-robot check." Dash confirmed a normal-browser signup (hello+test3@, ?ref=test3) worked after one reCAPTCHA; Kit stored the Referrer and listed the subscriber as Unconfirmed on the form "Small Odd Web weekly". test1 and test2 never landed because this box was flagged. Do not submit the form from the box again. Full test result is in `/workspace/mason/small-odd-web-signup.md`.

A Vale alert remains on the posted hook ("fall into a trap of infinite doors"). That wording is the post and the queue hook, so it was left as written.

## Live verify

Preview URL: https://evanmack45.github.io/small-odd-web-preview/
Repo: https://github.com/evanmack45/small-odd-web-preview
Recut commit: 72f136120f545a5b3f6ec3fb0224bece5361b0ab (Shears CUT of ea58cba). This log is a follow-up commit on main.
Pages: main, path /, no CNAME. Build was `built 72f1361`. Live index.html is byte-identical to the repo. No form submissions were made from the box on this pass.

Shears QUALITY-BAR v1.3.1 letter-word method (the evaluate in `/workspace/shears/gate-1128-sow2.js`, regex `[A-Za-z][A-Za-z'’-]*` on in-fold h1–h6, p, figcaption). Runner wrote mason paths only and did not overwrite Shears's cut shots.
- 390: fold prose 35 (h1 3 + lede 4 + hook 28). Hero 0.616114. tapsFail 0. Signup top 990.2, below the 844 fold.
- 1280: fold prose 35 (same three bits). Hero 0.6. tapsFail 0. Signup top 956.8, below the 800 fold.
The hook is unchanged. The lede is "Already posted, newest first." (4 letter-words). "Newest first." was not needed. JSON: `/workspace/mason/scan-pass-qa/sow-preview-cut-ea58cba/shears-v1.3.1.json`.

Official measure.js on the live URL (secondary, not the CUT bar):
- 390: total 138, fold 44, screens 1.9, words/screen 73
- 1280: total 138, fold 44, screens 1.8, words/screen 77
JSON: `/workspace/mason/scan-pass-qa/sow-preview-cut-ea58cba/official-measure-live.json`.

Looked-at fold shots (390×844 and 1280×800):
- /workspace/mason/scan-pass-shots/order-sow/cut-390.png
- /workspace/mason/scan-pass-shots/order-sow/cut-1280.png
Form-area shots (no submit):
- /workspace/mason/scan-pass-shots/order-sow/cut-390-form.png
- /workspace/mason/scan-pass-shots/order-sow/cut-1280-form.png

visual-qa-gate: PASS (no P0). Out: /workspace/mason/scan-pass-qa/sow-preview-cut-ea58cba-gate/. First invocation used `--url` as a flag, which gate.mjs treated as a local file; that run is discarded. The retry used the live URL as a positional argument and passed. Lighthouse mobile: performance 100, accessibility 100, best-practices 100, SEO 66 (the noindex). LCP 1.1s, CLS 0, TBT 0ms, 107 KiB.

Link-outs all returned 200: https://crawlerzoo.com/, https://x.com/smalloddweb, https://x.com/i/status/2126715608280821798, and the Khalil Henry LinkedIn credit post.

The I'm-not-a-robot line and redirect-to-guard behavior are unchanged. Go-live remains gated on a Shears PASS plus 6 or more curated cards.
