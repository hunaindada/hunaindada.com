-- Outbound link clicks (hunaindada.com). Safe to run more than once.
CREATE TABLE IF NOT EXISTS outbound_clicks (
  ts INTEGER NOT NULL,        -- epoch milliseconds, UTC
  path TEXT NOT NULL,         -- page the click happened on, e.g. /
  dest_host TEXT NOT NULL,    -- destination host, e.g. www.linkedin.com
  dest TEXT NOT NULL,         -- destination host + path (no query string or fragment)
  country TEXT                -- two-letter country from Cloudflare, or NULL
);
CREATE INDEX IF NOT EXISTS outbound_clicks_ts ON outbound_clicks (ts);
