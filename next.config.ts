import type { NextConfig } from "next";

/**
 * The Faraway Project is its own Vercel project, shown under /the-faraway-project on this domain. It used to be under
 * /paper-plane. Letters were shared with that address, so it is still passed on, and the game sends people to the new one.
 */
const PAPER_PLANE = process.env.PAPER_PLANE_URL ?? "https://paper-plane-eta.vercel.app";

const nextConfig: NextConfig = {
  rewrites: async () => [
    { source: "/the-faraway-project", destination: `${PAPER_PLANE}/the-faraway-project` },
    { source: "/the-faraway-project/:path+", destination: `${PAPER_PLANE}/the-faraway-project/:path+` },
    { source: "/paper-plane", destination: `${PAPER_PLANE}/paper-plane` },
    { source: "/paper-plane/:path+", destination: `${PAPER_PLANE}/paper-plane/:path+` },
  ],
};

export default nextConfig;
