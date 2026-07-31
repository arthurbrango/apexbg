import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Background Startup",
    short_name: "Background Startup",
    description: "Build Something You Own.",
    start_url: "/",
    display: "standalone",
    background_color: "#FDF9F3",
    theme_color: "#FDF9F3",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
