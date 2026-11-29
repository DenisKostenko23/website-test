/**
 * Content loaders. Each one reads a JSON file through the generated Tina
 * client; `requestWithMetadata` adds the data the visual editor needs so
 * clicking text on the page opens the matching field.
 */
import { requestWithMetadata } from '@tinacms/astro/data';
import client from '../../tina/__generated__/client';

export const getHome = () =>
  requestWithMetadata(client.queries.home({ relativePath: 'home.json' }), { priority: 'primary' });

export const getSite = () =>
  requestWithMetadata(client.queries.site({ relativePath: 'site.json' }));

export const getPost = (slug: string) =>
  requestWithMetadata(client.queries.post({ relativePath: `${slug}.md` }), { priority: 'primary' });

/** Published posts, newest first. */
export const getPosts = async () => {
  const res = await client.queries.postConnection({ first: 1000 });
  return (res.data.postConnection.edges ?? [])
    .map((e) => e?.node)
    .filter((p): p is NonNullable<typeof p> => !!p && !p.draft)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
};

/** "2026-11-29T10:00:00Z" -> "November 29, 2026" */
export const formatDate = (date?: string | null) =>
  date ? new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : '';

export type Home = Awaited<ReturnType<typeof getHome>>['data']['home'];
export type Post = Awaited<ReturnType<typeof getPost>>['data']['post'];
export type Site = Awaited<ReturnType<typeof getSite>>['data']['site'];

/** "646 663 4430" -> "tel:6466634430" */
export const tel = (phone?: string | null) => `tel:${(phone ?? '').replace(/[^\d+]/g, '')}`;

/** Drops the nulls Tina allows in lists. */
export const items = <T,>(list?: (T | null)[] | null) => (list ?? []).filter((x): x is T => x != null);

/** "1" -> "01" */
export const pad = (i: number) => String(i + 1).padStart(2, '0');
