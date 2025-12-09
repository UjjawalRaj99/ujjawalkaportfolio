import { defineConfig, type ConfigEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

// Helper to get dirname for import.meta.url
const getDirname = () => {
  try {
    if (typeof import.meta.dirname !== "undefined") {
      return import.meta.dirname;
    }
  } catch {
    // Fallback for older Node versions
  }
  return path.dirname(fileURLToPath(import.meta.url));
};

const dirname = getDirname();

export default defineConfig(async (env: ConfigEnv) => {
  const plugins = [
    react(),
    runtimeErrorOverlay(),
  ];

  // Only add Replit plugins if in Replit environment
  if (process.env.NODE_ENV !== "production" && process.env.REPL_ID !== undefined) {
    try {
      const cartographer = await import("@replit/vite-plugin-cartographer");
      const devBanner = await import("@replit/vite-plugin-dev-banner");
      plugins.push(cartographer.cartographer(), devBanner.devBanner());
    } catch (error) {
      // Ignore if Replit plugins are not available
      console.warn("Replit plugins not available:", error);
    }
  }

  return {
    plugins,
  resolve: {
    alias: {
        "@": path.resolve(dirname, "client", "src"),
        "@shared": path.resolve(dirname, "shared"),
        "@assets": path.resolve(dirname, "attached_assets"),
    },
  },
    root: path.resolve(dirname, "client"),
  build: {
      outDir: path.resolve(dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  };
});
