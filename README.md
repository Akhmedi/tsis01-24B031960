# TSIS #01 personal website

## Student
Orynbassar Akhmedi, KBTU, course "Software Engineering", group Thu, 14 - 17.

## Links
- Website: http://tsis01-24b031960.free.je/?i=1#main
- Vibe-coding project: https://claude.ai/chat/806c612e-6415-4f71-8c5f-216b52fb48cd

## Scope
A static personal website in Kazakh, Russian and English. One page with eight sections (intro, education, subjects, activities, projects, plans, contact, privacy), responsive, no login, no forms, no third-party scripts. Engineering evidence is in `docs/`.

## How to run
- Open `src/index.html` in a browser, or run `npm run serve` and open http://localhost:8000
- Automated checks: `npm install` then `npm test`
- Release gate (lists unfinished placeholders): `npm run check`
- Deploy: upload the content of `src/` to `htdocs` in InfinityFree File Manager.

## Repository map
- `src/` website (index.html, css/style.css, js/content.js translations, js/app.js)
- `docs/` requirements, design, privacy, tests, AI review, deployment, reflection, checkpoints, diagrams, evidence
- `ai/` AI exchanges (one file per exchange)
- `tests/`, `tools/` automated tests and release gate
- `submission/` the five files for the course form

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
