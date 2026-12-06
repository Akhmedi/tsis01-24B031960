# Testing, security and quality

## Automated checks
`npm test` (jsdom) runs 13 checks: buttons, three-language switching, `html lang`, sections, metadata, translation key completeness, alt text, no http assets, anchors, stored language, deep link. Result on 2026-12-06: 13 PASS, output in `docs/evidence/automated-run.txt`. Rows T-01 to T-13 in `docs/tests.csv`.

## Manual user testing
I and my sister checked this project, all tests passed correctly and went as expected

## Defects and corrections
none founf

## HTTPS, input validation, secrets, authentication, failure handling, backup
- HTTPS: InfinityFree subdomain served over HTTPS; checked in T-17 passed.
- Input validation: not applicable, the site has no forms or user input beyond the `?lang=` value, which is checked against the list kk/ru/en.
- Secrets: none in the code; no API keys; repository history checked 2026-12-06.
- Authentication: none (has_auth=false).
- Failure handling: if localStorage is blocked, the site still works (try/catch); unknown language falls back to English.
- Backup: source in the public GitHub repository plus a local copy http://tsis01-24b031960.free.je/?i=1#plans.
