# Point & Pixel Studio

Source for [ptpxstudio.com](https://ptpxstudio.com). Plain HTML and CSS, hosted on GitHub Pages.

**Status:** home and services pages. A pricing page will follow once prices are confirmed.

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
| `services.html` | The services page |
| `styles.css`, `script.js` | Styles and small interactions, shared by all pages |
| `images/`, `fonts/` | Logo, icons, share image and the Poppins font |
| `robots.txt`, `sitemap.xml` | For search engines |
| `CNAME` | The site's domain. Don't change it. |
| `.nojekyll` | Makes GitHub serve the files as they are. Don't delete it. |
| `AGENTS.md` | Rules for AI agents, and worth reading for people too |
| `CLAUDE.md` | Loads `AGENTS.md` for Claude Code |

This repo is public. Don't commit personal information or secrets; `AGENTS.md` has the full list.
