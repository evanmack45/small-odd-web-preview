# Small Odd Web gallery preview

Mason, Saturday, Nov 28, 2026, America/Chicago. Dash order 9:36 AM CT, v2 notes later the same morning. Due Sun 11/29 6 PM CT. Preview only. No DNS, no custom domain, no purchase, no messages, no new accounts.

## What this is

A noindex GitHub Pages preview of a curator gallery of sites @smalloddweb has already posted. Other people's sites lead. Our own sites are held until they can appear as at most one of every six cards, and never first. Host: evanmack45.github.io/small-odd-web-preview/.

## Items included (1), newest first

1. The Crawler Zoo. Posted Saturday, Nov 28, 2026, 10:31 AM CT (X `created_at` 2026-11-28T16:31:28Z; the curation log row says 10:32 AM CT). https://x.com/i/status/2126715608280821798. Link out: https://crawlerzoo.com/. Hook is the posted text, which matches the queue hook. Credit: creator unknown (the queue lists Creator and X handle as unknown; the page is signed only as "the keepers," which is not a name). Shot: desktop uses `shots/crawler-zoo.png` from the curation folder; phone hero is a live 390×520 capture from later on Nov 28 (the live gate count differs from the Friday shot).

## Posted but not shown

- Clever Dates, most common birthday, Friday, Nov 27, 2026, 8:17 AM CT, and a 8:18 AM CT reply in the same thread (not a second card). Ours. Held: never first, and one third-party card is not enough for the 1-in-6 cap.
- Total Monthly Pricing, Friday, Nov 27, 2026, 7:21 AM CT. Ours. Held for the same cap. Dropped from the top of this preview.

## Skipped, and why

Every remaining item in `queue.md` and `queue-31-60.md`, and every `posts-ready.md` draft, is skipped because it has not been posted yet. The live @smalloddweb account had 4 posts when this was built (the two ours posts, the Crawler Zoo post, and the Clever Dates reply).

## Removal line and contact

The footer has the visible line: "Made this? Want it removed or credited differently?" followed by a mailto to hello@cleverdates.com. Dash confirmed that address at 11:03 AM CT on Sat Nov 28, 2026.

## Open Graph

1200×630 `img/og.jpg` (114,521 bytes, under 300KB): a composition of the posted Crawler Zoo card shot plus a Small Odd Web bar. Tags: og:title, og:description, og:image, og:image:width, og:image:height, og:type, twitter:card=`summary_large_image`, twitter:title, twitter:description, twitter:image. `og:url` is https://cleverdates.com/small-odd-web/ , with an HTML comment that this preview stays on github.io.

## Sign-up

The form is below the first card (and below both folds). Headline is the required line. Email field (`email_address`), label (48px), 48px "Get the list" button, and a hidden `referrer` field set to the page URL plus `?ref=` (default `direct`). `SIGNUP_ENDPOINT` is https://app.kit.com/forms/10255637/subscriptions (Kit Free, owner: Dash, list address: hello@cleverdates.com). The form uses our markup and a fetch/XHR submit; thank-you copy is "Check your email to confirm." because double opt-in is on. If Kit returns `status: "quarantined"`, the page follows the guard URL instead of showing that thank-you. Full test result is in `/workspace/mason/small-odd-web-signup.md`.

A Vale alert remains on the posted hook ("fall into a trap of infinite doors"). That wording is the post and the queue hook, so it was left as written.

## Live verify

Preview URL: https://evanmack45.github.io/small-odd-web-preview/
Repo: https://github.com/evanmack45/small-odd-web-preview
Form-on commit: 9c8b6fc7ed2a950e657f46e49de0b2d992318e21
Guard-URL follow-up: aab9a6a722df41f5725516ad3922c4add954a4a0 (this log is a later follow-up on main).
Pages: main, path /, no CNAME. Live HTML and signup.js are byte-identical to the repo after `built aab9a6a`.

Official measure.js on the live URL (Sat 11/28/2026, America/Chicago, form enabled):
- 390: total 136, fold 47, screens 1.9, words/screen 72
- 1280: total 136, fold 47, screens 1.8, words/screen 76

Shears sweep on the live URL:
- fold prose 37 / 37 (cap 40) at 390 and 1280
- official-style fold words 44 / 44
- hero 0.616114 (390×520)
- tapsFail 0, overflow 0, logo=svg-lockup

Link-outs, all 200 after redirects: https://crawlerzoo.com/, https://x.com/smalloddweb, https://x.com/i/status/2126715608280821798. Footer mailto is hello@cleverdates.com. No dead links. No new curated posts (log still has only Crawler Zoo; live account still has 4 posts).

visual-qa-gate: PASS (no P0). Out: /workspace/mason/scan-pass-qa/sow-preview-kit/. Lighthouse mobile: performance 100, accessibility 100, best-practices 100, SEO 66 (the noindex). LCP 1.4s, CLS 0, TBT 0ms, 107 KiB.

Looked-at shots:
- /workspace/mason/scan-pass-shots/order-sow/v2c-live-390.png and v2c-live-1280.png (folds)
- /workspace/mason/scan-pass-shots/order-sow/v2c-form-390.png and v2c-form-1280.png (enabled form)
- /workspace/mason/scan-pass-shots/order-sow/v2c-thanks.png (thank-you state after the first live form test)
- gate phone and desktop fold + scroll shots in the out folder

The sign-up button is enabled. The thank-you shot shows “Check your email to confirm.” after the first test; that test's JSON body was `status: "quarantined"`, which is why the fetch handler was then changed to follow Kit's guard URL instead of showing thank-you in that case.
