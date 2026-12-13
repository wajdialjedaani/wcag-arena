# Handoff: publish WCAG Arena (GitHub Pages + Supabase)

You are Claude Code running on Wajdi's laptop, in the folder that contains this file.
The website is **finished and tested**. Your job is only to publish it and connect the database.
Do not redesign or rewrite the site. Work through the steps in order and report the live URL at the end.

## Facts

| Item | Value |
| --- | --- |
| GitHub account | `wajdialjedaani` |
| Repository to create | `wajdialjedaani/wcag-arena` (public — GitHub Pages on a free plan needs public) |
| Expected site URL | https://wajdialjedaani.github.io/wcag-arena/ |
| Supabase project ref | `kuqqanqpkpopwpujpifz` |
| Supabase project URL | https://kuqqanqpkpopwpujpifz.supabase.co |
| Database script | `supabase/schema.sql` |
| Front-end settings | `assets/config.js` (`supabaseUrl`, `supabaseKey`) |

The folder is already a git repo on branch `main` with one commit. It is a static site (no build step): `index.html` + `assets/`. A `.nojekyll` file is included.

## 1. GitHub: create the repo and push

```bash
gh auth status            # if not logged in: gh auth login (let Wajdi complete it in the browser)
git status                # should be clean
gh repo create wajdialjedaani/wcag-arena --public --source . --remote origin --push \
  --description "Bilingual WCAG 2.2 practice quiz with leaderboards"
```

If the repo already exists, add it as `origin` and `git push -u origin main` instead.

## 2. GitHub Pages: serve from `main` / root

```bash
gh api -X POST repos/wajdialjedaani/wcag-arena/pages \
  -f "source[branch]=main" -f "source[path]=/"
# If it says Pages already exists, update instead:
# gh api -X PUT repos/wajdialjedaani/wcag-arena/pages -f "source[branch]=main" -f "source[path]=/"
gh api repos/wajdialjedaani/wcag-arena/pages --jq '.html_url,.status'
```

## 3. Supabase: create the tables and functions

Preferred: the Supabase MCP server Wajdi set up for this project (`kuqqanqpkpopwpujpifz`). Apply the **entire** contents of `supabase/schema.sql` as one migration named `wcag_arena_leaderboard` (for example with the `apply_migration` tool). The script is idempotent and was tested on Postgres 16.

Fallbacks, in order:
- Supabase CLI: `supabase link --project-ref kuqqanqpkpopwpujpifz`, then copy the file to `supabase/migrations/20261214000000_wcag_arena.sql` and run `supabase db push`.
- Ask Wajdi to paste `supabase/schema.sql` into Dashboard → SQL Editor → New query → Run.

What the script creates: tables `players` and `scores` (Row Level Security on, **no policies**, so the public key can't read them), RPC functions `register_player`, `submit_score` and `get_leaderboard` (granted to `anon`), and a view `organiser_results` for Wajdi only.

## 4. Put the public key in the site

Get the **anon** key or the **publishable** key (`sb_publishable_…`) via the MCP (`get_publishable_keys` / `get_anon_key`) or Dashboard → Project Settings → API Keys.

**Never use the `service_role` or `sb_secret_…` key** — this file is published to a public website.

Edit `assets/config.js`:

```js
supabaseUrl: "https://kuqqanqpkpopwpujpifz.supabase.co",
supabaseKey: "<anon or publishable key>",
```

## 5. Verify the database from the command line

```bash
URL=https://kuqqanqpkpopwpujpifz.supabase.co; KEY='<the key>'
H=(-H "apikey: $KEY" -H "Content-Type: application/json")
# add -H "Authorization: Bearer $KEY" only if the key starts with eyJ (legacy anon JWT)

curl -s "${H[@]}" -X POST "$URL/rest/v1/rpc/get_leaderboard" -d '{"p_mode":"code"}'   # expect []
curl -s "${H[@]}" "$URL/rest/v1/players?select=*"   # expect an error / permission denied — NOT rows
```

Optionally do one end-to-end test (register a test player, submit 7/10 in 30000 ms, read the leaderboard), then delete the test player with SQL so the board starts empty:
`delete from public.players where email = 'test@example.com';` (scores cascade).

## 6. Publish and check the live site

```bash
git add assets/config.js
git commit -m "Connect leaderboard to Supabase"
git push
gh api repos/wajdialjedaani/wcag-arena/pages/builds/latest --jq '.status'   # wait for "built"
```

Open https://wajdialjedaani.github.io/wcag-arena/ and confirm:
- The yellow "Demo mode" banner is **gone** (it shows only when config.js has no key).
- Join with a test name → play a round → result says "You are ranked #… of …".
- Leaderboard shows the entry. Then delete that test player as in step 5.
- The العربية button switches to Arabic, right-to-left.

## 7. Report back to Wajdi

Give him: the live URL, the repo URL, and where to see participants' contact details
(Supabase → Table Editor → `players`, or run `select * from organiser_results order by best_score desc;` in the SQL Editor).

## Known limits (tell Wajdi, don't fix unless asked)

- Scoring happens in the browser; the database only checks plausibility (10 questions, 0–10 correct, ≥ 10 s, one submit per 10 s). A technical user could post a fake score through the API.
- Players are matched by email; re-joining with the same email updates the name and phone.
- Fonts load from Google Fonts; the site falls back to system fonts if blocked.
