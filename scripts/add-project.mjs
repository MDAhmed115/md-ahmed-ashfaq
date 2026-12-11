// Usage: npm run add-project -- https://github.com/MDAhmed115/My-New-Repo [--id my-id] [--title "My Title"]
// Reads the repo (README, images, description), downloads a logo and up to two screenshots,
// and appends a new project to src/data/portfolioData.json. Then edit the TODO fields.
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(`--${n}`); return i > -1 ? args[i + 1] : null; };
const url = args.find((a) => a.startsWith("http"));
const m = url && url.match(/github\.com\/([^/]+)\/([^/#?]+)/);
if (!m) { console.error("Give a GitHub repo URL, e.g. npm run add-project -- https://github.com/MDAhmed115/Repo"); process.exit(1); }
const [, owner, repo] = m;
const id = flag("id") || repo.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const title = flag("title") || repo.replace(/[-_]+/g, " ");

const dataFile = path.resolve("src/data/portfolioData.json");
const data = JSON.parse(fs.readFileSync(dataFile, "utf8"));
if (data.projects.some((p) => p.id === id)) { console.error(`Project id "${id}" already exists. Use --id to choose another.`); process.exit(1); }

const get = async (u) => { try { const r = await fetch(u, { headers: { "User-Agent": "portfolio-script" } }); return r.ok ? r : null; } catch { return null; } };
const meta = await (await get(`https://api.github.com/repos/${owner}/${repo}`))?.json().catch(() => null) || {};
const branch = meta.default_branch || "main";
let readme = "";
for (const b of [branch, "main", "master"]) { const r = await get(`https://raw.githubusercontent.com/${owner}/${repo}/${b}/README.md`); if (r) { readme = await r.text(); break; } }

// image links in README, skipping badges
const found = [...readme.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)|<img[^>]+src="([^"]+)"/gi)].map((x) => x[1] || x[2])
  .filter((u) => !/shields\.io|badge|img\.shields/i.test(u) && /\.(png|jpe?g|webp|gif)(\?|$)/i.test(u));
const abs = (u) => (/^https?:/.test(u) ? u : `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${u.replace(/^\.?\//, "")}`);
const logoRef = found.find((u) => /logo|icon/i.test(u));
const shots = found.filter((u) => u !== logoRef).slice(0, 2);

const dir = path.resolve("public/projects", id);
fs.mkdirSync(dir, { recursive: true });
const save = async (u, name) => {
  const r = await get(abs(decodeURI(u)));
  if (!r) return null;
  const ext = (u.match(/\.(png|jpe?g|webp|gif)/i)?.[1] || "png").toLowerCase();
  fs.writeFileSync(path.join(dir, `${name}.${ext}`), Buffer.from(await r.arrayBuffer()));
  return `/projects/${id}/${name}.${ext}`;
};
const logo = logoRef ? await save(logoRef, "logo") : null;
const images = [];
for (let i = 0; i < shots.length; i++) { const s = await save(shots[i], String(i + 1)); if (s) images.push(s); }

const project = {
  id, title, category: "TODO category", year: String(new Date().getFullYear()),
  oneLiner: meta.description || "TODO one-line summary.",
  problem: "TODO what problem does it solve?",
  architecture: "TODO how is it built?",
  impact: "TODO result or outcome.",
  stack: [meta.language, ...(meta.topics || [])].filter(Boolean).slice(0, 6),
  repoUrl: `https://github.com/${owner}/${repo}`,
  liveUrl: meta.homepage || null,
  ...(logo ? { logo } : {}),
  images,
  featured: true,
};
data.projects.unshift(project);
fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
console.log(`Added "${title}" (${id}) at the top of the list.`);
console.log(`Logo: ${logo || "none found"}; screenshots: ${images.length}`);
console.log("Now open src/data/portfolioData.json and fill in the TODO fields.");
