# Small Odd Web gallery preview

Mason, Saturday, Nov 28, 2026, by Dash's order of 9:36 AM CT. Due Sun 11/29 6 PM CT. Preview only. No DNS, no custom domain, no purchase, no messages.

## What this is

A noindex GitHub Pages preview of a visual gallery of sites @smalloddweb has already posted. Host: evanmack45.github.io/small-odd-web-preview/. The live account is the source of what has been posted: the curation `log.md` still has no rows (it says "none yet"), but @smalloddweb has three posts from Friday, Nov 27, 2026 (America/Chicago).

## Items included (2), newest first

1. Clever Dates, most common birthday. Posted Friday, Nov 27, 2026, 8:17 AM CT, https://x.com/i/status/2126319536370807097. Link out: https://cleverdates.com/most-common-birthday/. Hook is the first sentence of that post. Credit: ours. Shot: live capture of that page (see missing-shot note).
2. Total Monthly Pricing. Posted Friday, Nov 27, 2026, 7:21 AM CT, https://x.com/i/status/2126305328367378898. Link out: https://totalmonthlypricing.com/. Hook is the opening of that post ("We made it." is in the rest of the post; the credit line is "ours"). Shot: live capture of the homepage, because there is no file in the curation `shots/` folder.

A third post, https://x.com/i/status/2126319693371719885 (8:18 AM CT), is a reply in the Clever Dates thread and is not a second card.

## Skipped, and why

Every item in `queue.md` (the 30 vetted sites, including Crawler Zoo, tixy.land, and the rest) is skipped because it has not been posted yet. `posts-ready.md` says those first six drafts have not been posted. City Roads and Silk also still have shot problems in the queue notes; they were not used.

## Missing shots

- Total Monthly Pricing: no `shots/*.png` in the curation folder. The preview uses a live homepage capture from Nov 28, 2026.
- The file `shots/cleverdates.png` is the homepage (July 4). The post linked `/most-common-birthday/`, so that file was not used. The hero uses a phone-aspect live capture of the posted page; the desktop hero uses a 1200×675 live capture of the same page.

## Copy and quality

Page copy is short, with no ban-list words and no invented hooks, credits, or dates. "ours" is used only where the posts and the team files mark the site as ours. Local slopcheck on this preview: ban 0, Vale 0, impeccable 0 at 390 and 1280.

## Live verify

Preview URL: https://evanmack45.github.io/small-odd-web-preview/
Repo: https://github.com/evanmack45/small-odd-web-preview
Content commit: c09949b88c9dd3bbb2e52da20c28f465a2d61ba2 (this log is a follow-up commit on main).
Pages: main, path /, no CNAME, https enforced. First build was `built c09949b`. Live HTML, CSS, hero image, and robots.txt all 200; live index.html is byte-identical to the repo. robots: `User-agent: *` / `Disallow: /`. Meta: noindex, nofollow.

Official measure.js on the live URL (Sat 11/28/2026, America/Chicago):
- 390: total 119, fold 40, screens 2.2, words/screen 54
- 1280: total 119, fold 40, screens 2.3, words/screen 52

Shears sweep on the live URL:
- fold prose 30 / 30 (cap 40) at 390 and 1280
- official-style fold words 37 / 37
- hero 0.616114 (390×520)
- tapsFail 0, overflow 0, logo=svg-lockup

slopcheck on the live URL: ban 0, Vale 0, impeccable 0 at 390 and 1280.

Link-outs, all 200 after redirects: https://cleverdates.com/most-common-birthday/, https://totalmonthlypricing.com/, https://x.com/smalloddweb, https://x.com/i/status/2126319536370807097, https://x.com/i/status/2126305328367378898. No dead links.

visual-qa-gate: PASS (no P0). Out: /workspace/mason/scan-pass-qa/sow-preview/. Only issue is P2 no og:image (fine on a noindex preview). Lighthouse mobile: performance 100, accessibility 100, best-practices 100, SEO 66 (the noindex). LCP 1.2s, CLS 0, TBT 60ms, 164 KiB.

Looked-at fold shots:
- /workspace/mason/scan-pass-shots/order-sow/live-390.png and live-1280.png
- gate phone and desktop fold + scroll shots in the out folder
Phone hero is unclipped (full title, candles, September 12). “Open the site” sits at the 390 fold edge. Desktop 1280×800 fold shows hook + button; credit is below that fold (it appears in the gate’s 1440×900 desktop fold, which is taller). Second-card thumbs crop the bottom of the Total Monthly Pricing homepage because that shot is 16:9.

Recommended final host (not used for this preview): cleverdates.com/small-odd-web/. That path currently 404s. cleverdates.com already serves the live birthday tool on GitHub Pages (200, title “How rare is your birthday? | Clever Dates”) and has an Afternic footer (“This domain is for sale.” → https://www.afternic.com/domain/cleverdates.com). The Nov 14 scorecard line calling it a for-sale lander at $2,495 is stale. The github.io preview host is not listed for sale, so this preview has no for-sale footer. On go-live, add that existing footer, keep noindex until Dash says otherwise, sitemap the path, and re-gate. No DNS change and no new custom domain; merge into the cleverdates.com repo under /small-odd-web/. Brand caveat: the apex is a birthday tool.

Screenshot risk: both current cards are ours and labeled ours, so third-party screenshot risk is low today. When later posted queue items are added, credit and link out each one, do not imply we made them, take a shot down if a creator asks, and do not use signup-wall or App Store interstitial shots (City Roads / Silk queue notes).
