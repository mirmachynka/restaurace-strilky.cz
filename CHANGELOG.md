# Changelog

All notable changes to `restaurace-strilky-cz` will be documented here.

This project follows semantic versioning once published.

## 1.4.0

- Added a Christmas and New Year section under the hero with the holiday opening hours of Restaurace Kulturní dům and Hospoda Gól, and the three printed notices to download as PDF from `/dokumenty/`.

## 1.3.0

- Moved to `@trebired/frontend` 32.1.1. Every page is rendered on the server and nothing is hydrated: the header menu, the language switch, the photo lightbox and the map are bound by the runtime from the server markup.
- The language switcher is the package's own `LocaleSwitcher`, and the header links come from `.trebired/frontend/links.ts`.
- Fixed the lunch menu frame never showing: it lacked the frame attribute, so the unverified frame guard hid it.
- Fixed the contact tiles shrinking to their text; they are plain cards, not text links.

## 1.2.1

- Moved to `@trebired/frontend` 13.11.1, which changes the graph cards this site does not use. The header is unchanged.

## 1.2.0

- The header bar is 5rem tall instead of 4rem, and the navigation and menu links take their sizes from `@trebired/frontend` 13.9.0, which fixes them for every site. The header now reads at the same size on all of them. The brand keeps its own type size and font.

## 1.1.1

- The menu toggle is the same size as on the other sites: a 3rem button with a 2rem icon, fixed by `@trebired/frontend` 13.8.1 rather than chosen here. It was a little smaller.

## 1.1.0

- Fixed the mobile menu. The open menu shrank to the width of its content and sat centred in the header, so the links were indented and the divider above them floated mid-row; the panel also pushed the page down instead of covering it, and the language switcher was missing on a phone entirely. The header and its menu now come from `SiteHeader` in `@trebired/frontend` 13.8.0: one full-width panel under the bar, links along the left edge, and the language switcher and the call to action in a row beneath them. It closes when a link is chosen, on Escape, on a press outside the header and when the window grows to desktop width.
- The header is no longer described in this repository as markup and CSS. It is a brand, a list of links and the actions beside them, and its look is set through `components.shell.header` tokens.

## 1.0.4

- The language menu takes each language's name from `languageName` in `@trebired/frontend` 13.7.0, which names a language in that language (Čeština, English). The menu read the same before; a language added later is now named correctly without a hand-written label.
- Moved to `@trebired/logger` 3.0.0. It saves logs to SQLite and needs Bun to save them; this site logs to the console only, so nothing else changes.

## 1.0.3

- Removed the small uppercase labels above the section titles ("Our venues", "Daily offer", "Contact"). They repeated the title below them.

## 1.0.2

- Translated the names left in Czech on the English page. The header, hero and footer read Střílky Restaurant, the venues read Community Centre Restaurant and Gól Pub in the venue cards, contact, footer, menu and image descriptions, and the English page title and description use the same names. The footer and its copyright line previously printed the Czech product name from `package.json` in every language; they now take the name from the footer's translation files.

## 1.0.1

- Removed the favicon and the README logo. The brand mark added in 1.0.0 was drawn for the rebuild, not taken from the business, so the site now ships no favicon and no logo, and `.trebired/frontend/config.ts` declares no favicon source.

## 1.0.0

- Migrated the 0.1.0 site from Vite, Tailwind CSS, shadcn/ui and `@base-ui/react` to the Trebired application layout: `.trebired/*` package configs, `src/frontend`, `src/bin`, `src/types`, built by `@trebired/bundler` and rendered with `@trebired/frontend`.
- Kept the site's own look. Buttons, the language menu and popovers use the original rounded, sentence-case styling through the button and overlay tokens in `.trebired/frontend/components/`, and the gallery lightbox takes its round controls, rounded image, blurred backdrop and caption from `components.media`. The header call to action is the same primary button as the rest of the page.
- Added English. Switching re-renders the page in place without a reload or a change of URL, and the saved language is shown before the application bundle runs. English also has its own `/en` page so search engines index it; visitors are never sent there.
- Added `@trebired/seo` for canonical URLs, `hreflang` alternates, Open Graph and Twitter tags, JSON-LD, `robots.txt` and `sitemap.xml`, replacing the hand-written head in `index.html`.
- Replaced the hand-written `@font-face` blocks with `@trebired/frontend` font assets: Inter for text and Playfair Display for headings.
- Replaced the local lightbox with the `@trebired/frontend` media system, which renders through a portal, traps and restores focus, and reference counts the body scroll lock.
- Replaced `lucide-react` with `@trebired/frontend` Remix icons rendered from a build-time static cache, so the page makes no icon requests.
- Moved every string into colocated `i18n/cs.ts` and `i18n/en.ts` files and de-duplicated the venue addresses, phone number and venue names that were repeated across three components.
- Added the brand mark in `src/brand/favicon.svg`; `@trebired/frontend` rasterizes it into the ICO and PNG sizes at build time. The site had no favicon before.
- Regenerated the Google Maps embed. The previous URL ended in a placeholder timestamp.
- Fixed the `theme-color` meta, which was a green left over from an earlier palette, to the site's brown.
- Added `@trebired/code-discipline` with the `@trebired/configs` preset and the `dev` gate.
- Built on `@trebired/frontend` 13.1.2, `@trebired/bundler` 5.13, `@trebired/seo` 0.4, `@trebired/i18n` 0.6, `@trebired/startup` 0.7 and `@trebired/code-discipline` 7.2.1. Every `.trebired/*` config calls its package's `defineConfig()` and declares `forVersion` as its first key.
- Added `netlify.toml` declaring `bun run build` and `dist`, replacing the Apache `.htaccess` rewrite the host never used.
- Added `LICENSE`, `CONTRIBUTING.md` and this changelog.
