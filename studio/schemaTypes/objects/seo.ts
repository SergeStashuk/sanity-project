import {defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'

export default defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  icon: SearchIcon,
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      description: 'Leave empty to use the page title + " | The Sanders Law Firm".',
      validation: (Rule) => Rule.max(60).warning('Longer than 60 characters may be cut off in Google.'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.max(160).warning('Longer than 160 characters may be cut off in Google.'),
    }),
    defineField({
      name: 'shareImage',
      title: 'Share Image',
      type: 'image',
      description: 'Shown when the page is shared on social media. 1200x630 works best.',
    }),
    defineField({
      name: 'noindex',
      title: 'Hide from search engines (noindex)',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      description: 'Leave empty to use the page URL.',
    }),
    defineField({
      name: 'oldUrl',
      title: 'Old WordPress URL',
      type: 'string',
      description: 'The path on the old site, e.g. /car-accident-lawyer/. Used for redirects.',
    }),
  ],
})