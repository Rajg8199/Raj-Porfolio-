import type { NextConfig } from "next";

/** Old addresses of this site; each one permanently redirects to the current domain, path kept. */
const oldHosts = ["raj-portfolio-v2-ten.vercel.app"];

const nextConfig: NextConfig = {
  async redirects() {
    return oldHosts.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://rajgupta8199.vercel.app/:path*",
      permanent: true,
    }));
  },
};

export default nextConfig;
