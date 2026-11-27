import { vitePlugin as remix } from "@remix-run/dev";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

declare module "@remix-run/node" {
  interface Future {
    v3_singleFetch: true;
  }
}

export default defineConfig(({ command }) => {
  const basePath = command === "build" ? "/macOS/" : "/";

  return {
    // Use root "/" locally in dev, and "/macOS/" for GitHub Pages build
    base: basePath,

    plugins: [
      remix({
        // Static SPA deployment
        ssr: false,

        // Remix routing base path
        basename: basePath,

        future: {
          v3_fetcherPersist: true,
          v3_relativeSplatPath: true,
          v3_throwAbortReason: true,
          v3_singleFetch: true,
          v3_lazyRouteDiscovery: true,
        },
      }),

      tsconfigPaths(),
    ],
  };
});
