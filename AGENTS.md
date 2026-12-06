# Agent instructions

## Scope
Static personal website of a KBTU student in kk, ru, en. Plain HTML, CSS and JavaScript. No frameworks, no backend, no login, no third-party scripts or fonts.

## Commands
- `npm install` then `npm test` runs jsdom checks in `tests/run-tests.mjs`
- `npm run check` lists leftover ⟦FILL⟧ placeholders
- `npm run serve` serves `src/` on port 8000

## Conventions
- English text lives in `src/index.html` (default and no-JS fallback); kk and ru texts live in `src/js/content.js`. Every `data-i18n` key must exist in both.
- Required markers: `data-testid="lang-kk|lang-ru|lang-en"` and `data-section` for intro, education, subjects, activities, projects, plans, contact, privacy.
- Switching language must change `<html lang>`, title and meta description.
- Every image needs alt text; no `http://` URLs; no horizontal scroll at 375 px.
- Never invent facts about the author. Unknown facts stay as ⟦FILL⟧ until the author supplies them.
- Never commit secrets, phone, address, grades or documents.

## Acceptance criteria
AC-01 to AC-08 in `docs/requirements.csv`; every AC has at least one row in `docs/tests.csv`.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
