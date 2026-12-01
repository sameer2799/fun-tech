# Bloom SQL (prototype)
React + Vite. Progress lives in localStorage (see `src/lib/storage.js` – swap for Supabase later).

    npm install && npm run dev
    # Deploy: push to GitHub, import in Vercel (framework: Vite, defaults work)

Add questions in `src/data/sqlQuestions.js` and set `level` to `simple`, `intermediate`, or `advanced`. The question bank is grouped by difficulty tier. Add encouragement lines in `src/data/messages.js`.
Answer checking is rule-based (`src/lib/evaluate.js`); replace it with a sql.js (in-browser SQLite) result comparison later without touching the UI.

The progress menu keeps points, rank, streak, completion, and badges together. Use the header button to switch between light and dark themes.
