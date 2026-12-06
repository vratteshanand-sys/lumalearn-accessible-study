# LumaLearn release preparation

Accessible study prototype with one guided reading lesson, read-aloud support, display preferences and a focus timer.

## Current status

Source fixes and launch preparation are tracked in this repository. Vercel deployment is blocked pending authorization of the existing project workspace. There is no verified Vercel production URL for this release. LinkedIn content is drafted, not posted.

## Vercel settings

Import this GitHub repository with **Root Directory left at the repository root**. The committed `vercel.json` supplies its build settings. Do not select an inner artifact folder: the pnpm projects use shared workspace libraries.

Runtime: Node.js 24. Install uses pinned pnpm 11.25.0, the frozen lockfile, selected workspace dependencies and disabled lifecycle scripts. Build: `npm run build:vercel`. Output: `artifacts/lumalearn-study/dist/public`. `PORT` and `BASE_PATH` are supplied by the build command; no secrets are needed for the frontend.

## Verified checks

Production build and TypeScript passed. Five date/timer regression tests passed in the default timezone and America/New_York. Browser smoke testing was attempted but could not launch Chromium; do not describe it as completed.

## Release verification

1. Deploy the main-branch commit and wait for READY. A queued deployment is not evidence that it is live.
2. Open the returned production URL and test navigation/deep links, empty states and mobile layout.
3. Recheck saved data and error feedback on the deployed origin; browser storage is separate for each origin.

## Scope and limitations

One lesson. Local browser progress only. No cloud account or paid AI. Focus survives in-app navigation but not a full reload. Historical activity dates were not invented for older totals.

## Launch materials

Use `PROJECT_POSTS.md` for the separate LinkedIn draft and an actual screenshot/recording sequence. Post only wording that matches the version you checked. The current draft deliberately does not claim a new live deployment.

## Rollback

Vercel retains earlier deployments. Promote the previous known-good production deployment if a release check fails. Revert the source release commit rather than force-pushing history. Do not clear users' browser data as part of rollback.
