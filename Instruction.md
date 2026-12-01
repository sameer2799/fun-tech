Project Title: Tech Learning App

Background: My colleagues cum close friends are struggling with their tech confidence. They are not confident with their tech skills, which are fading because since last year they are working on lame ass quality checks work on excel, which is nowhere technical or relevant to their interest. So I want to make a fun and engaging app through which they can refresh their knowledge. Also the company has hired many interns whom we have to train, so they also dont feel embarassed if interns ask questions and they cant answer it clearly.

Prompt:
lets make an engaging, fun and personalised tech learning app. for now lets prototype and focus on sql only. use a proper and simple react framework which i can deploy on vercel and for now use local storage, later we will add login and if required use supabase for db. We will use a structured learning system. questions, answers, hints, options, answer accompanied with explanation, answers should not be hardfixed, we need to find a way for answers to be flexible (this might be complicated), because answers can be correct in multiple ways espacially in sql, also we will see later if code execution is possible. keep code modular and professional. on ui, things should be organised questions at one place, and answers or options or writing area, hints, etc at good places. We will add a personalised award system for correct answers, encouragement for corrections or wrong answers, or I may later add personal messages (what they like and those things) of encouragement, remember objective is engaging, fun and interesting, also my primary audience are female friends, so account for that, like k-pop music, dance, kannada and tamil songs, food and flowers. probably ask for personalised options when they first visit the site.

Response and context:

Build passes. Now I'm sanity-testing the flexible answer checker on a few SQL variants, then I'll zip the project.

Bloom SQL prototype is in tech-learn.zip (React 18 + Vite). It builds cleanly and the answer checker passed my test cases.

Run and deploy

npm install && npm run dev
Push to GitHub, then import in Vercel. Vite is auto-detected, so no config is needed.

Structure

data/sqlQuestions.js: questions, options, hints, explanations, accepted solutions
data/messages.js: interests and encouragement lines
lib/evaluate.js: answer checking
lib/rewards.js: points, ranks, badges
lib/storage.js: the only file that touches localStorage, so you swap in Supabase here later
components/: Onboarding, Header, QuestionNav, QuestionPanel (question and table), AnswerPanel (editor or options, hints), Feedback

Flexible answers

Queries are normalised (case, whitespace, comments, quotes, operator spacing).
Each question defines rule groups, and each group lists several accepted patterns. For example, salary > 60000 and 60000 < salary both pass, and so do IN ('x') and = 'x'.
Each failed group gives its own tip, e.g. "use > not >=". Common mistakes can also be flagged, such as COUNT inside WHERE.
After 2 failed attempts, one accepted solution is shown.
Limitation: it is pattern-based, so unusual but valid forms (aliases like e.name, subqueries) can be marked wrong.
Proper fix: run the SQL in-browser with sql.js (SQLite in WASM) and compare result sets. It plugs into evaluate() without UI changes. I'd suggest doing this next.

Fun and personalised

First visit asks for a name and interests (K-pop, dance, Kannada, Tamil, food, flowers). It can be edited later from the header.
Correct answers earn points (fewer with hints or retries), streaks, a flower-themed rank (Seed to Garden), and badges.
Wrong answers get an encouragement line in the chosen flavour (original lines, no lyrics), plus specific tips.
Palette is plum, magenta, and marigold. Fonts are Baloo 2, DM Sans, and JetBrains Mono.

Content so far: 7 questions in 2 chapters (4 write-SQL, 2 multiple choice, one HAVING), on a small employees table.

Caveats

I did not run it in a browser, only the build and the checker tests.
The Kannada and Tamil phrases are short and simple. Please have a native speaker review them before sharing.

Next steps, in order of value:

sql.js execution
More questions and chapters (joins, subqueries)
Per-person custom messages
Login and Supabase
Tech learn
ZIP

Prompt 2: ok great have a questions bank module, where I can add custom questions or if required import bulk questions from some site if possible (find websites also for me, where I can get good sql exercises).

Reponse: Searches done, and I've noted the bank module in the project notes. Building the module now: a serializable question format, add and import tools, and a "My questions" manager.