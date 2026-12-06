---
id: 1
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Sonnet 5.5
stage: planning
---
## Prompt summary
Gave Claude the TSIS #01 slides, the submission guide and the repository template; asked it to do everything it can and to explain step by step what I must do myself.

## Exact prompt
это мое задание на сегодня твоя задача сделать все что в твоих руках а то что я должен обязательно делать сам то обьясни подробно по шагам
(attached: Lesson_14_-_Software_Engineering_-_TSIS_01.pdf, TSIS__01_Submission_Guide_1.pdf, tsis01-template_1.zip)

## Complete response
Начну с шаблона из архива и с того, что у меня уже записано по этому курсу.

Я собрал репозиторий `tsis01-24B031960.zip`: сайт, документы и автотесты. Всё, что требует ваших личных фактов и реальных действий, осталось пустым и помечено `⟦FILL⟧`, потому что за каждую строку отвечаете вы, а выдумывать факты о вас нельзя. Из шаблона пока не сделаны PDF и презентация, они в конце списка.

## Что уже сделано

- **Сайт (`src/`):** одна страница на казахском, русском и английском.
  - Есть кнопки `lang-kk`, `lang-ru`, `lang-en`, и они меняют `<html lang>`, title и description.
  - Есть все 8 блоков `data-section`, мобильная вёрстка, видимый фокус и ссылка «к содержимому».
  - Язык запоминается, работает и ссылка `?lang=kk`.
  - Предметы и проекты я взял из того, что вы рассказывали об учёбе: Smart Campus, BI, статистика, Academic Reading, блокчейн-презентация.
- **Автотесты:** 13 проверок на jsdom, все проходят, вывод сохранён в `docs/evidence/automated-run.txt`.
- **Документы:**
  - заполнены `requirements.csv` (9 FR, 7 NFR, 8 US, 8 AC, 2 итерации), `tests.csv` (19 строк), `01_requirements`, `02_content_privacy`, `03_design`;
  - сделаны диаграммы Mermaid (sitemap, sequence, component) и wireframes;
  - заполнены README, AGENTS, LICENSES и `submission.json` (ID, ФИО и группа «Thu, 14 - 17»).
- **Проверка перед релизом:** команда `npm run check` показывает все оставшиеся `⟦FILL⟧`, сейчас их 49.

## Что делаете вы, по шагам

**1. Заполните личное на сайте** (откройте `src/js/content.js` и `src/index.html`, найдите `⟦FILL`).
- Специальность и школа, хобби, достижения, внеучебная деятельность, планы: на казахском и русском в `content.js`, на английском в `index.html`.
- Email для связи и ссылка на репозиторий: в `CONFIG` в `content.js`.
- Проверьте, что описания 5 предметов правдивы.
- Казахский текст писал я, поэтому прочитайте его сами. Непереведённый или неточный текст считается невыполненным требованием.

**2. GitHub.**
1. Создайте публичный репозиторий `tsis01-24B031960` из шаблона курса.
2. Скопируйте в него содержимое папки из архива и делайте коммиты по частям, а не одним.
3. В репозитории не должно быть паролей, телефона, адреса и оценок.

**3. Хостинг InfinityFree.**
1. Зарегистрируйтесь, создайте аккаунт и бесплатный поддомен.
2. В File Manager откройте `htdocs` и загрузите содержимое `src/`, а не саму папку.
3. Откройте сайт по `https://…` и проверьте три языка на компьютере и телефоне.

**4. Реальные проверки и скриншоты.**
- Выполните T-14…T-19 в `tests.csv` и впишите результат и дату.
- Одну проверку должен сделать другой человек.
- Скриншоты kk, ru и en (компьютер и телефон) положите в `docs/evidence/`.

**5. Остальные доказательства.**
- **Vibe-платформа:** постройте или доработайте сайт в Bolt.new и сохраните точный первый промпт и первый рабочий результат в `docs/evidence/`.
- **ИИ-диалоги:** заполните `ai/exchange-01…06.md` настоящими диалогами (планирование, код, тесты, отладка, рефакторинг, ревью). Этот чат можно использовать как один из них.
- **Ревью кода:** дайте агенту код и требования, проверьте его замечания сами и заполните таблицу в `05_ai_review.md` (3 принятых, 1 исправленное, 1 отклонённое).
- **Чекпоинты:** `08_checkpoints.md` пишите только о тех, что реально были.
- **Рефлексия:** `07_reflection.md`, 400–600 слов, своими словами.
- **Деплой:** заполните `06_deployment.md`, `04_testing.md`, `02_Source.txt` и `04_Demo.txt`.

**6. Релиз.**
1. Запустите `npm run check`, он должен вывести «OK».
2. Заполните `submission.json` (`site_url`, `repo_url`, `vibe_platform`, `vibe_project_url`) и закоммитьте.
3. Выполните `git tag v1.0` и `git push origin v1.0`, затем `git rev-parse v1.0`, чтобы получить 40-символьный SHA.
4. Заполните форму MS Forms до 23:59 (UTC+5): ID, ФИО, группа, ссылка на сайт и репозиторий, SHA, платформа.

## Что не сделано
Я не успел собрать из md `01_Report.pdf`, `03_AI_Evidence.pdf` и `05_presentation.pptx`, а также положить их в `submission/`. Напишите, когда заполните `⟦FILL⟧`, и я соберу их из ваших файлов. Если сроки поджимают, сначала сделайте пункты 1–3 и 6: сайт и тег v1.0 важнее PDF.

## Output used
Repository structure, requirements list, the plan of steps and the split between what Claude does and what I must do.

## Problems found
Claude could not fill personal facts (major, school, hobbies, plans), real tests, real checkpoints or my own reflection; these had to come from me.

## Changes made
I filled the personal content and the docs myself and committed in several steps.

## Verification sources
Course slides and submission guide; npm test; git log.