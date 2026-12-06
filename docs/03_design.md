# Design

## Sitemap and wireframes
`docs/diagrams/sitemap.mmd`, `docs/diagrams/wireframes.md` (desktop and mobile).

## UML diagrams
- Sequence: `docs/diagrams/sequence-language-switch.mmd`
- Component/class: `docs/diagrams/components.mmd`

## Architecture and page structure
Static site: `index.html` (structure and English text), `css/style.css` (presentation), `js/content.js` (kk and ru dictionaries, contact config), `js/app.js` (language logic). One page, eight `<section data-section>` blocks.

## Navigation
Sticky header with anchor links to each section; wraps into rows on narrow screens, so no hamburger menu is needed.

## Language switching
Three buttons (`data-testid="lang-kk|ru|en"`) call `apply(lang)`, which sets `<html lang>`, title, meta description and every `data-i18n` text. Initial language: `?lang=`, then localStorage, then browser language, then English.

## Storage
Only `localStorage` key `lang`. The site sets no cookies (the free host may set its own technical cookie); no server data.

## Design decisions and trade-offs
1. **Plain HTML/CSS/JS instead of React or a CSS framework.** Gain: tiny size, no build step, easy to upload to htdocs, nothing to keep updated. Cost: manual DOM updates and no component reuse.
2. **One page with JS dictionaries instead of three separate pages per language.** Gain: one set of sections, no duplicated HTML, instant switching. Cost: without JavaScript only English is shown, and search engines index one language.
3. **English kept in the HTML, kk and ru in `content.js`.** Gain: readable fallback without JS. Cost: translations are split across two files; the test `T-07` guards the key match.

## Reused components
None shipped. jsdom (MIT) is used only for tests. See LICENSES.md.
