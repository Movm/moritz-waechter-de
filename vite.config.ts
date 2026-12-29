import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import { imagetools } from 'vite-imagetools';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    // MDX support with frontmatter
    mdx({
      remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter],
    }),
    // React plugin
    react(),
    // Image optimization
    imagetools(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@assets': path.resolve(__dirname, './src/assets'),
      '@styles': path.resolve(__dirname, './src/styles'),
    },
  },
  define: {
    __BUILD_YEAR__: new Date().getFullYear(),
  },
  publicDir: 'static',
  // Alles in den Vorrender-Build packen, Node kann manche Pakete sonst nicht direkt laden
  ssr: isSsrBuild ? { noExternal: true } : undefined,
  build: {
    outDir: isSsrBuild ? '.prerender' : 'build',
    copyPublicDir: !isSsrBuild,
    // Daraus liest scripts/prerender.mjs die Styles je Seite
    manifest: !isSsrBuild,
    sourcemap: !isSsrBuild,
    rollupOptions: isSsrBuild ? undefined : {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-dom/client', 'react-router-dom'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
}));
