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

The footer has the visible line: "Made this? Want it removed or credited differently? TODO: contact address not confirmed."

`smalloddweb@cleverdates.com` is not a confirmed alias in `/workspace/dash` notes. GROWTH-PLAN says to use a new alias on the cleverdates.com ImprovMX catch-all, and BOARD records that `totalmonthly@cleverdates.com` works on that catch-all. Flare's Nov 27 note says this exact address is not an explicit alias, was not delivery-tested, and that `hello@cleverdates.com` is the address with a delivery test (Barker, Nov 25, 2:11 PM CT). Until Dash confirms it, the preview does not use a mailto.

## Open Graph

1200×630 `img/og.jpg` (114,521 bytes, under 300KB): a composition of the posted Crawler Zoo card shot plus a Small Odd Web bar. Tags: og:title, og:description, og:image, og:image:width, og:image:height, og:type, twitter:card=`summary_large_image`, twitter:title, twitter:description, twitter:image. `og:url` is https://cleverdates.com/small-odd-web/ , with an HTML comment that this preview stays on github.io.

## Sign-up

The form is below the first card (and below both folds). Headline is the required line. Email field, label (48px), 48px "Get the list" button, hidden `ref` (from `?ref=`, default `direct`), and "We'll send that list once a week. You can unsubscribe at any time." `SIGNUP_ENDPOINT` in `js/config.js` is empty, so the form is disabled and says "Sign-up isn't collecting addresses on this preview." It does not POST. Research and the recommended default (Google Form, no new account) are in `/workspace/mason/small-odd-web-signup.md`. Test signup result: PENDING provider. No account or credential was created.

A Vale alert remains on the posted hook ("fall into a trap of infinite doors"). That wording is the post and the queue hook, so it was left as written.

## Live verify

Preview URL: https://evanmack45.github.io/small-odd-web-preview/
Repo: https://github.com/evanmack45/small-odd-web-preview
Content commit: 3c7023bddaa591a5fb772b956de4df3accaec2e7 (this log is a follow-up commit on main).
Pages: main, path /, no CNAME, https enforced. Build was `built 3c7023b`. Live index.html is byte-identical to the repo. CSS, JS, hero image, og.jpg, and robots.txt all 200. Meta: noindex, nofollow.

Official measure.js on the live URL (Sat 11/28/2026, America/Chicago):
- 390: total 147, fold 47, screens 1.9, words/screen 77
- 1280: total 147, fold 47, screens 1.8, words/screen 82

Shears sweep on the live URL:
- fold prose 37 / 37 (cap 40) at 390 and 1280
- official-style fold words 44 / 44
- hero 0.616114 (390×520)
- tapsFail 0, overflow 0, logo=svg-lockup

Open Graph unfurl: og:title "Small Odd Web"; og:description "Sites @smalloddweb has already posted, newest first."; og:url https://cleverdates.com/small-odd-web/; og:image https://evanmack45.github.io/small-odd-web-preview/img/og.jpg returns 200, image/jpeg, 1200×630, 114,521 bytes; twitter:card summary_large_image.

Link-outs, all 200 after redirects: https://crawlerzoo.com/, https://x.com/smalloddweb, https://x.com/i/status/2126715608280821798. No dead links.

visual-qa-gate: PASS (no P0, no P2). Out: /workspace/mason/scan-pass-qa/sow-preview-v2/. Lighthouse mobile: performance 100, accessibility 100, best-practices 100, SEO 66 (the noindex). LCP 1.4s, CLS 0, TBT 20ms, 107 KiB.

Looked-at fold shots:
- /workspace/mason/scan-pass-shots/order-sow/v2-live-390.png and v2-live-1280.png
- gate phone and desktop fold + scroll shots in the out folder
Phone hero is unclipped except "LEADERBO!" on the live Crawler Zoo nav, which is how that site wraps at 390. Desktop 1280×800 shows the full posted 16:9 shot, hook, and button; credit and the sign-up form sit below that fold (credit appears in the gate's taller 1440×900 desktop fold). The sign-up button is visibly disabled.
