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
});
