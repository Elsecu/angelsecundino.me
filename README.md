# ANGELSECUNDINO.ME

Personal bilingual portfolio of Angel Secundino Sanchez — Information Technology student focused on cloud, networking, cybersecurity and infrastructure.

## Local preview
No framework, build step or package installation is required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure
- `index.html`: concise introduction and selected project links.
- `about.html`: personal background, interests and goals.
- `projects.html`: six featured projects, technical diagrams and four additional GitHub repositories (including this portfolio).
- `skills.html`: current technical skills and technologies used in projects.
- `experience.html`: employment, education and credentials.
- `contact.html`: contact channels and optional CV download.
- Each page is a real, directly accessible HTML document. Shared CSS and JavaScript keep navigation, translation and theme consistent. Relative links work on static hosting and GitHub Pages project paths.
- `styles.css`: responsive layouts, light/dark themes, interactive technical-focus panel, architecture graphics, reading progress, viewport reveals and interactive transitions and motion with reduced-motion support.
- `app.js`: language and theme preferences, optional CV downloads, and an accessible same-page project image viewer.
- `assets/`: site artwork and approved public assets.
- `images_pro/`: original cover images supplied by the owner for all six featured projects and the site favicon (`logo.svg`).
- `.gitignore`: safeguards for private documents, credentials, local configuration and generated files.

Project cover images open in a modal viewer with zoom, close button, backdrop dismissal and Escape. Original image links also work when JavaScript is disabled.

## Updating CVs
The site does NOT generate CVs. The download button stays hidden per language until an official PDF is supplied and approved for publication.
1. Place reviewed PDFs under `assets/` (for example `cv-en.pdf` and `cv-es.pdf`).
2. Set `cvFiles` in `app.js` to their relative paths, e.g. `{ en: "assets/cv-en.pdf", es: "assets/cv-es.pdf" }`.
3. PDFs are deliberately ignored by Git. Only add explicit exceptions in `.gitignore` after checking the documents contain no unwanted personal information.
4. Do not deploy the private PDFs or other ignored documents merely by copying the entire project directory.

## Version control and privacy
Before staging, verify that your Git repository root is this project directory, not a parent directory or another repository. Review staged files before a commit. A .gitignore does not untrack already committed files or remove secrets from Git history. Never commit real credentials, private files or tokens. Static HTML, CSS and JS are public to visitors after deployment; do not embed secrets.

## Content and sources
English is default; Spanish translations are in data-es attributes. The color theme defaults to the device's system preference; the manual language and theme settings persist across all pages. Layout adapts to desktop, tablet and mobile. On small screens, the main navigation is a horizontal swipeable row with the current page kept in view.

The current professional profile is based on the owner's latest questionnaire. The TSU is completed and the Information Technology and Digital Innovation Engineering degree is in progress (seventh academic term). NASSCO employment is 2020–2024. The four AWS Academy courses are listed as completed training, not independent AWS professional certifications. CCNA and AWS Academy Cloud Operations are in preparation. English is B2 with both iTEP and TOEIC confirmed by the owner. The original nine projects are retained and this portfolio is included as the tenth project.

CV download buttons remain disabled until revised PDFs are provided and approved for publication. No professional photo has been added.
