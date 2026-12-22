import type { NextConfig } from "next";

const old = (source: string, destination: string) => ({ source, destination, permanent: true });

const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/services", has: [{ type: "query", key: "tab", value: "web-development" }], destination: "/seo", permanent: true },
      { source: "/services", has: [{ type: "query", key: "tab", value: "(voice-ai|ai-automation)" }], destination: "/ai-implementation", permanent: true },
      old("/services", "/"),
      old("/portfolio", "/about"),
      old("/careers", "/about"),
      old("/blog", "/"),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
    ] }];
  },
};
export default config;
