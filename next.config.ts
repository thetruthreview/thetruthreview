import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Standalone landing pages served from /public as static HTML.
  async rewrites() {
    return [
      { source: "/glucotex", destination: "/glucotex/index.html" },
      { source: "/glucotex/se", destination: "/glucotex/se/index.html" },
      { source: "/glucotex/at", destination: "/glucotex/at/index.html" },
      { source: "/glucotex/de", destination: "/glucotex/de/index.html" },
      { source: "/thermoignite", destination: "/thermoignite/index.html" },
      { source: "/breathizen", destination: "/breathizen/index.html" },
      { source: "/neweraprotect", destination: "/neweraprotect/index.html" },
      { source: "/klaronail", destination: "/klaronail/index.html" },
      { source: "/nervealive", destination: "/nervealive/index.html" },
      { source: "/sugardefender", destination: "/sugardefender/index.html" },
      { source: "/dentavive", destination: "/dentavive/index.html" },
      { source: "/kerafirmpro", destination: "/kerafirmpro/index.html" },
      { source: "/dermaessential", destination: "/dermaessential/index.html" },
      { source: "/phytomemone", destination: "/phytomemone/index.html" },
      { source: "/manforcex", destination: "/manforcex/index.html" },
      { source: "/villora", destination: "/villora/index.html" },
      { source: "/vapolung", destination: "/vapolung/index.html" },
      { source: "/honeyharmony", destination: "/honeyharmony/index.html" },
      { source: "/audifort", destination: "/audifort/index.html" },
      { source: "/gelatinesculpt", destination: "/gelatinesculpt/index.html" },
      { source: "/gelagen", destination: "/gelagen/index.html" },
      { source: "/slimtide", destination: "/slimtide/index.html" },
      { source: "/memohoney", destination: "/memohoney/index.html" },
      { source: "/memodyne", destination: "/memodyne/index.html" },
      { source: "/sodatide", destination: "/sodatide/index.html" },
      { source: "/sodapeak", destination: "/sodapeak/index.html" },
      { source: "/vapocept", destination: "/vapocept/index.html" },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
