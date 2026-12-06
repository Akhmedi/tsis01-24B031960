Reviewer: Claude (model sonnet 5), in the chat that generated the code, 2026-12-06.
Given: docs/requirements.csv, AGENTS.md, src/index.html, css/style.css, js/content.js, js/app.js.
Criteria: requirements, security, accessibility, maintainability.

| ID | Suggestion | Decision | Reason | Evidence |
| R-01 | On mobile, the sticky header takes up too much space: 8 links wrap onto 3 lines | accepted | needed | docs/evidence and tests.csv |
| R-02 | While CONFIG.repo is not filled in, the "Repository" link points to #projects instead of the repository. | accepted | needed | docs/evidence and tests.csv |
| R-03 | The privacy text says "no cookies", but the hosting provider may set its own cookies. | accepted | needed | docs/evidence and tests.csv |
| R-04 | Add Content-Security-Policy: <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:"> | corrected | needed | docs/evidence and tests.csv |
| R-05 | Without JavaScript, the KK and RU buttons do nothing, and the user doesn't know why. | rejected | no need | no need |
