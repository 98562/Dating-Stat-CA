// Render the existing v2 templates at build time. Only static files ship.
// middleware.ts uses a type-only Next.js import, so this needs no Next.js server.
import { mkdirSync, writeFileSync, existsSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { config, middleware } from "./middleware.ts";

async function build() {
  const dir = "dist-v2";
  mkdirSync(dir, { recursive: true });
  const write = (name: string, body: string) => writeFileSync(join(dir, name), body);
  for (const path of config.matcher) {
    if (!/^\/(?:[a-z]+|sitemap\.xml)?$/.test(path)) throw Error("Invalid route: " + path);
    const response = middleware({ method: "GET", nextUrl: { pathname: path } } as Parameters<typeof middleware>[0]);
    if (!response?.ok) throw Error("Cannot render " + path);
    const body = await response.text();
    const xml = path === "/sitemap.xml";
    if (!body.includes(xml ? "<urlset" : "</html>")) throw Error("Incomplete " + path);
    if ((path === "/" || path === "/calculator") && !body.includes("function calculate(")) throw Error("Missing calculator");
    write(xml ? "sitemap.xml" : path === "/" ? "index.html" : path.slice(1) + ".html", body);
    console.log("Rendered", path);
  }
  if (existsSync("app/icon.svg")) copyFileSync("app/icon.svg",join(dir,"icon.svg"));
  write("robots.txt", "User-agent: *\nAllow: /\nSitemap: https://datingpool.ca/sitemap.xml\n");
  write("_headers", "/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  X-Frame-Options: DENY\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n");
  write("404.html", `<!doctype html><html lang="en-CA"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page unavailable | Datingpool.ca</title><style>body{font:18px/1.6 system-ui;color:#103c34;background:#faf8f1;margin:12vh auto;max-width:36em;padding:1em}a{color:inherit}</style><h1>Page unavailable</h1><p>Older shared results may use a previous calculator version. You can create a new estimate with the latest data.</p><a href="/">Open Datingpool.ca →</a></html>`);
}
build().catch(error => { console.error(error); process.exitCode = 1; });
