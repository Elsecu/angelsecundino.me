# ANGELSECUNDINO.ME

Personal bilingual portfolio of Angel Secundino Sanchez — Cloud & DevOps.

## Local preview
No framework, build step or package installation is required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure
- `index.html`: introduction, about me, six featured projects, verified GitHub projects, stack, experience, credentials and contact.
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
English is default; Spanish translations are in data-es attributes. The GitHub public profile Elsecu confirms the linked projects. Additional LinkedIn credentials have not been independently verified, so no unverified certifications are claimed.
