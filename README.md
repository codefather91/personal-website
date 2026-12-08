# Kanav — Personal Website

A static, multi-page personal website using an editorial layout and a warm, blue-toned palette.

## Color palette

Light mode uses softened sand and blue tints for large surfaces so the photo remains the strongest color. Copper and blue-grey stay as accents.
- Ink Black `#0C121A`
- Copper `#AF7546`
- Ink Black 2 `#010710`
- Powder Blue `#9FC3E9`
- Blue Grey `#6C95C7`
- Shadow Grey `#2F272E`
- Desert Sand `#D8BFAB`
- Typography: Cormorant Garamond + Inter

## Structure
- `/` Home
- `/about/`
- `/work/`, `/work/experience/`, `/work/projects/`, `/work/skills/`
- `/work/projects/connex/`
- `/work/projects/coffee-brew-logger/`
- `/life/`, `/life/coffee/`, `/life/coffee/brews/`, `/life/coffee/guides/`, `/life/coffee/equipment/`
- `/life/rides/`, `/life/rides/journal/`, `/life/rides/routes/`
- `/writing/`
- `/resume/`
- `/contact/`
- `/assets/site.css`, `/assets/site.js`, `/assets/favicon.svg`

## Preview locally
Because this is a static site, you can open `index.html` directly in a browser. For a more reliable local preview, run a local static server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing
1. Add your portrait and selected coffee / motorcycle photographs. Use compressed WebP or AVIF images and descriptive alt text.
2. Replace the abstract hero artwork with a real photograph if desired. The current art is CSS-generated and requires no external image file.
3. Add verified company names, roles, dates and outcomes to `/work/experience/`.
4. Add accurate project descriptions, screenshots, status and links for CONNEX and Coffee Brew Logger.
5. Add only brew notes, routes and writing you want public.
6. Add your public email, LinkedIn and GitHub profile links to `/contact/`.
7. Add your approved resume PDF as `assets/resume.pdf` and add a download link on `/resume/`.
8. Review all copy and remove any editorial placeholders before launch.

## GitHub Pages note
This package uses root-absolute paths such as `/assets/site.css` and `/work/`. It is ready for a custom domain or a GitHub Pages user site. If publishing as a project site at `username.github.io/repository-name/`, update links to include the repository base path or configure a custom domain.

## Content integrity
No employer names, role history, metrics, contact details, public handles, ride details or resume claims have been invented. The site intentionally marks areas that need your confirmation.
