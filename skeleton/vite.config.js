import { defineConfig, loadEnv } from "vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), "");

  return {
    base: env.BASE_URL || "/",
    plugins: [
      tanstackRouter({
        target: "react",
        autoCodeSplitting: true,
        spa: {
          enabled: true,
        },
      }),
      viteReact(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        "@": resolve(import.meta.dirname, "./src"),
      },
    },
    server: {
      host: true,
      port: parseInt(env.PORT || "3000", 10),
      allowedHosts: [env.ALLOWED_HOSTS || "localhost"],
    },
    build: {
      // Raise chunk size warning threshold to reduce noise in CI builds.
      chunkSizeWarningLimit: 1500,
    },
  };
});
