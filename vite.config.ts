import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Relative asset paths so the static build works on a domain root
// and on a project subpath such as GitHub Pages.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "./",
});
