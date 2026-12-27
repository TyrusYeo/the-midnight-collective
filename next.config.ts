import type { NextConfig } from "next";

/** The paper plane game is its own Vercel project, shown under /paper-plane on this domain. */
const PAPER_PLANE = process.env.PAPER_PLANE_URL ?? "https://paper-plane-eta.vercel.app";

const nextConfig: NextConfig = {
  rewrites: async () => [
    { source: "/paper-plane", destination: `${PAPER_PLANE}/paper-plane` },
    { source: "/paper-plane/:path+", destination: `${PAPER_PLANE}/paper-plane/:path+` },
  ],
};

export default nextConfig;
