# Changelog

## [0.1.1] - 2026-12-10

- Honour Global Privacy Control and Do Not Track: with either signal set, Umami does not load. A loader script makes the check before any analytics code runs, and the privacy page says so.
- Show "not sent" on the contact page when Formspark refuses a message.

## [0.1.0] - 2026-11-29

The final release. The project is closed, and the site stays online as a finished archive.

- Remove AdSense: no Google ad code, no `google-adsense-account` meta tag, no `ads.txt`, and no Ads section on the privacy page.
- Release the last three held cards: `gta5-farewell-drive`, `sex-2` and `durian-condom`. The farewell drive gets a public-domain photo in place of a screenshot with Rockstar material.
- Add ten post-launch cards, from the PlayStation launch record to the first Xbox 100% run, and the Nauru renaming card.
- Drop the Benny the Bull card, and rename the Tesla card to "We got the Cybercab release before GTA 6".

## [0.0.4] - 2026-11-23

- Replace the favicon with a bold VI mark in the site's pink-to-orange gradient.
- Add browser ICO and Apple touch icons, with reproducible exports from the SVG source.

## [0.0.3] - 2026-11-18

- Add a contact page at `/contact/`. It sends messages through Formspark, with a Cloudflare Turnstile check and a honeypot.
- Make the contact form a declarative WebMCP tool: a browser agent can fill it, and the visitor still clicks Send.
- Describe Umami in full on the privacy page, name the contact form's recipients, and add an opt-out button.
- Ship the WebMCP origin-trial token, so visitors' Chrome sees the contact form as a tool until 2027-03-30.
- Disallow AI training crawlers in `robots.txt`. Search bots and user-triggered fetchers stay allowed.
- Redirect `/sitemap.xml` to `/sitemap-index.xml`.

## [0.0.2] - 2026-11-17

- Complete Open Graph and X card metadata, including image descriptions, dimensions, and full entry titles.
- Render social previews as 1200 × 630 JPEGs without cropping the reviewed images.
- Add connected Schema.org data for the website, timeline, entries, and breadcrumbs.
- Add a public `llms.txt` index generated from the selected entries.
- Keep NSFW preview images safe and exclude error pages from structured data and the sitemap.
