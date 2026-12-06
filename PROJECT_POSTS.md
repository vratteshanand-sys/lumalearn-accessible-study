# LumaLearn — LinkedIn launch draft

Status: prepared only; not posted. This wording is safe before deployment because it links to source and does not claim the latest version is live.

## Copy-ready post

A study app should still work when you pause, switch pages or get an answer wrong.

That is what I focused on in my latest LumaLearn update.

LumaLearn is a small accessible study companion with a guided reading lesson, read-aloud support, comfortable text options and 10- or 25-minute focus sessions.

This round, I replaced the placeholder activity chart with recorded study dates, corrected the streak calculation and made the focus timer follow elapsed time. It also keeps running while you move between pages in the app.

Building with AI assistance helped me get started. Reviewing the behaviour and checking the edge cases is where I learned more.

It is still a one-lesson prototype. Progress stays in the current browser, and a full reload closes an unfinished timer. Build, TypeScript and date/timer regression checks passed; a full browser interaction check is still pending.

Source: https://github.com/vratteshanand-sys/lumalearn-accessible-study

What makes a study tool easier for you to return to?

#AccessibleLearning #StudentDeveloper #React #BuildInPublic #EdTech

## Visual sequence

1. Open Today and show the one-lesson scope.
2. Choose a wrong answer, retry and finish the lesson.
3. Start a focus session, navigate to Progress, then return.
4. Show the dated activity chart and local-only storage note.

Use actual screenshots or a short screen recording. Hide account details and personal data. Do not substitute generated screenshots for evidence.

## Add after deployment verification

Add the exact Vercel production URL returned by the service only after READY status and page/API checks. Do not reuse an old Base44 URL as proof of the new release.
