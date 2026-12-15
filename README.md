# ANGELSECUNDINO.ME

Personal bilingual portfolio of Angel Secundino Sanchez — Cloud & DevOps.

## Local preview
No framework, build step or package installation is required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure
- `index.html`: concise introduction and selected project links.
- `about.html`: personal background, interests and goals.
- `projects.html`: six featured projects, technical diagrams and additional GitHub repositories.
- `skills.html`: nine technical skill categories.
- `experience.html`: employment, education and credentials.
- `contact.html`: contact channels and optional CV download.
- Each page is a real, directly accessible HTML document. Shared CSS and JavaScript keep navigation, translation and theme consistent. Relative links work on static hosting and GitHub Pages project paths.
- `styles.css`: responsive layouts, light/dark themes, original architecture graphics and motion with reduced-motion support.
- `app.js`: language and theme preferences, optional CV downloads.
- `assets/`: site artwork and approved public assets.
- `.gitignore`: safeguards for private documents, credentials, local configuration and generated files.

## Updating CVs
The site does NOT generate CVs. The download button stays hidden per language until an official PDF is supplied and approved for publication.
1. Place reviewed PDFs under `assets/` (for example `cv-en.pdf` and `cv-es.pdf`).
2. Set `cvFiles` in `app.js` to their relative paths, e.g. `{ en: "assets/cv-en.pdf", es: "assets/cv-es.pdf" }`.
3. PDFs are deliberately ignored by Git. Only add explicit exceptions in `.gitignore` after checking the documents contain no unwanted personal information.
4. Do not deploy the private PDFs or other ignored documents merely by copying the entire project directory.

## Version control and privacy
Before staging, verify that your Git repository root is this project directory, not a parent directory or another repository. Review staged files before a commit. A .gitignore does not untrack already committed files or remove secrets from Git history. Never commit real credentials, private files or tokens. Static HTML, CSS and JS are public to visitors after deployment; do not embed secrets.

## Content and sources
English is default; Spanish translations are in data-es attributes. Language and color theme preferences persist across pages using localStorage. Layout adapts to desktop, tablet and mobile, with reduced-motion support. The GitHub public profile Elsecu confirms the linked projects. Technical skills, NASSCO experience, education, Stock-Flow and Resilium details were expanded using both user-provided CVs. The Spanish CV lists English B1, while the English CV lists B2 (TOEIC); the site retains the previously confirmed B2 level and iTEP Academic credential. Additional LinkedIn credentials have not been independently verified. The original CV PDFs could not be copied into the workspace; CV downloads are still disabled until the files are placed locally.
