// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://aihackforfreedom.org',
  // Emit /apply.html (not /apply/index.html) so GitHub Pages serves the same
  // extensionless URLs as before: /apply, /judge, /winners, /schedule.
  build: { format: 'file' },
  // Lossless whitespace compression: keeps HTML whitespace semantics (a line
  // break between two inline elements still renders as a space), unlike the
  // JSX-style default.
  compressHTML: true,
  vite: {
    build: {
      // Ship CSS as written. The minifier rewrites values into "equivalent"
      // forms that do not render identically: rgba() alphas become 8-digit hex
      // (off by up to 1/255), and only the last of -webkit-backdrop-filter /
      // backdrop-filter survives.
      cssMinify: false,
    },
  },
});
