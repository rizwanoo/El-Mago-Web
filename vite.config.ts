import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const rootDir = import.meta.dirname;

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Resolves absolute OG image/URL meta tags at build time on Vercel/hosting
      {
        name: 'inject-build-og-origin',
        transformIndexHtml(html: string): string {
          const rawUrl =
            process.env.APP_URL ||
            (process.env.VERCEL_PROJECT_PRODUCTION_URL
              ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
              : process.env.VERCEL_URL
              ? `https://${process.env.VERCEL_URL}`
              : '');
          const origin = rawUrl.replace(/\/$/, '');
          if (!origin) return html;
          return html
            .replaceAll('https://el-mago-lv/', `${origin}/`)
            .replaceAll(
              'content="/assets/images/el-mago/logo/el-mago-og-share.png"',
              `content="${origin}/assets/images/el-mago/logo/el-mago-og-share.png"`
            )
            .replaceAll(
              '"image": "/assets/images/el-mago/logo/el-mago-og-share.png"',
              `"image": "${origin}/assets/images/el-mago/logo/el-mago-og-share.png"`
            )
            .replaceAll(
              '"logo": "/assets/images/el-mago/logo/el-mago-original-logo.png"',
              `"logo": "${origin}/assets/images/el-mago/logo/el-mago-original-logo.png"`
            );
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
