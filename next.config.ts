import type { NextConfig } from "next";

const moved = (source: string, destination: string) => ({ source, destination, statusCode: 301 as const });

const nextConfig: NextConfig = {
  trailingSlash: true, // the live WordPress URLs all end in a slash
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
