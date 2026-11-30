import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
    const robotsHeader = allowIndexing ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }];
    return [{ source: "/(.*)", headers: [...securityHeaders, ...robotsHeader] }];
  },
};

export default nextConfig;
