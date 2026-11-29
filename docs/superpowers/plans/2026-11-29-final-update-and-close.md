# Final update and close Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove AdSense, ship one final card pass with the three held cards, and close the project.

**Architecture:** Deletions in the layout, data, styles, privacy page, nginx comment and e2e tests. Content changes go
through `research/candidates.json` and `npm run cards` only. Planning files state the closed end state.

**Tech Stack:** Astro 7, plain JavaScript with JSDoc, Vitest, Playwright, nginx.

**Spec:** `docs/superpowers/specs/2026-11-29-final-update-and-close-design.md`

## Global Constraints

- Commits as `andrei@lav.ren`. Feature PR merges with `gh pr merge --rebase`; the release PR with `gh pr merge --merge`.
- Verification gate: `npm run lint && npm test && npm run build && npx html-validate "dist/**/*.html"`, then `npm run test:e2e`.
- Card files are generated output. Edit `research/candidates.json`, then run `npm run cards`.
- Historical specs, plans and review records keep their AdSense text.

## Review Focus

1. A page still loads `pagead2.googlesyndication.com` or carries `google-adsense-account`: grep `dist/` for both after the build.
2. The privacy page still promises a Google consent message or cookies that no longer exist.
3. A held card goes live with an unseen image: Andrei sees the three images before the release.
4. A research find goes live without Andrei's Yes: every pass-4 record enters with `status: "drop"`.
5. The CSS stacking for hover images over milestones breaks when the ad rule goes: the e2e test keeps `media > milestone`.

---

### Task 1: Remove AdSense

**Files:**
- Modify: `src/data/site.js` (delete `ADSENSE_ACCOUNT`, `ADSENSE_CLIENT`), `src/layouts/Base.astro` (meta tag, loader),
  `src/styles/global.css` (`.google-auto-placed` rule, the "ads pause it" wording), `src/pages/privacy.astro` (Ads
  section, page date), `deploy/nginx.conf` (CSP comment), `e2e/site.spec.js`, `AGENTS.md`, `deploy/README.md` § AdSense
- Delete: `public/ads.txt`

- [ ] Delete the test "the AdSense script loads on the apex only". Rename "a hover image covers a milestone, never an ad" to "a hover image covers a milestone" and keep only `expect(z.media).toBeGreaterThan(z.milestone)`.
- [ ] Remove the code and docs listed above. `deploy/README.md` § AdSense keeps only Andrei's dashboard steps: remove the site from Sites, keep the account.
- [ ] Run the gate, then `grep -rE 'googlesyndication|google-adsense-account|adsbygoogle' dist/`. Expected: no match.
- [ ] Commit: `feat!: remove AdSense`.

### Task 2: Final card pass

**Files:** `research/candidates.json`, `research/candidates.md` (generated), `src/content/cards/`, `src/assets/cards/`

- [ ] Set `status: "launch"` for `gta5-farewell-drive`, `sex-2` and `durian-condom`. Update the § Removing or holding a card line in `deploy/README.md`.
- [ ] Append the research pass-4 entry to `passes` and its records to `candidates` (all `status: "drop"`). Reject duplicate ids.
- [ ] Run `npm run cards` and the gate. Commit: `content: release the held cards and add research pass 4`.
- [ ] Andrei picks the pass-4 finds in `npm run review`. Run `npm run cards` and the gate. Commit: `content: add Andrei's post-launch picks`.

### Task 3: Close the project

**Files:** `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md`, `.planning/ROADMAP.md`, `.planning/STATE.md`,
`CHANGELOG.md`, `AGENTS.md` (first line), delete `.github/dependabot.yml`

- [ ] State the end state: AdSense dropped (2026-11-29), phase 6 closed, project closed, the idea continues in Pastspan.
- [ ] Add the final release to `CHANGELOG.md`.
- [ ] Commit: `docs: close the project`.

### Task 4: Release and close-out

- [ ] Push, open the PR to `develop`, wait for `check`, merge with rebase. Check staging.
- [ ] Open the release PR `develop` → `main`, wait for `check`, merge. Check production: no Google script, `/ads.txt` is 404, the new cards answer 200.
- [ ] Close issues #53 to #68 and the Dependabot PRs as not planned. Republish the roadmap page with `handbook-align-pages`. Archive the repository last.
