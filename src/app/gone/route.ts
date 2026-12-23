/** Demo pages left by the old WordPress theme. next.config.ts sends their addresses here. */
export function GET() {
  return new Response('<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>Page removed | AjoGangan</title><body style="font:18px/1.6 system-ui;margin:15vh auto;padding:0 24px;max-width:32rem"><h1>This page has been removed</h1><p><a href="/" style="color:#005f4b">Go to the AjoGangan homepage</a></p>', {
    status: 410,
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
