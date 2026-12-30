# ptpxstudio.com

The website for PT & PX Studio: plain HTML and CSS, hosted on GitHub Pages at https://ptpxstudio.com.

The current `index.html` is a placeholder. Its design, colors and wording can all be replaced. "PT & PX Studio" was guessed from the domain, so confirm the exact business name with the business owner.

## This repo is public

Anyone can read every file, commit message, branch name, pull request and comment here, including old versions. Deleting something later does not remove it from the history. Never put any of these in them:

- **Names of people**: owners, family, clients, contributors. Say "the business owner" or "the repo admin".
- **Personal information**: personal email addresses, phone numbers, home addresses, client details, or photos that carry location data.
- **Network information**: private IP addresses, internal hostnames, router, VPN or Wi-Fi details.
- **Machine-specific information**: usernames, home directory or other absolute local paths, computer names, local config files, logs, or screenshots that show any of these.
- **Secrets**: passwords, API keys, tokens.

The only exception is business information the business owner has approved for display on the site, such as a public contact email or a staff bio.

Before every commit, read the full diff and check it against this list. If something has already been pushed, stop and tell the repo admin; a follow-up commit won't remove it.

## Publishing

`main` is the live site. Merging to `main` publishes it, usually within a couple of minutes.

1. Start a new branch from the latest `main`.
2. Make the change and preview it (below).
3. Open a pull request that says what changed. Never push to `main` directly.
4. Merge only after the person you're working for has seen the preview and said yes.
5. Load https://ptpxstudio.com and check the change is there.
6. Delete the merged branch, on GitHub and locally. First check that its pull request shows as merged and nothing was pushed to it afterwards:

   ```
   git switch main && git pull --prune
   git push origin --delete BRANCH   # skip if GitHub already deleted it
   git branch -D BRANCH
   ```

   Never delete `main` or a branch with unmerged work.

To undo a bad change, revert its pull request and merge the revert.

## Previewing

Run `python3 -m http.server 8000` in the repo root and open http://localhost:8000. Check it at phone width (about 375px) as well as desktop.

## Rules

- **Leave `CNAME` and `.nojekyll` in the root, unchanged.** `CNAME` holds the site's domain. `.nojekyll` makes GitHub serve the files as they are.
- **Don't invent business facts.** Services, prices, credentials, testimonials and contact details come from the business owner. If something is missing, ask.
- **Only use images and fonts the business has the right to use.** Resize photos for the web before committing them; aim for under 500 KB each.
- **Keep `index.html` in the root and don't add a build step** (React, Astro, npm and so on) without asking the repo admin first. It needs a change to the Pages settings, which only the admin can make.

## What this hosting can't do

GitHub Pages serves static files only: no server code, database or logins. Contact forms, booking and payments need an outside service that is linked or embedded. GitHub doesn't allow Pages to be used mainly as an online store, so raise it with the repo admin before building one.

## Ask the repo admin about

The domain, DNS, email on the domain, HTTPS, and repo or Pages settings.
