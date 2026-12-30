# PT & PX Studio

Source for [ptpxstudio.com](https://ptpxstudio.com). Plain HTML and CSS, hosted on GitHub Pages.

**Status:** placeholder page is live; the full site is in progress.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Make a change

1. Create a branch from the latest `main`.
2. Edit, then preview on desktop and phone widths.
3. Open a pull request.
4. Merge it. The live site updates within a couple of minutes.

## Files

| File | What it is |
|---|---|
| `index.html` | The home page |
| `CNAME` | The site's domain. Don't change it. |
| `.nojekyll` | Makes GitHub serve the files as they are. Don't delete it. |
| `AGENTS.md` | Rules for AI agents, and worth reading for people too |
| `CLAUDE.md` | Loads `AGENTS.md` for Claude Code |

This repo is public. Don't commit personal information or secrets; `AGENTS.md` has the full list.
