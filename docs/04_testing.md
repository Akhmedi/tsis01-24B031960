# Testing, security and quality

## Automated checks
`npm test` (jsdom) runs 13 checks: buttons, three-language switching, `html lang`, sections, metadata, translation key completeness, alt text, no http assets, anchors, stored language, deep link. Result on 2026-12-06: 13 PASS, output in `docs/evidence/automated-run.txt`. Rows T-01 to T-13 in `docs/tests.csv`.

## Manual user testing
⟦FILL: who tested (at least one other person), date, what they did, what they found. Rows T-14 to T-19 in tests.csv must be filled with real results.⟧

## Defects and corrections
⟦FILL: real defects found and how they were fixed. If none, write "none found".⟧

## HTTPS, input validation, secrets, authentication, failure handling, backup
- HTTPS: InfinityFree subdomain served over HTTPS; checked in T-17 ⟦FILL result⟧.
- Input validation: not applicable, the site has no forms or user input beyond the `?lang=` value, which is checked against the list kk/ru/en.
- Secrets: none in the code; no API keys; repository history checked ⟦FILL: date⟧.
- Authentication: none (has_auth=false).
- Failure handling: if localStorage is blocked, the site still works (try/catch); unknown language falls back to English.
- Backup: source in the public GitHub repository plus a local copy ⟦FILL: where⟧.
