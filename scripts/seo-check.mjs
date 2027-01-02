import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ORIGIN = "https://www.kmatvision.com";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function walk(directory) {
  const output = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name === ".git") continue;
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) output.push(...(await walk(full)));
    else if (entry.name.endsWith(".html")) output.push(full);
  }
  return output;
}

function match(html, pattern) {
  return html.match(pattern)?.[1]?.trim() ?? "";
}

function decodeEntities(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function canonicalToFile(url) {
  const pathname = new URL(url).pathname;
  if (pathname.endsWith("/")) return path.join(ROOT, pathname, "index.html");
  return path.join(ROOT, pathname);
}

async function exists(target) {
  try {
    await access(target);
    return true;
  } catch {
    return false;
  }
}

const errors = [];
const pages = (await walk(ROOT)).filter((file) => !file.endsWith("404.html"));
const titles = new Map();
const canonicals = new Map();

for (const file of pages) {
  const relative = path.relative(ROOT, file);
  const html = await readFile(file, "utf8");
  const title = decodeEntities(match(html, /<title>([^<]+)<\/title>/i));
  const descriptionMatch = html.match(
    /<meta\b(?=[^>]*\bname=["']description["'])[^>]*\bcontent=(["'])(.*?)\1[^>]*>/i,
  );
  const description = decodeEntities(descriptionMatch?.[2]?.trim() ?? "");
  const canonical = match(html, /<link\s+rel=["']canonical["']\s+href=["']([^"']+)/i);
  const h1Count = (html.match(/<h1(?:\s|>)/gi) ?? []).length;

  if (!title) errors.push(`${relative}: missing title`);
  if (!description) errors.push(`${relative}: missing meta description`);
  if (!canonical) errors.push(`${relative}: missing canonical`);
  if (h1Count !== 1) errors.push(`${relative}: expected one H1, found ${h1Count}`);

  if (title) {
    if (title.length > 65) errors.push(`${relative}: title is ${title.length} characters`);
    if (titles.has(title)) errors.push(`${relative}: duplicate title also used by ${titles.get(title)}`);
    titles.set(title, relative);
  }
  if (description && (description.length < 70 || description.length > 165)) {
    errors.push(`${relative}: meta description is ${description.length} characters`);
  }
  if (canonical) {
    if (!canonical.startsWith(`${ORIGIN}/`)) errors.push(`${relative}: canonical is not on ${ORIGIN}`);
    if (canonicals.has(canonical)) errors.push(`${relative}: canonical also used by ${canonicals.get(canonical)}`);
    canonicals.set(canonical, relative);
    if (!(await exists(canonicalToFile(canonical)))) errors.push(`${relative}: canonical target does not exist locally (${canonical})`);
  }

  for (const image of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt=["'][^"']*["']/i.test(image[0])) errors.push(`${relative}: image without alt attribute`);
  }

  for (const block of html.matchAll(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(block[1]);
      if (!data["@context"] || data["@context"] !== "https://schema.org") {
        errors.push(`${relative}: JSON-LD has an unexpected @context`);
      }
    } catch (error) {
      errors.push(`${relative}: invalid JSON-LD (${error.message})`);
    }
  }

  for (const anchor of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi)) {
    const href = decodeEntities(anchor[1]);
    if (/^(?:https?:|mailto:|tel:|#)/.test(href)) continue;
    const targetUrl = new URL(href, canonical || `${ORIGIN}/${relative}`);
    if (targetUrl.origin !== ORIGIN) continue;
    const target = canonicalToFile(targetUrl.href);
    if (!(await exists(target))) errors.push(`${relative}: broken internal link ${href}`);
  }

  if (/miaoda\.feishu\.cn/.test(html)) errors.push(`${relative}: still depends on the external font stylesheet`);
  if (/kmsortex\.com/i.test(html)) errors.push(`${relative}: contains an old-domain reference`);
}

const sitemap = await readFile(path.join(ROOT, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((match) => match[1]);
if (new Set(sitemapUrls).size !== sitemapUrls.length) errors.push("sitemap.xml: duplicate URL");
for (const url of sitemapUrls) {
  if (!canonicals.has(url)) errors.push(`sitemap.xml: ${url} does not correspond to an indexable page with the same canonical`);
  if (!(await exists(canonicalToFile(url)))) errors.push(`sitemap.xml: local target missing for ${url}`);
}
for (const canonical of canonicals.keys()) {
  if (!sitemapUrls.includes(canonical)) errors.push(`${canonicals.get(canonical)}: canonical URL missing from sitemap.xml`);
}

const robots = await readFile(path.join(ROOT, "robots.txt"), "utf8");
if (!robots.includes("Sitemap: https://www.kmatvision.com/sitemap.xml")) {
  errors.push("robots.txt: sitemap declaration is missing or incorrect");
}

if (errors.length) {
  console.error(`SEO check failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`SEO check passed for ${pages.length} indexable HTML pages and ${sitemapUrls.length} sitemap URLs.`);
}
