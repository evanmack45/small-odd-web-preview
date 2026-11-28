# Prior art — Small Odd Web gallery preview

Searched Saturday, Nov 28, 2026, before writing code. GitHub repository search plus known indie-web directories. X was used to confirm the @smalloddweb posts that fill this page, not as a source of gallery templates.

## Candidates

- [kagisearch/smallweb](https://github.com/kagisearch/smallweb) — 1,751 stars, MIT, pushed Nov 28, 2026. A feed of independent blogs for Kagi Small Web. Fit: same "small web" idea, but it is a text feed of posts, not a screenshot gallery of single sites. License is fine. Decision: do not vendor; the data model and UI do not match a visual card grid.
- [xdesro/personalsit.es](https://github.com/xdesro/personalsit.es) — 985 stars, updated Nov 28, 2026, no SPDX license on the repo. A community list of personal sites, mostly names and URLs, little or no photography. Decision: do not vendor (license unclear, and it is a typographic directory).
- [kevquirk/512kb.club](https://github.com/kevquirk/512kb.club) — 607 stars, MIT, pushed Nov 23, 2026. Sites under a size cap, listed as text. Decision: do not vendor; we are not a byte-size club.
- [bradleytaunt/1mb-club](https://github.com/bradleytaunt/1mb-club) — 334 stars, MIT, pushed Nov 10, 2026. Same pattern as 512kb.club. Decision: do not vendor.
- Webring kits such as [querkmachine/eleventy-webring](https://github.com/querkmachine/eleventy-webring) (MIT) and [k3rs3d/ringfairy](https://github.com/k3rs3d/ringfairy) (GPL-3.0). They build rings, not a newest-first screenshot gallery. GPL would also be a poor mix into this site. Decision: do not vendor.

Common public directories in the same space (ooh.directory, href.cool, theforest.link, sadgrl listings, Wiby) are also mostly lists and search boxes. The gap is a visual-first grid: each card is a real site shot, a hook taken from the post, a link out, and a credit, newest first, with our own sites labeled only when the data says so.

## Decision

Build a small static page. Nothing found was a screenshot gallery of one curator's posted sites, and the ones with usable licenses are lists or blog feeds. No third-party gallery library was installed. Fonts are self-hosted SIL OFL (Fraunces, Atkinson Hyperlegible).

## Proof

This folder is the demo: two live-posted sites, measured at 390 and 1280, with shots in the LOG.
