import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: "@", replacement: path.resolve(projectRoot, "src") },
      { find: /^lucide-react$/, replacement: path.resolve(projectRoot, "src/lib/lucide-react.tsx") },
      { find: "lucide-react-upstream", replacement: path.resolve(projectRoot, "node_modules/lucide-react") },
      { find: /^recharts$/, replacement: path.resolve(projectRoot, "src/lib/recharts.tsx") },
      { find: "recharts-upstream", replacement: path.resolve(projectRoot, "node_modules/recharts") },
    ],
  },
  server: {
    host: true,
    port: 3000,
  },
});
