// @ts-check
import { defineConfig, sessionDrivers } from 'astro/config';
import tina from '@tinacms/astro/integration';
import { tinaAdminDevRedirect } from '@tinacms/astro/vite';
import { appendFile } from 'node:fs/promises';

// Pages prerender to static HTML. The one on-demand route (/tina-island,
// used by the visual editor) runs on Cloudflare Workers in production and
// on a Node server locally. Cloudflare's build servers set WORKERS_CI.
const onCloudflare = Boolean(process.env.WORKERS_CI || process.env.CF_PAGES);

// Test sites stay out of search engines. Set ALLOW_INDEXING=true in the
// hosting build variables only for the live site on the client's domain.
const allowIndexing = process.env.ALLOW_INDEXING === 'true';

// Sends "X-Robots-Tag: noindex" with every file (pages, images, /admin),
// so nothing from a test site shows up in Google.
const noindexHeader = {
  name: 'noindex-header',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (allowIndexing) return;
      await appendFile(new URL('./_headers', dir), '\n/*\n  X-Robots-Tag: noindex, nofollow\n');
    },
  },
};

async function getAdapter() {
  if (onCloudflare) {
    return (await import('@astrojs/cloudflare')).default({
      imageService: 'passthrough',
      prerenderEnvironment: 'node',
    });
  }
  return (await import('@astrojs/node')).default({ mode: 'standalone' });
}

export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  output: 'static',
  adapter: await getAdapter(),
  // The site keeps no sessions, so no Cloudflare KV storage is needed.
  session: onCloudflare ? { driver: sessionDrivers.null() } : undefined,
  integrations: [tina(), noindexHeader],
  build: { inlineStylesheets: 'always' },
  vite: {
    define: { 'import.meta.env.ALLOW_INDEXING': JSON.stringify(allowIndexing) },
    plugins: [tinaAdminDevRedirect()],
    ssr: { noExternal: ['@tinacms/astro', '@tinacms/bridge'] },
  },
});
