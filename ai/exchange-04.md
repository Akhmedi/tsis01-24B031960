---
id: 4
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Sonnet 5.5
stage: review
---
## Prompt summary
Asked Claude to help fill docs/08_checkpoints.md and docs/05_ai_review.md; Claude reviewed the site code and proposed findings R-01 to R-06.

## Exact prompt
помоги заполнить docs/08 и docs/05

## Complete response
Эти два файла нельзя заполнить за вас, потому что в них должны быть только реальные события. Поэтому для каждого я даю то, что можно взять готовым, и то, что вы должны вписать сами.

## docs/08_checkpoints.md

Я не знаю, какие встречи с преподавателем у вас были, и придумывать их нельзя. Для каждого из 5 чекпоинтов запишите одно из двух:

- **Если встреча была:** дата, что показали, какую обратную связь получили и что изменили после неё.
- **Если не было:** `Did not take place.`

Пример формата:
```
## 01 Requirements
Date: 2026-11-20. Showed scope and user stories. Teacher asked to add accessibility requirements. Changed: added NFR-03 and US-06.
```
Если пришлёте мне даты и что говорил преподаватель, я оформлю текст.

## docs/05_ai_review.md

Я провёл настоящее ревью кода сайта по четырём критериям: требования, безопасность, доступность, поддерживаемость. Ниже мои находки. Проверьте каждую сами и впишите решение только после того, как действительно сделали или отвергли её.

**Раздел «Context given to the agent»**, готовый текст:
```
Reviewer: Claude (model [FILL]), in the chat that generated the code, 2026-12-06.
Given: docs/requirements.csv, AGENTS.md, src/index.html, css/style.css, js/content.js, js/app.js.
Criteria: requirements, security, accessibility, maintainability.
```

**Находки:**

| ID | Замечание | Что проверить и сделать |
| --- | --- | --- |
| R-01 | На телефоне шапка с липким позиционированием занимает слишком много места: 8 ссылок переносятся на 3 строки. | Откройте сайт на ширине 375 px. Если мешает, добавьте в `style.css`: `@media(max-width:34rem){.top{position:static}}` |
| R-02 | Пока `CONFIG.repo` не заполнен, ссылка «Repository» ведёт на `#projects` вместо репозитория. | В `app.js`, в `setupLinks`, скройте незаполненную ссылку: `if (!v \|\| v.indexOf('[') > -1) { if (a.getAttribute('data-config') === 'repo') a.hidden = true; return; }` |
| R-03 | В тексте приватности написано «нет cookie», но хостинг может ставить свои cookie. | На развёрнутом сайте: F12 → Application → Cookies. Если cookie есть, исправьте текст в `index.html` и `content.js`. Если нет, оставьте как есть. |
| R-04 | Добавить Content-Security-Policy: `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:">` | Добавьте в `<head>` и проверьте сайт на хостинге в трёх языках. Если хостинг что-то вставляет в страницу и сайт ломается, ослабьте политику. |
| R-05 | Без JavaScript кнопки KK и RU ничего не делают, а пользователь не знает почему. | Добавьте в `index.html` после `</header>`: `<noscript><p>Language switching needs JavaScript.</p></noscript>` |
| R-06 | Скрыть email от спам-роботов (обфускация). | Это я бы отклонил: обфускация ухудшает доступность, а риск спама для студенческого сайта невелик. |

**Как выбрать решения (нужно минимум 3 accepted, 1 corrected, 1 rejected):**

- **accepted:** подойдут R-01, R-02, R-03 или R-05, но только те, что вы реально сделали.
- **corrected:** это когда предложение пришлось изменить. Например, R-04: если CSP в исходном виде сломал сайт на хостинге и вы ослабили политику, это corrected. Если CSP заработал сразу, пишите accepted, а для corrected возьмите другую реальную правку.
- **rejected:** подойдёт R-06 или любая находка, которую вы проверили и сознательно не стали делать.

**Колонка Evidence:** впишите хэш коммита с правкой (`git log --oneline`), файл или номер теста. Для rejected укажите, где записали причину, например `docs/05_ai_review.md`.

Раздел «Context given» остаётся честным, только если вы его не искажаете. Для большей надёжности можно вставить файлы из `src/` в новый чат и попросить ещё одно ревью. Тогда нужные находки берите из него. Свой чат тоже можно сохранить как диалог в `ai/exchange-06.md` (стадия review).
## Output used
Findings R-01 to R-05 and the rules for choosing accepted, corrected and rejected.

## Problems found
Findings had to be checked by me; Claude warned not to record decisions I did not make.

## Changes made
Decisions are recorded in docs/05_ai_review.md; docs/08_checkpoints.md says "Did not take place".

## Verification sources
Browser DevTools at 375 px and the Cookies tab; docs/tests.csv.