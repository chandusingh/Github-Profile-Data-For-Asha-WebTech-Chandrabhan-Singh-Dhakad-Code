// Runs after `craco build`. Writes the page's main text and links into build/index.html
// inside <div id="root">, so crawlers and link previews see real content without running
// JavaScript. It is visually hidden (like a screen-reader-only block) so visitors never see
// unstyled text while the app loads; React replaces it as soon as the app mounts.
// Also sets the sitemap's <lastmod> to the build date. No dependencies.

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const buildDir = path.join(root, "build");
const htmlPath = path.join(buildDir, "index.html");

// Load an ES module file that has no imports other than the ones we pass in.
function loadModule(file, injected = {}) {
  let src = fs.readFileSync(path.join(root, file), "utf8");
  src = src.replace(/^import .*$/gm, "");
  const names = [...src.matchAll(/^export (?:const|function) (\w+)/gm)].map((m) => m[1]);
  src = src.replace(/^export /gm, "");
  const args = Object.keys(injected);
  // eslint-disable-next-line no-new-func
  const fn = new Function(...args, `${src}\nreturn { ${names.join(", ")} };`);
  return fn(...args.map((k) => injected[k]));
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const { getStats } = loadModule("src/data/stats.js");
const c = loadModule("src/data/content.js", { getStats });
const S = getStats();

const html = `
<div id="seo-static" style="position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);border:0">
  <h1>Asha WebTech IT Solutions: websites, apps and digital marketing</h1>
  <p>Asha WebTech IT Solutions Pvt Ltd, led by founder Chandrabhan Singh Dhakad, is a web and app development company in Bhopal, India.
  We run ${c.WEBSITES.length} websites of our own, have published 13 Android apps and 3 Chrome extensions, and have delivered
  ${S.projects}+ projects for ${S.clients}+ clients in India, Australia, the UK and North America.</p>
  <h2>Clients, projects and experience</h2>
  <ul>${c.STATS.map((s) => `<li>${esc(s.value)} ${esc(s.label)}</li>`).join("")}</ul>
  <h2>Our All Websites &amp; Solutions</h2>
  <ul>${c.WEBSITES.map((w) => `<li><a href="https://${esc(w.domain)}/">${esc(w.name)}</a> (${esc(w.domain)}): ${esc(w.desc)}</li>`).join("")}</ul>
  <h2>Web, app, SEO and marketing services</h2>
  <ul>${c.SERVICES.map((s) => `<li><strong>${esc(s.title)}</strong>: ${s.items.map(esc).join(", ")}</li>`).join("")}</ul>
  <h2>Android apps and Chrome extensions</h2>
  <ul>${[...c.APPS, ...c.EXTENSIONS].map((a) => `<li><a href="${esc(a.href)}">${esc(a.name)}</a>: ${esc(a.sub)}</li>`).join("")}</ul>
  <h2>About Chandrabhan Singh Dhakad</h2>
  <p>Chandrabhan Singh Dhakad is a full stack developer with over ${S.years} years of experience and the founder of Asha WebTech IT Solutions.
  <a href="https://chandrabhansingh.in/">chandrabhansingh.in</a></p>
  <h2>Contact Asha WebTech IT Solutions</h2>
  <p>Phone and WhatsApp: <a href="${c.CONTACT.phoneHref}">${esc(c.CONTACT.phone)}</a><br />
  Email: <a href="mailto:${c.CONTACT.companyEmail}">${c.CONTACT.companyEmail}</a><br />
  Address: ${esc(c.CONTACT.address)}</p>
</div>`.replace(/\n\s*/g, " ");

let page = fs.readFileSync(htmlPath, "utf8");
const re = /<div id="root">[\s\S]*?<\/div>/;
if (!re.test(page)) throw new Error('seo-prerender: <div id="root"> not found in build/index.html');
page = page.replace(re, `<div id="root">${html}</div>`);
fs.writeFileSync(htmlPath, page);

const sitemapPath = path.join(buildDir, "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  const today = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(sitemapPath, fs.readFileSync(sitemapPath, "utf8").replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${today}</lastmod>`));
}

console.log(`seo-prerender: wrote static content (${c.WEBSITES.length} websites, ${S.clients}+ clients, ${S.projects}+ projects, ${S.years}+ years)`);
