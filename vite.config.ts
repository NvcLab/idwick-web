import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function preloadLatinFont(): Plugin {
  return {
    name: 'preload-latin-font',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      const latinFont = Object.keys(ctx.bundle).find(
        (file) => file.includes('geist-latin-wght-normal') && file.endsWith('.woff2'),
      );
      if (!latinFont) return html;
      const tag = `    <link rel="preload" as="font" type="font/woff2" href="/${latinFont}" crossorigin />\n`;
      return html.replace('</head>', `${tag}  </head>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadLatinFont()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    sourcemap: true,
  },
});
