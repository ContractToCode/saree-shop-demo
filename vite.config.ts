import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  plugins: [react(), tailwind()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "choreography",
              test: /node_modules[\\/](gsap|lenis|@gsap)/,
            },
            { name: "motion", test: /node_modules[\\/](framer-motion|motion)/ },
          ],
        },
      },
    },
  },
  server: { watch: { ignored: ["**/design-reference/**", "**/qa/**"] } },
});
