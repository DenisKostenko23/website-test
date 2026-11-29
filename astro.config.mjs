// @ts-check
import { defineConfig, sessionDrivers } from 'astro/config';
import tina from '@tinacms/astro/integration';
import { tinaAdminDevRedirect } from '@tinacms/astro/vite';

// Pages prerender to static HTML. The one on-demand route (/tina-island,
// used by the visual editor) runs on Cloudflare Workers in production and
// on a Node server locally. Cloudflare's build servers set WORKERS_CI.
const onCloudflare = Boolean(process.env.WORKERS_CI || process.env.CF_PAGES);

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
  integrations: [tina()],
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tinaAdminDevRedirect()],
    ssr: { noExternal: ['@tinacms/astro', '@tinacms/bridge'] },
  },
});
