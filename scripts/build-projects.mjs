// Generates `public/projects/index.html` — the listing page for standalone
// static projects hosted at https://ai-native-ui.com/projects/<name>/.
//
// To add a project, create `public/projects/<name>/index.html` (plus any
// assets it needs). The card uses the page's <title> and
// <meta name="description">. Folders starting with `_` or `.` are skipped.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const projectsDir = join(root, "public", "projects");
mkdirSync(projectsDir, { recursive: true });

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const decodeEntities = (s) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");

function readMeta(html, name) {
  if (name === "title") {
    const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    return m ? decodeEntities(m[1].trim()) : "";
  }
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    if (!new RegExp(`name\\s*=\\s*["']${name}["']`, "i").test(tag)) continue;
    const m = tag.match(/content\s*=\s*(["'])([\s\S]*?)\1/i);
    if (m) return decodeEntities(m[2].trim());
  }
  return "";
}

const projects = readdirSync(projectsDir)
  .filter((name) => !name.startsWith("_") && !name.startsWith("."))
  .filter((name) => statSync(join(projectsDir, name)).isDirectory())
  .filter((name) => existsSync(join(projectsDir, name, "index.html")))
  .map((name) => {
    const html = readFileSync(join(projectsDir, name, "index.html"), "utf8");
    return {
      name,
      title: readMeta(html, "title") || name,
      description: readMeta(html, "description"),
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title));

const cards = projects.length
  ? projects
      .map(
        (p) => `      <a class="card" href="/projects/${encodeURIComponent(p.name)}/">
        <h2>${escapeHtml(p.title)}</h2>
        ${p.description ? `<p>${escapeHtml(p.description)}</p>` : ""}
        <span class="path">/projects/${escapeHtml(p.name)}/</span>
      </a>`,
      )
      .join("\n")
  : `      <p class="empty">No projects yet.</p>`;

const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Projects · AI Native UI Kit</title>
  <meta name="description" content="Standalone projects and experiments from AI Native UI Kit." />
  <link rel="canonical" href="https://ai-native-ui.com/projects/" />
  <style>
    :root {
      --bg: #fafafa; --fg: #0a0a0a; --muted: #6b6b6b; --card: #ffffff; --border: #e5e5e5;
      --accent-1: #d946ef; --accent-2: #8b5cf6; --accent-3: #3b82f6;
    }
    @media (prefers-color-scheme: dark) {
      :root { --bg: #0a0a0a; --fg: #fafafa; --muted: #a1a1a1; --card: #141414; --border: #262626; }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0; background: var(--bg); color: var(--fg);
      font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; line-height: 1.5;
    }
    main { max-width: 64rem; margin: 0 auto; padding: 4rem 1rem 5rem; }
    .back { color: var(--muted); text-decoration: none; font-size: 0.875rem; }
    .back:hover { color: var(--fg); }
    h1 {
      margin: 1.5rem 0 0.5rem; font-size: clamp(2rem, 5vw, 3rem); letter-spacing: -0.02em;
      background: linear-gradient(100deg, var(--accent-1), var(--accent-2), var(--accent-3));
      -webkit-background-clip: text; background-clip: text; color: transparent; width: fit-content;
    }
    .lede { color: var(--muted); margin: 0 0 2.5rem; }
    .grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr)); }
    .card {
      display: flex; flex-direction: column; gap: 0.5rem; padding: 1.25rem;
      background: var(--card); border: 1px solid var(--border); border-radius: 0.75rem;
      color: inherit; text-decoration: none; transition: border-color 0.15s, transform 0.15s;
    }
    .card:hover { border-color: var(--accent-2); transform: translateY(-2px); }
    .card:focus-visible { outline: 2px solid var(--accent-2); outline-offset: 2px; }
    .card h2 { margin: 0; font-size: 1.05rem; }
    .card p { margin: 0; color: var(--muted); font-size: 0.9rem; }
    .path { margin-top: auto; font-family: ui-monospace, monospace; font-size: 0.75rem; color: var(--muted); }
    .empty { color: var(--muted); }
  </style>
</head>
<body>
  <main>
    <a class="back" href="/">← AI Native UI Kit</a>
    <h1>Projects</h1>
    <p class="lede">Standalone projects and experiments.</p>
    <div class="grid">
${cards}
    </div>
  </main>
</body>
</html>
`;

writeFileSync(join(projectsDir, "index.html"), page);
console.log(`✓ Projects index: ${projects.length} project(s) → public/projects/index.html`);
