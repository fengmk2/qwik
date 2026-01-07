import { defineConfig } from "@voidzero-dev/vite-plus";
import { qwikVite } from "@qwik.dev/core/optimizer";
export default defineConfig({
  plugins: [
    qwikVite({
      debug: true,
    }),
  ],
  build: {
    minify: true,
  },
});
