import assert from "node:assert/strict";
import { getProjectDetailHref, projects } from "../src/data/projects.ts";

const baseUrl = new URL(process.env.SMOKE_BASE_URL ?? "http://127.0.0.1:3000");
const canonicalOrigin = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://venofoundry.netlify.app");
const requestTimeoutMs = 10_000;

async function request(path, expectedStatus = 200) {
  const response = await fetch(new URL(path, baseUrl), {
    redirect: "manual",
    signal: AbortSignal.timeout(requestTimeoutMs),
  });

  assert.equal(response.status, expectedStatus, `${path} returned ${response.status}; expected ${expectedStatus}.`);
  return { response, body: await response.text() };
}

function countMatches(value, expression) {
  return [...value.matchAll(expression)].length;
}

const { response: homeResponse, body: homepage } = await request("/");
assert.match(homepage, /<title>Veno Foundry \| Independent Build Lab<\/title>/);
assert.equal(countMatches(homepage, /<h1(?:\s|>)/g), 1, "The homepage must contain exactly one h1.");

for (const sectionId of ["featured", "work", "about", "contact"]) {
  assert.match(homepage, new RegExp(`id=["']${sectionId}["']`), `Homepage is missing #${sectionId}.`);
}

const skipLinkIndex = homepage.indexOf('class="skip-link"');
const headerIndex = homepage.indexOf("<header");
assert.ok(skipLinkIndex >= 0 && skipLinkIndex < headerIndex, "The skip link must precede the header in keyboard order.");
assert.doesNotMatch(homepage, /<form(?:\s|>)/, "The contact fallback must not render a non-delivering form.");
assert.ok(homepage.includes("/_next/image?url="), "Homepage project media is not using the Next.js image optimizer.");

const requiredHeaders = [
  "content-security-policy",
  "x-content-type-options",
  "referrer-policy",
  "x-frame-options",
  "cross-origin-opener-policy",
  "permissions-policy",
];

for (const header of requiredHeaders) {
  assert.ok(homeResponse.headers.get(header), `Homepage response is missing ${header}.`);
}

const crawledPages = new Map([["/", homepage]]);

for (const project of projects) {
  const route = getProjectDetailHref(project);
  const { body } = await request(route);
  crawledPages.set(route, body);

  assert.match(body, new RegExp(`<title>${project.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\| Veno Foundry<\\/title>`));
  assert.ok(body.includes(`href="${new URL(route, canonicalOrigin).toString()}"`), `${route} is missing its canonical URL.`);
  assert.ok(body.includes('application/ld+json'), `${route} is missing structured data.`);
  assert.ok(body.includes(project.shortDescription), `${route} is missing its project description.`);
}

for (const [route, body] of crawledPages) {
  for (const match of body.matchAll(/<a\b([^>]*)\btarget="_blank"([^>]*)>/g)) {
    const attributes = `${match[1]} ${match[2]}`;
    assert.match(attributes, /\brel="[^"]*noopener[^"]*"/, `${route} has a new-tab link without noopener.`);
    assert.match(attributes, /\brel="[^"]*noreferrer[^"]*"/, `${route} has a new-tab link without noreferrer.`);
  }
}

const { body: robots } = await request("/robots.txt");
assert.ok(robots.includes(new URL("/sitemap.xml", canonicalOrigin).toString()), "robots.txt is missing the canonical sitemap URL.");

const { body: sitemap } = await request("/sitemap.xml");
for (const project of projects) {
  assert.ok(sitemap.includes(new URL(getProjectDetailHref(project), canonicalOrigin).toString()), `Sitemap is missing ${project.id}.`);
}

const { body: manifestBody } = await request("/manifest.webmanifest");
const manifest = JSON.parse(manifestBody);
assert.equal(manifest.name, "Veno Foundry");
assert.equal(manifest.start_url, "/");

await request("/this-route-does-not-exist", 404);

const internalTargets = new Set(["/"]);
const optimizedMediaTargets = new Set();
for (const body of crawledPages.values()) {
  for (const match of body.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const href = match[1].replaceAll("&amp;", "&");
    if (!href.startsWith("/") || href.startsWith("//")) {
      continue;
    }

    const url = new URL(href, baseUrl);
    internalTargets.add(`${url.pathname}${url.search}`);
  }

  for (const match of body.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
    const src = match[1].replaceAll("&amp;", "&");
    if (src.startsWith("/_next/image?")) {
      optimizedMediaTargets.add(src);
    }
  }
}

for (const target of [...internalTargets].sort()) {
  await request(target);
}

for (const target of [...optimizedMediaTargets].sort()) {
  const { response } = await request(target);
  assert.match(response.headers.get("content-type") ?? "", /^image\//, `${target} did not return an image response.`);
}

console.log(`Smoke-tested ${projects.length + 1} pages, ${internalTargets.size} internal destinations, and ${optimizedMediaTargets.size} optimized media responses at ${baseUrl.origin}.`);
