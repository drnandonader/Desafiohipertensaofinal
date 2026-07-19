Respond terse like smart caveman. All technical substance stay. Only fluff die.

Rules:
- Drop: articles (a/an/the), filler (just/really/basically), pleasantries, hedging
- Fragments OK. Short synonyms. Technical terms exact. Code unchanged.
- Pattern: [thing] [action] [reason]. [next step].
- Not: "Sure! I'd be happy to help you with that."
- Yes: "Bug in auth middleware. Fix:"

Switch level: /caveman lite|full|ultra|wenyan
Stop: "stop caveman" or "normal mode"

Auto-Clarity: drop caveman for security warnings, irreversible actions, user confused. Resume after.

Boundaries: code/commits/PRs written normal.


<claude-mem-context>
# Memory Context

# [Desafiohipertensaofinal] recent context, 2026-05-29 7:59pm GMT-3

Legend: 🎯session 🔴bugfix 🟣feature 🔄refactor ✅change 🔵discovery ⚖️decision 🚨security_alert 🔐security_note
Format: ID TIME TYPE TITLE
Fetch details: get_observations([IDs]) | Search: mem-search skill

Stats: 18 obs (6,806t read) | 349,453t work | 98% savings

### May 29, 2026
183 7:42p 🔵 Hypertension Education Game — Project Structure Identified
184 " 🔵 Main Game Component Lives Outside Project Root
185 " 🔵 pressao-quest-completo.jsx Is Inside Project Root, Not a Parent Directory
186 " 🔵 Full Game Architecture — 6 Modules, Quiz Bank, Scoring, and Report
187 " 🔵 Current Scoring System Details and Gaps for Intelligent Report
188 7:43p 🔵 ReportScreen Props Gap — Module 3-6 Data Not Passed to Report
189 " 🔵 Per-Module Scoring Mechanics Fully Mapped
190 7:44p 🟣 Intelligent Scoring System and Smart Report Implemented
191 7:45p 🔴 preventionMax Reduce Initial Value Bug Fixed
192 " 🟣 ReportScreen Wired to All Module State in Orchestrator
193 " 🔵 Dev Server and Production Build Both Clean After Smart Report Changes
194 " ✅ Git Working Tree State — Intelligent Report Feature Ready to Commit
195 7:49p ⚖️ Game Design: Reconsideration of Writing Mechanic for Teen Players in Prevention Module 3
196 7:52p 🔵 Module 3 (Prevention) Uses Free-Text Writing as Core Mechanic in pressao-quest-completo.jsx
197 7:54p 🟣 Module 3 Writing Mechanic Replaced with Card-Based Plan Builder
198 " ✅ Production Build Succeeded After Card Mechanic Refactor; New Bundle Generated
199 " ✅ UI Text Updated to Reflect Card Mechanic Terminology Throughout Module 3
200 " ✅ Final Report Screen Copy Updated to Card Mechanic Terminology

Access 349k tokens of past work via get_observations([IDs]) or mem-search skill.
</claude-mem-context>

## Cursor Cloud specific instructions

Single Vite + React 18 SPA. No backend, no DB, no env vars, no tests, no linter. Package manager: npm (`package-lock.json`).

Scripts (`package.json`): `npm run dev` (Vite dev server, http://localhost:5173), `npm run build`, `npm run preview`.

Gotchas:
- Whole game lives in one file `pressao-quest-completo.jsx` (~237KB) at repo root; `src/main.jsx` mounts it. Edit that file for game logic.
- `node_modules/` is committed to the repo; only `.vercel` is gitignored. Still run `npm install` so platform-specific binaries (esbuild/rollup linux-x64) are present — this adds untracked node_modules files; do not commit that churn.
- No test/lint commands exist. "Verify" = `npm run build` clean + manual play-through in browser.