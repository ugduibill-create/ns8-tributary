// Writes the licence texts of the production dependencies (and of what they
// depend on) to one file, shipped with the built web pages. Minified bundles
// drop most notices, which MIT, BSD, ISC and Apache-2.0 require to be kept.
//
// usage: node licenses.mjs OUTPUT ROOT PACKAGE_DIR...   (paths of PACKAGE_DIR relative to ROOT)
import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const [output, root, ...dirs] = process.argv.slice(2);
const read = (dir) => JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
const found = new Map();
const seen = new Set();

// Node's own lookup: walk up the tree until node_modules/<name> exists.
function locate(from, name) {
  for (let dir = from; ; dir = dirname(dir)) {
    const candidate = join(dir, "node_modules", name);
    if (existsSync(join(candidate, "package.json"))) return realpathSync(candidate);
    if (dirname(dir) === dir) return null;
  }
}

function visit(dir, own) {
  if (seen.has(dir)) return;
  seen.add(dir);
  const pkg = read(dir);
  if (!own) found.set(`${pkg.name}@${pkg.version}`, { dir, pkg });
  for (const name of Object.keys({ ...pkg.dependencies, ...pkg.optionalDependencies })) {
    const next = locate(dir, name);
    if (next) visit(next, false);
    else if (pkg.dependencies?.[name]) throw new Error(`${name} (needed by ${pkg.name}) is not installed`);
  }
}

const roots = dirs.map((d) => realpathSync(resolve(root, d)));
for (const dir of roots) visit(dir, true);

const rule = "=".repeat(72);
const parts = [
  "Third-party software used to build these pages and the server behind them.",
  "Sources and further notes: https://github.com/ugduibill-create/ns8-tributary/blob/main/THIRD_PARTY_NOTICES.md",
];
// The licence of the application itself, when the root carries one.
if (existsSync(join(root, "LICENSE"))) parts.push(rule, "Application licence", "", readFileSync(join(root, "LICENSE"), "utf8"));

for (const key of [...found.keys()].sort()) {
  const { dir, pkg } = found.get(key);
  const repo = typeof pkg.repository === "string" ? pkg.repository : pkg.repository?.url;
  const author = typeof pkg.author === "string" ? pkg.author : pkg.author?.name;
  parts.push(rule, `${key}  -  ${pkg.license ?? "licence not declared"}`);
  if (repo) parts.push(`Source: ${repo}`);
  const files = readdirSync(dir)
    .filter((f) => /^(licen[sc]e|copying|notice)/i.test(f) && statSync(join(dir, f)).isFile())
    .sort();
  if (files.length === 0) {
    if (author) parts.push(`Author: ${author}`);
    parts.push("The package ships no licence file; see the licence named above.");
  }
  for (const f of files) parts.push("", readFileSync(join(dir, f), "utf8").trim());
}

mkdirSync(dirname(resolve(output)), { recursive: true });
writeFileSync(output, parts.join("\n") + "\n");
console.log(`${output}: ${found.size} packages`);
