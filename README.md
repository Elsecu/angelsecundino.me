# ANGELSECUNDINO.ME

Personal bilingual portfolio of Angel Secundino Sanchez — Information Technology student focused on cloud, networking, cybersecurity and infrastructure.

**[Documentación técnica completa en español](DOCUMENTACION.md)** — desarrollo, arquitectura, despliegue en AWS Amplify Gen 3, configuración DNS con Namecheap y mantenimiento.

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

## Deploy on AWS Amplify Gen 3

This portfolio is a static multi-page site. No backend, package installation, VPC, database or server is required.

`amplify.jsonc` configures the Amplify app name `angelsecundino` and a no-dependency build. Run:

```bash
node scripts/build-amplify.mjs
```

The build copies only the explicitly approved HTML, CSS, JS and project images to `dist/`. It verifies relative references and refuses unexpected files in the output. `dist/` is ignored by Git. `.amplifyignore` also restricts files uploaded during a source deployment. When adding new assets, review and update both allowlists before publishing; never add credentials or private CVs.

### First preview deployment

Run from the repository root with a valid AWS CLI login, and use the same AWS Region for all commands.

```bash
aws amplifygen3 app list
aws amplifygen3 app get --app angelsecundino
```

Check your account's Amplify plan and whether this app already exists. Only if the name is free, the Region is supported, and you are ready to create the app, run:

```bash
aws amplifygen3 create --name angelsecundino
node scripts/build-amplify.mjs
aws amplifygen3 deploy --prebuilt dist
```

If the app already exists and is confirmed to belong to this portfolio, skip `create`. Use the actual `Visit:` URL from the deployment output to review all six pages, images, languages and themes. If credentials are expired, sign in with `aws login` and repeat the read-only app list. If the CLI reports an unsupported Region, select a supported Region and use the same `--region` in each command.

After verifying preview and approving a production release, the production command is `aws amplifygen3 deploy --prebuilt dist -e production`. To enable automatic deployments, commit the local deployment configuration to your existing repository and connect the verified repo and branch with `aws amplifygen3 app edit --git . --git-branch main`; this associates production with future pushes to main. Follow the AWS/GitHub authorization link if prompted. No production deployment, Git connection or domain/DNS change is performed by the build script.

### Custom domain with Namecheap

Keep the domain registration and existing DNS provider unchanged. After confirming the preview and completing the production deployment, check the domain's nameservers in Namecheap. If Namecheap manages the DNS records, use Amplify's manual DNS mode:

```bash
aws amplifygen3 domain add angelsecundino.me --app angelsecundino -e production --dns-type manual
aws amplifygen3 domain get angelsecundino.me --app angelsecundino
```

In Namecheap, open Domain List → Manage → Advanced DNS → Host Records and add the exact values returned by Amplify. If the domain uses another DNS provider, make these changes at that provider instead. Do not replace unrelated mail, verification or other DNS records. No custom domain DNS targets are hardcoded in this repository.

After the records propagate, verify activation and the managed TLS certificate:

```bash
aws amplifygen3 domain verify angelsecundino.me --app angelsecundino --watch --timeout 10m
```

Once the apex domain is active, optionally add a redirect from `www.angelsecundino.me` to `angelsecundino.me` and apply the new DNS values Amplify prints:

```bash
aws amplifygen3 domain add www.angelsecundino.me --app angelsecundino --redirect-to angelsecundino.me --dns-type manual
```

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
