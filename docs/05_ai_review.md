# Agentic code review

Reviewer: Claude (claude.ai, model Claude Sonnet 5.5), in the chat that generated the code, 2026-12-06 (ai/exchange-04.md).
Given: docs/requirements.csv, AGENTS.md, src/index.html, css/style.css, js/content.js, js/app.js.
Criteria: requirements, security, accessibility, maintainability.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | On mobile the sticky header takes too much space: 8 links wrap onto 3 lines | accepted | At 375 px the header covered a large part of the screen (NFR-01, US-04) | commit 8ea0991; src/css/style.css `@media (max-width: 34rem)`; T-14 |
| R-02 | Hide the "Repository" link while CONFIG.repo is not filled in | corrected | CONFIG.repo was filled, but with the GitHub profile, not the repository. I set it to the repository URL and kept the hide-if-empty guard as a fallback | commit 8ea0991; src/js/content.js CONFIG.repo; src/js/app.js setupLinks(); T-17 |
| R-03 | The privacy text says "no cookies", but the hosting provider may set its own cookies | accepted | The free host runs its own anti-bot check and can set a technical cookie, so "no cookies" was not accurate | commit 8ea0991; privacy text in src/index.html and src/js/content.js (kk, ru) |
| R-04 | Add Content-Security-Policy `default-src 'self'; img-src 'self' data:` | accepted | The site uses no inline or third-party scripts, so the policy does not break it (NFR-05) | commit 8ea0991; src/index.html meta tag; checked in Chrome with no console errors |
| R-05 | Without JavaScript the KK and RU buttons do nothing and the user does not know why | rejected | The full English text is in the HTML, so a visitor without JavaScript can still read everything; a no-JS message is planned as the next improvement | docs/07_reflection.md (Next improvement); docs/03_design.md decision 2 |
| R-06 | Hide the email from spam bots (obfuscation) | rejected | Obfuscation makes the contact link worse for screen readers and keyboard users; spam risk for a student site is low | ai/exchange-04.md; src/js/content.js CONFIG.email |
