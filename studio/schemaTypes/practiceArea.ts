import {defineArrayMember, defineField, defineType} from 'sanity'
import {CaseIcon} from '@sanity/icons/Case'

export default defineType({
  name: 'practiceArea',
  title: 'Practice Area',
  type: 'document',
  icon: CaseIcon,
  groups: [
    {name: 'card', title: 'Card'},
    {name: 'hero', title: 'Hero'},
    {name: 'content', title: 'Content'},
    {name: 'meta', title: 'Meta'},
    {name: 'sidebar', title: 'Sidebar'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    // set by the translations plugin
    defineField({
      name: 'language',
      type: 'string',
      readOnly: true,
      hidden: true,
    }),

    // Card
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'card',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'card',
      options: {
        source: 'title',
        documentInternationalization: {exclude: true},
      },
      validation: (Rule) => Rule.required(),
    }),

    // Hero
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading (H1)',
          type: 'string',
          description: 'Leave empty to use the title.',
        }),
        defineField({
          name: 'intro',
          title: 'Intro',
          type: 'array',
          // paragraphs only: bold, italic and links, no headings or lists
          of: [
            defineArrayMember({
              type: 'block',
              styles: [{title: 'Normal', value: 'normal'}],
              lists: [],
              marks: {
                decorators: [
                  {title: 'Bold', value: 'strong'},
                  {title: 'Italic', value: 'em'},
                ],
                annotations: [
                  defineArrayMember({
                    name: 'link',
                    title: 'Link',
                    type: 'object',
                    fields: [
                      defineField({
                        name: 'href',
                        title: 'URL',
                        type: 'url',
                        validation: (Rule) =>
                          Rule.uri({allowRelative: true, scheme: ['http', 'https', 'tel', 'mailto']}),
                      }),
                    ],
                  }),
                ],
              },
            }),
          ],
        }),
      ],
    }),

    // Content
    defineField({
      name: 'showToc',
      title: 'Show Table of Contents',
      type: 'boolean',
      group: 'content',
      description: 'Built automatically from the H2 headings.',
      initialValue: true,
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'blockContent',
      group: 'content',
    }),

    // Meta
    defineField({
      name: 'parent',
      title: 'Parent Page',
      type: 'reference',
      group: 'meta',
      to: [{type: 'practiceArea'}],
      description: 'Leave empty for a main page. Set it to make this a sub-page: /parent/slug/',
      options: {
        // only main pages, same language, not this page
        filter: ({document}) => {
          const id = document._id.replace(/^drafts\./, '')
          return {
            filter: '!defined(parent) && language == $language && !(_id in [$id, $draftId])',
            params: {language: document.language, id, draftId: `drafts.${id}`},
          }
        },
      },
      // keep it two levels deep: a page with sub-pages can't get a parent
      validation: (Rule) =>
        Rule.custom(async (value, context) => {
          if (!value || !context.document) return true
          const id = context.document._id.replace(/^drafts\./, '')
          const children = await context
            .getClient({apiVersion: '2025-02-19'})
            .fetch('count(*[_type == "practiceArea" && parent._ref == $id])', {id})
          return children > 0 ? 'This page has sub-pages, so it has to stay a main page' : true
        }),
    }),
    defineField({
      name: 'reviewedBy',
      title: 'Reviewed By',
      type: 'reference',
      group: 'meta',
      to: [{type: 'attorney'}],
    }),
    defineField({
      name: 'lastUpdated',
      title: 'Last Updated',
      type: 'date',
      group: 'meta',
    }),

    // Sidebar
    defineField({
      name: 'office',
      title: 'Office',
      type: 'reference',
      group: 'sidebar',
      to: [{type: 'office'}],
      description: 'Leave empty to use the default office from Site Settings.',
    }),
    defineField({
      name: 'relatedPages',
      title: 'Related Pages',
      type: 'array',
      group: 'sidebar',
      of: [
        {
          type: 'reference',
          to: [{type: 'practiceArea'}],
          options: {
            filter: ({document}) => ({
              filter: 'language == $language',
              params: {language: document.language},
            }),
          },
        },
      ],
      description: 'Leave empty to use the defaults from Site Settings.',
      validation: (Rule) => Rule.unique(),
    }),

    // SEO
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    select: {title: 'title', language: 'language', parentTitle: 'parent.title'},
    prepare({title, language, parentTitle}) {
      const under = parentTitle ? `under ${parentTitle}` : ''
      return {title, subtitle: [language?.toUpperCase(), under].filter(Boolean).join(' - ')}
    },
  },
})