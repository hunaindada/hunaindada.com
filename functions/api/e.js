// POST /api/e  records one outbound link click: page path, destination host + path, time, coarse country.
// No cookies, no IP, no user agent and no query strings are stored. Bots and cross-site posts are dropped quietly.
// Storage is the D1 database bound as DB (table outbound_clicks, see migrations/0001_outbound_clicks.sql).

const SITE = /^https:\/\/([a-z0-9-]+\.)?(hunaindada\.com|hunaindada\.pages\.dev)$/;
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|monitor|preview|scrap|fetch|curl|wget|python|java|go-http|axios|okhttp|libwww|httpclient|phantom|puppeteer|playwright/i;
const PATH = /^\/[a-z0-9_\-\/.]*$/;
const DEST = /^[a-z0-9.\-]+(\/[a-z0-9_\-\/.~%+=,:@!$&'()*;]*)?$/;

const reply = (status) => new Response(null, { status, headers: { "cache-control": "no-store" } });

async function init(db) {
  await db.batch([
    db.prepare(
      "CREATE TABLE IF NOT EXISTS outbound_clicks (ts INTEGER NOT NULL, path TEXT NOT NULL, dest_host TEXT NOT NULL, dest TEXT NOT NULL, country TEXT)"
    ),
    db.prepare("CREATE INDEX IF NOT EXISTS outbound_clicks_ts ON outbound_clicks (ts)"),
  ]);
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return reply(503);

  // Same-site posts only: Origin when the browser sends it, otherwise the Referer's origin.
  let from = request.headers.get("origin") || "";
  if (!from) {
    try { from = new URL(request.headers.get("referer") || "").origin; } catch (e) {}
  }
  if (!SITE.test(from)) return reply(204);

  const ua = request.headers.get("user-agent") || "";
  if (!ua || BOT.test(ua)) return reply(204);

  let b;
  try {
    const text = await request.text();
    if (text.length > 600) return reply(413);
    b = JSON.parse(text);
  } catch (e) {
    return reply(400);
  }
  if (!b || typeof b !== "object") return reply(400);

  const path = String(b.p || "/").toLowerCase().replace(/\.html$/, "").replace(/\/+$/, "") || "/";
  const dest = String(b.d || "").toLowerCase().replace(/\/+$/, "");
  if (path.length > 80 || !PATH.test(path)) return reply(400);
  if (dest.length > 200 || !DEST.test(dest)) return reply(400);
  const host = dest.split("/")[0];
  if (/(^|\.)hunaindada\.(com|pages\.dev)$/.test(host)) return reply(204); // not outbound

  const cc = (request.cf && request.cf.country) || request.headers.get("cf-ipcountry") || "";
  const country = /^[A-Z]{2}$/.test(cc) ? cc : null;
  const run = () =>
    env.DB.prepare("INSERT INTO outbound_clicks (ts, path, dest_host, dest, country) VALUES (?, ?, ?, ?, ?)")
      .bind(Date.now(), path, host, dest, country)
      .run();
  try {
    await run();
  } catch (e) {
    try {
      await init(env.DB);
      await run();
    } catch (e2) {
      return reply(500);
    }
  }
  return reply(204);
}

export const onRequest = () => reply(405);
