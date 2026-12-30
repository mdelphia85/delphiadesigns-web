// Run against a production build locally. Never sends a real email.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const port = 3147;
const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
  env: { ...process.env, RESEND_API_KEY: "" },
  stdio: ["ignore", "pipe", "pipe"],
});
let output = "";
for (const stream of [server.stdout, server.stderr]) {
  stream.setEncoding("utf8");
  stream.on("data", chunk => { output += chunk; });
}

try {
  let ready = false;
  for (let attempt = 0; attempt < 80; attempt++) {
    if (server.exitCode !== null) throw new Error("Next.js server stopped early");
    try {
      const response = await fetch(origin, { signal: AbortSignal.timeout(1000) });
      if (response.ok) { ready = true; break; }
    } catch {
      // Server is still starting up.
    }
    await sleep(250);
  }
  assert.equal(ready, true, "Next.js did not start: " + output.slice(-1500));

  for (const pathname of ["/", "/about", "/services", "/portfolio", "/contact"]) {
    const response = await fetch(origin + pathname);
    assert.equal(response.status, 200, `Page ${pathname} must render`);
    const html = await response.text();
    assert.match(html, /Delphia Designs|Portfolio|Services|Contact|About/, `Page ${pathname} must contain real content`);
    if (pathname === "/portfolio") {
      assert.match(html, /Perfect Storm Automotive, LLC/, "Approved branding project must be visible");
      assert.match(html, /DelphiaFit/, "Existing portfolio project must remain visible");
      assert.match(html, /delphiafit-current\.webp/, "Current DelphiaFit branding must be referenced");
      assert.doesNotMatch(html, /delphiafit\.png/, "Outdated DelphiaFit branding must not be referenced");
      assert.match(html, /perfect-storm-automotive-portfolio\.webp/, "Branding image must be referenced");
      assert.match(html, /perfect-storm-automotive-before\.webp/, "Original logo must be referenced");
      assert.match(html, /Compare both/, "Before-and-after comparison must be visible");
      assert.match(html, /Request a brand redesign/, "Branding inquiry CTA must be visible");
      assert.match(html, /tel:\+12166326101/, "Approved business phone link must be present");
    }
    console.log(`PASS ${pathname} (200)`);
  }

  const homeHtml = await (await fetch(origin)).text();
  assert.match(homeHtml, /<meta name="google-site-verification" content="xCtVn9LvvbVyYjF8tAcTpgXo6JfsGaT40t2P7tnFTPY"/);
  assert.match(homeHtml, /<title>Delphia Designs Co\./);
  assert.match(homeHtml, /<script type="application\/ld\+json">/);
  for (const pathname of ["/", "/about", "/services", "/portfolio", "/contact"]) {
    const html = await (await fetch(origin + pathname)).text();
    const canonical = pathname === "/" ? /<link rel="canonical" href="https:\/\/delphiadesignsco\.com\/?"/ : new RegExp('<link rel="canonical" href="https://delphiadesignsco\\.com' + pathname + '"');
    assert.match(html, canonical, `Page ${pathname} must be self-canonical`);
    assert.match(html, /<title>[^<]*Delphia Designs Co\./);
  }
  const sitemapResponse = await fetch(origin + "/sitemap.xml");
  assert.equal(sitemapResponse.status, 200);
  const sitemap = await sitemapResponse.text();
  for (const path of ["/", "/about", "/services", "/portfolio", "/contact"]) {
    assert.ok(sitemap.includes(`<loc>https://delphiadesignsco.com${path}</loc>`), `Sitemap includes ${path}`);
  }
  assert.equal((sitemap.match(/<loc>/g) || []).length, 5);
  const robotsResponse = await fetch(origin + "/robots.txt");
  assert.equal(robotsResponse.status, 200);
  assert.match(await robotsResponse.text(), /Sitemap: https:\/\/delphiadesignsco\.com\/sitemap\.xml/);
  console.log("PASS SEO metadata, ownership verification, canonical links, sitemap and robots.txt");

  const original = await fetch(origin + "/perfect-storm-automotive-before.webp");
  assert.equal(original.status, 200, "Original branding display image must exist");
  assert.match(original.headers.get("content-type"), /image\/webp/, "Original display image must be a WebP");
  console.log("PASS original branding display image");

  const logo = await fetch(origin + "/perfect-storm-automotive-portfolio.webp");
  assert.equal(logo.status, 200, "Branding portfolio image must exist");
  assert.match(logo.headers.get("content-type"), /image\/webp/, "Branding image must be a WebP");
  console.log("PASS branding portfolio image");
  const delphiaFitLogo = await fetch(origin + "/delphiafit-current.webp");
  assert.equal(delphiaFitLogo.status, 200, "Current DelphiaFit portfolio image must exist");
  assert.match(delphiaFitLogo.headers.get("content-type"), /image\/webp/, "Current DelphiaFit image must be a WebP");
  console.log("PASS current DelphiaFit branding");

  const readiness = await fetch(origin + "/api");
  assert.equal(readiness.status, 200, "Contact readiness should be accessible without secrets");
  assert.equal(readiness.headers.get("cache-control"), "no-store");
  assert.deepEqual(await readiness.json(), { formAvailable: false },
    "With no mail credentials, the contact page must offer direct email instead of a broken form");

  const request = (body) => fetch(origin + "/api", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const invalid = await request({ name: "", email: "invalid", message: "" });
  assert.equal(invalid.status, 400, "Invalid inquiry must be rejected");

  const missingProvider = await request({
    name: "Test Visitor", email: "visitor@example.com", message: "Test message - no provider configured",
  });
  assert.equal(missingProvider.status, 503, "Never claim successful delivery without provider configuration");
  const unavailable = await missingProvider.json();
  assert.equal(unavailable.error, "Email service is not configured.");

  const bot = await request({
    name: "Test Visitor", email: "visitor@example.com", message: "Spam test", website: "example.org",
  });
  assert.equal(bot.status, 200, "Honeypot must handle automated spam without a provider request");

  console.log("PASS invalid request, unconfigured provider and honeypot checks");
  console.log("All site and contact route smoke checks passed.");
} finally {
  server.kill("SIGTERM");
}
