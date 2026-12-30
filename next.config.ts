import type { NextConfig } from "next";

const moved = (source: string, destination: string) => ({ source, destination, statusCode: 301 as const });

// Enforced: nobody may show this site inside a frame, and pages cannot load plugins or post forms elsewhere.
const enforced = "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'";

// Report-only for now: tags inside the Google Tag Manager container may need more hosts than these. Blocks nothing.
const google = "https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com";
const trial = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: https://cdn.sanity.io ${google}`,
  "font-src 'self'",
  `connect-src 'self' ${google}`,
  "frame-src https://www.googletagmanager.com",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: enforced },
  { key: "Content-Security-Policy-Report-Only", value: trial },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  trailingSlash: true, // the live WordPress URLs all end in a slash
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      moved("/category/:path*", "/insights/"),
      moved("/tag/:path*", "/insights/"),
      moved("/author/:path*", "/insights/"),
      moved("/feed", "/insights/"),
      moved("/sitemap_index.xml", "/sitemap.xml"),
      moved("/wp-sitemap.xml", "/sitemap.xml"),
      moved("/:name(post|page|pxl-template|portfolio|service|career|product|category)-sitemap.xml", "/sitemap.xml"),
    ];
  },
  async rewrites() {
    // Theme demo content (T-shirts, agency services, a sample job): answered with 410 Gone.
    return { beforeFiles: ["product", "portfolio", "service", "career", "pxl-template", "shop", "cart", "checkout", "my-account"].map((name) => ({ source: `/${name}/:path*`, destination: "/gone" })), afterFiles: [], fallback: [] };
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
