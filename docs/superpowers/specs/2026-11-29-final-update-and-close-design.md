# Final update and close: design

Date: 2026-11-29. State: approved by Andrei on 2026-11-29.

## Intent

AdSense refused the site for "Low value content" (mail received 2026-11-29). Andrei decided on 2026-11-29 to give up on
AdSense, to ship one final update with post-launch GTA 6 finds, and then to close the project. The idea continues in
Pastspan.

The site stays online as a finished archive of the meme.

## Facts behind the decision

- 215 card pages make up about 98 % of the site. Each one has about 25 to 40 words of own text.
- Google asks for "enough unique content", own "personal thoughts", and regular updates
  ([AdSense content and user experience](https://support.google.com/adsense/answer/10015918),
  [Ready for AdSense](https://support.google.com/adsense/answer/7299563)). The spam policies name sites that compile
  images "from other sites, without substantial added value"
  ([Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)).
- The refusal mail also asks for "a consistent presence on the web" and "user interest". The site is 16 days old. Google
  Search sent 17 clicks from 2026-11-17 to 2026-11-28, and none after 2026-11-22.

## Approaches

| Approach | Trade-off | Chosen |
|---|---|---|
| Annotate every card (About page, history page, 80 to 150 words per card) | The only fix for the thin pages. Costs hours of review, and traffic can still fail the review | No |
| Consolidate (card pages `noindex` and ad-free, ads on a few long pages) | Card pages lose search traffic, and the reviewer may not accept it | No |
| Site pages only (About and history) | Least work. 215 pages stay thin, so a second refusal is likely | No |
| Drop AdSense, one final update, close | No ad income. At today's traffic the income would be close to zero | **Yes** (Andrei, 2026-11-29) |

## Goals

1. **AdSense leaves the site.** Remove the Auto ads loader and the `google-adsense-account` meta tag from
   `src/layouts/Base.astro`, the two constants in `src/data/site.js`, `public/ads.txt`, the `.google-auto-placed` rule
   in `src/styles/global.css`, the Ads section of the privacy page, and the AdSense e2e test. The hover-image test keeps
   its milestone check. The CSP comment in `deploy/nginx.conf` loses its AdSense reason. The AdSense exceptions leave
   `AGENTS.md`. `deploy/README.md` § AdSense shrinks to what Andrei does in the AdSense dashboard.
2. **One final content pass.** Research pass 4 (2026-11-19 to 2026-11-29) goes into `research/candidates.json` with
   `status: "drop"`. Andrei picks the finds in the review tool (`npm run review`). His Yes makes a card live through
   `npm run cards`, as for every earlier card.
3. **The three held cards go live** (Andrei, 2026-11-29): `gta5-farewell-drive` waited for 2026-11-18, and `sex-2`
   and `durian-condom` waited for AdSense approval. Both reasons are gone. Andrei sees their images before the release.
4. **The project closes.** `.planning/PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md` and `STATE.md` state the closed end
   state: AdSense dropped, phase 6 closed. `CHANGELOG.md` gets the final release. `.github/dependabot.yml` goes, so no
   new update PRs open.
5. **Release.** Feature PR to `develop` (rebase merge), then the release PR from `develop` to `main` (merge), as
   `AGENTS.md` says. Production is checked after the deploy: no Google script, no `ads.txt`, the new cards live.

## Non-goals

- No new pages, no write-ups, no About page.
- No new `script-src` in the CSP. Issue #66 becomes moot and closes.
- No change to Umami, the contact form or Turnstile.
- Historical specs, plans and review records keep their AdSense text. They record what happened.

## Left to Andrei (outside the repo)

- In AdSense, remove `beforegta6.wtf` from Sites. Keep the account: it also pays out YouTube (`deploy/README.md`), and
  AdSense allows one account per publisher. Pastspan can use the same account later.
- The consent message in AdSense Privacy & messaging can go with the site.

## GitHub close-out (Andrei, 2026-11-29)

After the production release: close the 16 open issues (#53 to #68) and the 3 Dependabot PRs as not planned, republish
the roadmap page as closed, then archive the repository. An archive is read-only and can be undone in the settings.
