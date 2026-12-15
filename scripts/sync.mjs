#!/usr/bin/env node
// Rebuilds this repository from what cs2.sh publishes:
//   https://cs2.sh/index.md      the homepage as Markdown
//   https://cs2.sh/llms.txt      the docs index
//   https://cs2.sh/docs/<page>.md and https://cs2.sh/zh-cn/docs/<page>.md
//   https://cs2.sh/openapi.yaml, openapi.json and openapi.zh-CN.yaml
//
// Nothing in README.md, docs/, zh-CN/ or the OpenAPI files is written by hand.
// The site is the source: an edit made here is overwritten by the next run.
// Every page is fetched and checked before any file is written, so a failed
// run changes nothing.

import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE = "https://cs2.sh";
const SDKS = "https://github.com/open-mesa/cs2sh-sdks";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const USER_AGENT = "cs2-price-api-sync (+https://github.com/open-mesa/cs2-price-api)";
// llms.txt listed 46 docs pages when this was written. Far fewer means its
// format changed and this script no longer reads it.
const MIN_DOCS_PAGES = 30;

async function get(url, contentType) {
  const res = await fetch(url, { headers: { "user-agent": USER_AGENT }, redirect: "error" });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  const got = res.headers.get("content-type") ?? "";
  if (!got.includes(contentType)) throw new Error(`${url}: expected ${contentType}, got ${got}`);
  const body = await res.text();
  if (!body.trim()) throw new Error(`${url}: empty body`);
  return body.replace(/\r\n/g, "\n");
}

async function getPage(url) {
  const body = await get(url, "text/markdown");
  if (!body.startsWith("# ")) throw new Error(`${url}: does not start with a heading`);
  return body;
}

// A link to a docs page becomes a link to that page's file, at `docsDir`
// relative to the file being written. Any other site-relative link becomes an
// absolute cs2.sh URL.
function rewriteLinks(markdown, slugs, docsDir) {
  const local = (slug, hash) => `](${docsDir}${slug}.md${hash ?? ""})`;
  return markdown
    .replace(
      /\]\(https:\/\/cs2\.sh(?:\/zh-cn)?\/docs\/([a-z0-9-]+)(?:\.md)?(#[^)\s]*)?\)/g,
      (match, slug, hash) => (slugs.has(slug) ? local(slug, hash) : match),
    )
    .replace(/\]\((\/[^)\s]*)\)/g, (match, href) => {
      const doc = href.match(/^(?:\/zh-cn)?\/docs\/([a-z0-9-]+)(#.*)?$/);
      if (doc && slugs.has(doc[1])) return local(doc[1], doc[2]);
      return `](${SITE}${href})`;
    });
}

// The comparison pages stay on the site; their .md twins are for agents.
function siteLinks(markdown) {
  return markdown
    .replace(/\]\(https:\/\/cs2\.sh\/(compare|alternatives)\/([a-z0-9-]+)\.md\)/g, `](${SITE}/$1/$2)`)
    .replace(/https:\/\/cs2\.sh\/compare\.md/g, `${SITE}/compare`);
}

function withSource(page, url) {
  const firstBreak = page.indexOf("\n");
  const heading = firstBreak < 0 ? page : page.slice(0, firstBreak);
  const rest = firstBreak < 0 ? "" : page.slice(firstBreak + 1);
  return `${heading}\n\n> ${url}\n${rest.startsWith("\n") ? "" : "\n"}${rest}`;
}

function splitAtFirstSection(markdown, url) {
  const at = markdown.indexOf("\n## ");
  if (at < 0) throw new Error(`${url}: no "## " section found`);
  return [markdown.slice(0, at).trimEnd(), markdown.slice(at).trim()];
}

// "# Title\n\nDescription paragraph" -> { title, description }
function headingAndLead(page) {
  const lines = page.split("\n");
  const title = lines[0].replace(/^# /, "").trim();
  const description = lines.slice(1).find((line) => line.trim() !== "")?.trim() ?? "";
  return { title, description };
}

async function build() {
  const files = new Map();

  const llms = await get(`${SITE}/llms.txt`, "text/");
  const order = [];
  // The page order is the order of the index entries, not of links in prose.
  for (const match of llms.matchAll(/^- \[[^\]]*\]\(https:\/\/cs2\.sh\/docs\/([a-z0-9-]+)\.md\)/gm)) {
    if (!order.includes(match[1])) order.push(match[1]);
  }
  if (order.length < MIN_DOCS_PAGES) {
    throw new Error(`llms.txt lists ${order.length} docs pages, expected at least ${MIN_DOCS_PAGES}`);
  }
  const slugs = new Set(order);

  const zhTitles = [];
  for (const slug of order) {
    const en = await getPage(`${SITE}/docs/${slug}.md`);
    files.set(`docs/${slug}.md`, withSource(rewriteLinks(en, slugs, ""), `${SITE}/docs/${slug}`));
    const zh = await getPage(`${SITE}/zh-cn/docs/${slug}.md`);
    files.set(`zh-CN/docs/${slug}.md`, withSource(rewriteLinks(zh, slugs, ""), `${SITE}/zh-cn/docs/${slug}`));
    zhTitles.push({ slug, ...headingAndLead(zh) });
  }

  files.set("openapi.yaml", await get(`${SITE}/openapi.yaml`, "yaml"));
  files.set("openapi.json", await get(`${SITE}/openapi.json`, "application/json"));
  files.set("zh-CN/openapi.yaml", await get(`${SITE}/openapi.zh-CN.yaml`, "yaml"));

  // README.md: the homepage's opening, the docs index from llms.txt, then the
  // rest of the homepage.
  const [top, rest] = splitAtFirstSection(await getPage(`${SITE}/index.md`), `${SITE}/index.md`);
  const bodyStart = llms.indexOf("\nBase URL:");
  if (bodyStart < 0) throw new Error('llms.txt: no "Base URL:" line');
  let index = llms.slice(bodyStart).trim();
  const optional = index.indexOf("\n## Optional");
  if (optional >= 0) index = index.slice(0, optional).trimEnd();
  // llms.txt opens with one fact per line. Markdown would join them into a
  // paragraph, so they become a list.
  const factsEnd = index.indexOf("\n\n");
  index = `${index.slice(0, factsEnd).split("\n").map((line) => `- ${line}`).join("\n")}${index.slice(factsEnd)}`;

  const readme = [
    top,
    siteLinks(rewriteLinks(index, slugs, "docs/")),
    [
      "## SDKs",
      "",
      "- Python: `pip install cs2sh`",
      "- TypeScript: `npm install @cs2sh/client`",
      "- Go: `go get github.com/open-mesa/cs2sh-sdks/go`",
      "",
      `Source and examples: ${SDKS}`,
    ].join("\n"),
    [
      "## In this repository",
      "",
      "- [docs/](docs/introduction.md): every docs page as Markdown",
      "- [zh-CN/](zh-CN/README.md): 中文文档",
      "- [openapi.yaml](openapi.yaml) and [openapi.json](openapi.json): the OpenAPI 3.1 document",
    ].join("\n"),
    rewriteLinks(rest, slugs, "docs/"),
    `---\n\nThis repository is generated from ${SITE}/llms.txt and the Markdown pages of ${SITE}/docs. The site is the source, so changes made here are overwritten.`,
  ].join("\n\n");
  files.set("README.md", `${readme}\n`);

  const zhHome = rewriteLinks(await getPage(`${SITE}/zh-cn/index.md`), slugs, "docs/");
  const [zhTop, zhRest] = splitAtFirstSection(zhHome, `${SITE}/zh-cn/index.md`);
  const zhIndex = [
    "## 文档",
    "",
    ...zhTitles.map(({ slug, title, description }) => `- [${title}](docs/${slug}.md)${description ? `: ${description}` : ""}`),
  ].join("\n");
  files.set("zh-CN/README.md", `${[zhTop, zhIndex, zhRest].join("\n\n")}\n`);

  return files;
}

async function listFiles(dir) {
  const out = [];
  let entries;
  try {
    entries = await readdir(path.join(ROOT, dir), { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return out;
    throw error;
  }
  for (const entry of entries) {
    const rel = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await listFiles(rel)));
    else out.push(rel);
  }
  return out;
}

const files = await build();

// Pages that left the site leave this repository too.
for (const existing of [...(await listFiles("docs")), ...(await listFiles("zh-CN"))]) {
  if (!files.has(existing)) await rm(path.join(ROOT, existing));
}
for (const [rel, body] of files) {
  const target = path.join(ROOT, rel);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, body.endsWith("\n") ? body : `${body}\n`);
}
console.log(`wrote ${files.size} files`);
