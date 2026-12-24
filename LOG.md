# Log

What changed, why, and how it was checked. Newest first. Add an entry at every stage of work, before you commit.

Copy this for a new entry:

    ## <date>: <what changed, in a few words>

    What: the change, and the files it touched.
    Why: the reason, or the request it answers.
    Checked: what you ran and what you looked at. Say what you did not check.
    Next: anything left open.


## 24 December 2026: smaller phone header

What: the title no longer sits on top of the links on a phone (`darkroom.css`).
Why: it overlapped them.
Checked: `npm test` and `npm run build`.
Next: nothing planned.

## 24 December 2026: live on GitHub Pages

What: a public site at https://priyanshu-mishra.github.io/darkroom-simulator/, a workflow that runs the checks before every publish, a share image, a small header, `AGENTS.md` and this log. Files are now fetched relative to the page, so it works under `/darkroom-simulator/`.
Why: the owner asked for a live site per side quest, and for notes that let any agent carry on the work.
Checked: `npm test`, `npm run build`, and the live page in Chromium at 1440 and 390 px wide: no errors, nothing cut off at the sides.
Next: nothing planned.

## 23 December 2026: first version

What: moved out of the portfolio into its own repository, with a small Vite app around it and the checks from `src/room/check.mts`.
Why: so each side quest can be read, run and developed alone.
Checked: the checks and the build passed, and the page opened without errors in Chromium.
