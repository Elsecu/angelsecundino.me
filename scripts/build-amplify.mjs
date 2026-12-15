// Build the static portfolio without dependencies or copying private local files.
import {
  copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync,
  realpathSync, statSync
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(fileURLToPath(new URL("../", import.meta.url)));
const output = path.join(root, "dist");

// Intentional allowlist. Review any new public assets before adding them.
// CVs, credentials, repository metadata and local documents are not published.
const publicFiles = [
  "index.html", "about.html", "projects.html", "skills.html",
  "experience.html", "contact.html", "styles.css", "app.js",
  "images_pro/resilium.png", "images_pro/Faillover.png",
  "images_pro/LAMP.png", "images_pro/microservices.png",
  "images_pro/stockflow.png", "images_pro/MonitorCamaras.png",
  "images_pro/logo.svg"
];
const allowed = new Set(publicFiles);
const allowedDirectories = new Set(publicFiles.flatMap(file => {
  const segments = file.split("/");
  return segments.slice(0, -1).map((_, i) => segments.slice(0, i + 1).join("/"));
}));

// Check the manifest and source paths before writing any output.
const realRoot = realpathSync(root);
for (const file of publicFiles) {
  const source = path.join(root, file);
  if (!lstatSync(source).isFile() ||
      !realpathSync(source).startsWith(realRoot + path.sep)) {
    throw new Error("Not a regular public file inside this project: " + file);
  }
}

// Every direct relative HTML asset/page link must be in the publish allowlist.
for (const page of publicFiles.filter(file => file.endsWith(".html"))) {
  const html = readFileSync(path.join(root, page), "utf8");
  for (const match of html.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)) {
    const href = match[1];
    const resolved = new URL(href, "https://portfolio.invalid/" + page);
    if (resolved.origin !== "https://portfolio.invalid") continue;
    const target = decodeURIComponent(resolved.pathname).replace(/^\/+/, "") || "index.html";
    if (!allowed.has(target)) {
      throw new Error(page + " references an unpublished file: " + target);
    }
  }
}

// Never silently publish or delete an unexpected preexisting output file.
function validateOutput(directory, prefix = "") {
  if (!lstatSync(directory).isDirectory()) {
    throw new Error("Build output is not a regular directory: " + directory);
  }
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const relative = prefix + entry.name;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory() && allowedDirectories.has(relative)) {
      validateOutput(absolute, relative + "/");
    } else if (!(entry.isFile() && allowed.has(relative))) {
      throw new Error("Unexpected file in dist; move it out before building: " + relative);
    }
  }
}

if (existsSync(output)) validateOutput(output);
mkdirSync(output, { recursive: true });
let bytes = 0;
for (const file of publicFiles) {
  const source = path.join(root, file);
  const destination = path.join(output, file);
  mkdirSync(path.dirname(destination), { recursive: true });
  copyFileSync(source, destination);
  bytes += statSync(destination).size;
}

validateOutput(output);
console.log("Static portfolio prepared: " + publicFiles.length + " files, " +
  (bytes / 1024 / 1024).toFixed(2) + " MiB in dist/");
