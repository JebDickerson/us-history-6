# Weekly class page update

This repo is Mr. Dickerson's 6th grade US History page for families, published with
GitHub Pages at https://jebdickerson.github.io/us-history-6/2026-27/ from the `main` branch.
All content lives in `2026-27/data.js`. The page itself (`index.html`) rarely changes.

When Mr. Dickerson says "weekly update" (or similar), run the interview below, then make the update.

**Keep it short.** He wants this to save him time. If his planning doc already has notes for
the week, build the whole draft from it, send the preview, and ask only about real gaps, in a
few lines. No long tables or option lists unless he asks.

## The interview

Ask one question at a time, conversationally. Short answers, voice-to-text, and "same as last
week" or "skip" are all fine. Show the relevant current content from `data.js` when it helps
(e.g. list the upcoming dates before asking about changes).

1. **Dates.** Here's what's on the calendar now: [list upcoming dates]. Anything new (assessments,
   projects, homework, days off)? Does any of it differ by A Day / B Day? He may send a picture of
   his planning calendar: when a lesson spans two days, the first is A Day and the second B Day.
   Add every known assessment and day off, even weeks out. The page only shows the next 7 days
   under Coming up and folds the rest into "Later", so long lists are fine.
   **Reading his planning doc.** He keeps a Google Doc planning calendar (the link lives in the
   scheduled task and chat, never in this public repo). Read as text, its merged cells flatten,
   so don't trust which column a lesson lands in. Instead use `2026-27/school-days.json`, the
   school's official A-D calendar: C days are A Day classes and D days are B Day classes. Walk
   the lessons in order; each "UNIT X DAY n" takes the next A-type day and the next B-type day.
   A lesson that shows up in two week-rows is split across the weekend. Holidays (H) and
   planning days (P) have no class. The doc's "REMINDERS: To include in newsletter" rows are his
   own notes for families; use them as the starting draft for Do this and Anything else.
   Always show him the dates you rebuilt and get a confirm before using them.
2. **Changes.** Did any of those dates move or get cancelled?
3. **Do this.** Is there one thing families should do this week? (Fine to say nothing.)
4. **Learning.** In a sentence, what are students learning right now?
   **Thinking.** Which of the eight thinking moves are we leaning on? (Use the exact name from
   `thinkingMoves` in `data.js`.) Write a one-line `thinkingNote` tying it to this week's work.
5. **The moment.** What was the best moment in class this week? Upload 1 to 4 photos if you have
   them. Which one should lead? Flag any recognizable faces, names on papers or sketchbooks, and
   offer a crop. Faces are fine once he confirms none of those students have opt-outs.
6. **Dinner question.** What should families ask their student this week? And what does a good
   answer include, so a parent knows what to listen for?
7. **Unit check** (only ask if a unit is starting or ending): new unit's name, its big question,
   three or four key terms, what the summative looks like, and its first day.
8. **Anything else?** A reminder to feature, a policy to change, something to remove?

## Making the update

- Write the post text in Mr. Dickerson's voice: two or three sentences, plain and warm. Don't
  invent details he didn't give. If something is unclear, ask rather than guess.
- Post text and `thisWeek` lines shouldn't say "this week" or "next week" about anything that
  falls on different days for A Day and B Day. Point to Coming up instead, which shows each
  family their own dates.
- New dates and posts get `added: "<today>"` so returning families see them marked New.
- A moved date: change it and put the old one in `was`. Don't delete it and re-add.
- Set `updated` to today. Rewrite `thisWeek.learning` and `thisWeek.todo` (`todo: null` if none).
- Photos: resize to about 1100px on the long side, JPEG quality ~80, strip metadata, save in
  `2026-27/photos/` with a short descriptive filename. First photo in the list is the large one.
- Every unit: the reflection is a minor summative (`type: "minor"`), and a "Sketchbook due"
  entry (`type: "minor"`) goes on the same A/B dates as the unit's major summative.
- New post goes at the top of `posts`. Leave older posts in place; only the newest shows in
  full and the rest fold into "Earlier weeks".
- Unit change: update `unit` (number, name, starts, ends, bigQuestion, terms, summative, next)
  and fill in that unit's name in `units`. Terms can be `{ term, def }` to show a definition on
  tap; if he sends colleagues' vocab slides, use their definitions and flag any you change.
- Work on a branch named like `update-nov-16`, never directly on `main`. `main` is the live site.
- Before publishing, show a short summary of what's changing and a working preview. Build one
  self-contained HTML file (inline `data.js` with photos as base64 data URIs, replacing the
  `document.write` line that loads it; inline
  `school-days.json` in place of the fetch, drop the visit counter, title "Class Page Draft"),
  then open it in Playwright, click "Not sure", strip every <script>, and save the rendered HTML.
  Send that static file with SendUserFile (display "render"); his viewer shows a blank page if
  the content depends on scripts, and Artifact links don't open for him. He isn't a GitHub
  user; all review happens in chat.
- When he says "publish" or "yes", merge the branch into `main`, push, and delete the branch.

## After pushing

Give him the Friday email, ready to paste. Three lines plus the link, no more:

> Two things this week: [the most important date for each A/B day, or the one action].
> [One line about the moment of the week / new photos.]
> Everything's here: https://jebdickerson.github.io/us-history-6/2026-27/

## Rules

- Say "Indigenous" or "Indigenous Americans," never "Native peoples" or "Native Americans."
- Never add student last names, grades, or anything about an individual student's performance.
- Photo captions can use first names only if Mr. Dickerson includes them.
- Keep the "Good to know" reminders out of weekly posts unless he asks to feature one.
