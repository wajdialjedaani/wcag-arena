# WCAG Arena — WCAG 2.2 challenge

A bilingual (English / Arabic) quiz site for learning WCAG 2.2, hosted on GitHub Pages.

- **Code challenge**: 69 questions in four categories, the WCAG POUR principles (Perceivable 18, Operable 19, Understandable 17, Robust 15), or a mixed round across all four. Pick the accessible HTML/CSS snippet from five, or name the success criterion a snippet fails. After each answer, a "Who this helps" box names the disability groups and explains how the criterion helps them.
- **UI screens challenge**: 47 questions in the same four POUR categories (Perceivable 12, Operable 12, Understandable 11, Robust 12), or a mixed round. Compare five screen designs and pick the one that passes. Robust questions show what a screen reader says for each design.
- **Examples library**: every question shown as failing and passing examples, filterable by principle, level (A, AA, new in 2.2), affected disability group and text search.
- **Leaderboards**: one per challenge and per category (code, code-p, code-o, code-u, code-r, ui, ui-p, ui-o, ui-u, ui-r). Best round per player, ties broken by faster time.
- **Light and dark mode**: follows the device setting; the header button switches and remembers the choice.

Each round is 10 random questions, 10 points per correct answer, no time limit.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Page shell |
| `assets/app.js` | Routing, quiz engine, leaderboard, library, join form |
| `assets/data.js` | Success criteria, disability groups, all interface text (EN + AR) |
| `assets/questions-code.js`, `questions-code-more.js` | Code challenge questions (the second file adds a fifth option to the originals and 12 new questions) |
| `assets/questions-ui.js`, `questions-ui-more.js` | UI challenge questions (the second file adds 35 questions and a fifth option to the originals) |
| `assets/mockups.js` | Draws the UI screen mock-ups as SVG |
| `assets/config.js` | Supabase URL and public key |
| `supabase/schema.sql` | Database tables and functions |

## Connecting the leaderboard (Supabase)

1. In Supabase, open your project → **SQL Editor** → **New query**, paste all of `supabase/schema.sql`, and select **Run**.
2. Go to **Project Settings → API Keys** and copy the **anon** (or **publishable**) key.
3. Put the Project URL and key in `assets/config.js`.

Until step 3 is done the site runs in **demo mode** and keeps scores in each browser only.

**Privacy:** email and phone are stored in the `players` table, which the public key cannot read. Only the display name and scores are returned to the website. To see everyone's contact details, open **Table Editor → players**, or query the `organiser_results` view in the SQL Editor.

**Limits to know:** scoring happens in the browser and the database only checks that a round is plausible (10 questions, 0–10 correct, at least 10 seconds). Someone technical could still submit a fake score through the API. Players are matched by email, so registering again with the same email updates that player's name and phone.

## Adding questions

Copy an existing entry in `questions-code.js` or `questions-ui.js`. Each question needs `id`, `sc` (a key in `window.SC` in `data.js`), `dis`, English and Arabic `prompt` and `explain`, and five options with exactly one `ok: true` (identify questions list four choices; the game adds a fifth). The question's principle is the first digit of `sc`, so it joins that category automatically. To use a new success criterion, add it to `window.SC` first.

## Running locally

Any static server works, for example `python3 -m http.server 8000`, then open http://localhost:8000.
