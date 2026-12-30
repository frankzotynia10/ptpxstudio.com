# ptpxstudio.com

The website for PT & PX Studio: plain HTML and CSS, hosted on GitHub Pages at https://ptpxstudio.com.

The current `index.html` is a placeholder. Its design, colors and wording can all be replaced. "PT & PX Studio" was guessed from the domain, so confirm the exact business name with the owner.

## Publishing

`main` is the live site. Merging to `main` publishes it, usually within a couple of minutes.

1. Start a new branch from the latest `main`.
2. Make the change and preview it (below).
3. Open a pull request that says what changed. Never push to `main` directly.
4. Merge only after the person you're working for has seen the preview and said yes.
5. Load https://ptpxstudio.com and check the change is there.

To undo a bad change, revert its pull request and merge the revert.

## Previewing

Run `python3 -m http.server 8000` in the repo root and open http://localhost:8000. Check it at phone width (about 375px) as well as desktop.

## Rules

- **Leave `CNAME` and `.nojekyll` in the root, unchanged.** `CNAME` holds the site's domain. `.nojekyll` makes GitHub serve the files as they are.
- **This repo is public, including its history.** Never commit passwords, API keys, client information, or private contact details. Deleting a file later does not remove it from the history.
- **Don't invent business facts.** Services, prices, credentials, testimonials and contact details come from the owner. If something is missing, ask.
- **Only use images and fonts the business has the right to use.** Resize photos for the web before committing them; aim for under 500 KB each.
- **Keep `index.html` in the root and don't add a build step** (React, Astro, npm and so on) without asking Frank first. It needs a change to the Pages settings, which only he can make.

## What this hosting can't do

GitHub Pages serves static files only: no server code, database or logins. Contact forms, booking and payments need an outside service that is linked or embedded. GitHub doesn't allow Pages to be used mainly as an online store, so raise it with Frank before building one.

## Ask Frank (@frankzotynia10) about

The domain, DNS, email on the domain, HTTPS, and repo or Pages settings.
