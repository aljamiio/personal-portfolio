
import { defineConfig } from "vite";
import { createHtmlPlugin } from "@easy-vite/plugin-html";

export default defineConfig({
  plugins: [
    createHtmlPlugin({
      minify: true,

      inject: {
        ejsOptions: {
          root: process.cwd(),
        },
      },
    }),
  ],

  server: {
    host: true,
    port: 5173,
    strictPort: true,
  },

  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
