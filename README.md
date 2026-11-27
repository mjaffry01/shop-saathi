# Shop Saathi · दुकान साथी

A gentle, bilingual 90-day interactive course for adults practising small-shop skills.

## Open the course

GitHub Pages: https://mjaffry01.github.io/shop-saathi/

Or download the repository and open `index.html` in a browser. No build step or API keys are required.

## Included

- 90 days with 100 scheduled practice questions per day (9,000 slots with intentional repetition and varied examples).
- English and Hindi questions, answers, explanations and communication cards.
- Calculator, optional device text-to-speech, hints, short practice sets and breaks.
- Customer care, honest selling, safe refusal, money, stock, suppliers and basic profit.
- Stars, effort tracking, learner-chosen rewards, practical activity records and printable worksheets.
- Local browser progress with JSON export/import. There is no server-side learner database.

Days 1–50 keep the foundations very simple. Days 51–75 add operations gradually. Days 76–90 introduce supported shop decisions. Repeat days to match comfort and understanding; completing 100 questions is never compulsory.

## Progress and privacy

Progress stays in this browser on this website. It is not uploaded to GitHub. Export a backup before changing devices, clearing browser data or upgrading. To move from the downloaded HTML to this website, export from the old course and import under Progress on this site. Browser speech services may require connectivity; installed Hindi voices vary by device.

Never commit personal progress backups, learner details or credentials.

## Maintain and upgrade

- `course.js`: curriculum, bilingual scenarios and deterministic day-question generation.
- `app.js`: interactions, calculator, rewards, progress and print/export features.
- `index.html`: accessible page shell, layout and styling.
- `tests/verify.cjs`: numeric answer and interaction checks using Node's built-in modules.

Run `node tests/verify.cjs` after edits. Preserve the localStorage key `shop-saathi-v1`, record schema and stable question IDs when changes are compatible. When question meanings or answer structures change, add a reviewed progress migration instead of silently reusing old records.

GitHub Pages deploys from the root of `main`; future commits to `main` update the published course.

## Educational scope

This is an original educational starter course, not a clinical treatment or validated assessment. Quiz scores do not establish readiness to operate a shop independently. Use short sessions, communication supports and supervised practical tasks suited to the learner's preferences. No fluent speech, eye contact or mental arithmetic is required for rewards.
