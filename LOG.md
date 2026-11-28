# Small Odd Web gallery preview

Mason, Saturday, Nov 28, 2026, America/Chicago. Dash order 9:36 AM CT, v2 notes later the same morning. Due Sun 11/29 6 PM CT. Preview only. No DNS, no custom domain, no purchase, no messages, no new accounts.

## What this is

A noindex GitHub Pages preview of a curator gallery of sites @smalloddweb has already posted. Other people's sites lead. Our own sites are held until they can appear as at most one of every six cards, and never first. Host: evanmack45.github.io/small-odd-web-preview/.

## Items included (0)

The gallery is empty. There is no placeholder card. The lede and the meta / og / twitter descriptions are "No sites on the list."

## Removed from the preview

The Crawler Zoo was taken off on Saturday, Nov 28, 2026, after Dash's 12:46 PM CT order. Reason: crawlerzoo.com/labyrinth shows an unmasked slur as a bot name, which fails Shears's deep-page rule. That rule (Shears verdicts.md, "## smalloddweb curation", Dash decided 12:40 PM CT, addendum 12:44 PM CT; also in `/workspace/shears/cuts/smalloddweb-curation-2026-11-27.md`) says: before @smalloddweb features a site, crawl its linked internal pages (at least the nav, plus up to about 20 internal links) and check for slurs, hate, or explicit content. A slur, hate term, or explicit wording shown raw as a user-generated or bot-generated name is still a finding. "The site did not invent the name" is not a pass. The card, hook, credit, and crawler-zoo image files were removed from this preview. og.jpg is now a 1200×630 typographic share card (27,796 bytes) with no Crawler Zoo shot. Dash's curation files were not edited.

## Posted but not shown

- Beauty Exhibit, painting bracket, Saturday, Nov 28, 2026, 12:43 PM CT (X `created_at` 2026-11-28T18:43:33Z). https://x.com/i/status/2126748851533201809. The post says "We made it." A 12:44 PM CT reply in the same thread (https://x.com/i/status/2126748975328018800) is not a second card; that reply is the one that links https://beautyexhibit.com/painting-bracket/?ref=x. Ours. Held: never first, and with the gallery empty there is no third-party card for the 1-in-6 cap. This was the only new @smalloddweb post since Crawler Zoo (live tweet_count 6).
- Clever Dates, most common birthday, Friday, Nov 27, 2026, 8:17 AM CT, and a 8:18 AM CT reply in the same thread (not a second card). Ours. Held for the same cap.
- Total Monthly Pricing, Friday, Nov 27, 2026, 7:21 AM CT. Ours. Held for the same cap.

No other posted third-party item was available as a deep-page-clean replacement. queue.md and posts-ready.md items stay skipped until they are actually posted.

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
Empty-gallery commit: e2db90096fadce92e488b95b0cae8761d052af56 (this log is a follow-up commit on main).
Pages: main, path /, no CNAME. Build was `built e2db900`. Live index.html is byte-identical to the repo. The Crawler Zoo card is gone. img/crawler-zoo.webp returns 404. No form submissions were made from the box on this pass.

Shears QUALITY-BAR v1.3.1 letter-word method (the evaluate in `/workspace/shears/gate-1128-sow2.js`).
- 390: fold prose 35 (h1 3 + lede 5 + signup h2 7 + robot line 7 + weekly line 13). tapsFail 0. Signup top 207.2 (in the fold on this empty page). Footer top 956.3, below the 844 fold.
- 1280: fold prose 35 (same bits). tapsFail 0. Signup top 282.1. Footer top 928.2, below the 800 fold.
No hero (no card). Lede is "No sites on the list." JSON: `/workspace/mason/scan-pass-qa/sow-preview-empty-e2db900/shears-v1.3.1.json`.

Official measure.js on the live URL (secondary):
- 390: total 98, fold 47, screens 1.5, words/screen 65
- 1280: total 98, fold 47, screens 1.5, words/screen 65
JSON: `/workspace/mason/scan-pass-qa/sow-preview-empty-e2db900/official-measure-live.json`.

Looked-at fold shots (390×844 and 1280×800):
- /workspace/mason/scan-pass-shots/order-sow/empty-390.png
- /workspace/mason/scan-pass-shots/order-sow/empty-1280.png

visual-qa-gate: PASS (no P0). Out: /workspace/mason/scan-pass-qa/sow-preview-empty-e2db900-gate/. URL was passed as a positional argument. Lighthouse mobile: performance 100, accessibility 100, best-practices 100, SEO 63 (the noindex). LCP 0.8s, CLS 0.051, TBT 10ms, 58 KiB.

The I'm-not-a-robot line and redirect-to-guard behavior are unchanged. Go-live remains gated on a Shears PASS plus 6 or more curated cards.
