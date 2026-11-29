import type { Collection } from 'tinacms';

/** "Arrested in New York? What to Do" -> "arrested-in-new-york-what-to-do" */
const slugify = (value?: string) =>
  (value ?? '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s-]+/g, '-')
    .replace(/^-|-$/g, '');

export const PostCollection: Collection = {
  name: 'post',
  label: 'Blog posts',
  path: 'content/posts',
  format: 'md',
  defaultItem: () => ({ date: new Date().toISOString(), draft: false }),
  ui: {
    router: ({ document }) => `/blog/${document._sys.filename}/`,
    filename: {
      // The file name becomes the page address: /blog/<file-name>/
      slugify: (values: { title?: string }) => slugify(values?.title),
    },
  },
  fields: [
    { type: 'string', name: 'title', label: 'Title', isTitle: true, required: true },
    {
      type: 'string',
      name: 'description',
      label: 'Short description',
      description: 'Shown on the blog page and in Google results.',
      ui: { component: 'textarea' },
    },
    { type: 'datetime', name: 'date', label: 'Publish date', required: true },
    { type: 'image', name: 'image', label: 'Cover image' },
    {
      type: 'boolean',
      name: 'draft',
      label: 'Draft (hidden from the site)',
      description: 'Turn on to save the post without publishing it.',
    },
    { type: 'rich-text', name: 'body', label: 'Text', isBody: true },
  ],
};
