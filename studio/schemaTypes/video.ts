import {defineArrayMember, defineField, defineType} from 'sanity'
import {PlayIcon} from '@sanity/icons/Play'

export default defineType({
  name: 'video',
  title: 'Video',
  type: 'document',
  icon: PlayIcon,
  groups: [
    {name: 'video', title: 'Video'},
    {name: 'text', title: 'Text'},
    {name: 'connections', title: 'Connections'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    // Video
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'video',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'video',
      options: {source: 'title'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube URL',
      type: 'url',
      group: 'video',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'thumbnail',
      title: 'Thumbnail',
      type: 'imageWithAlt',
      group: 'video',
      description: 'Leave empty to use the YouTube thumbnail.',
    }),
    defineField({
      name: 'uploadDate',
      title: 'Upload Date',
      type: 'date',
      group: 'video',
      description: 'Needed for Google video results.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      group: 'video',
      description: 'Minutes:seconds, e.g. 2:45. Needed for Google video results.',
      validation: (Rule) =>
        Rule.required().regex(/^(\d+:)?\d{1,2}:\d{2}$/, {name: 'm:ss or h:mm:ss'}),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      group: 'video',
    }),

    // Text
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      group: 'text',
      rows: 4,
    }),
    defineField({
      name: 'transcript',
      title: 'Transcript',
      type: 'text',
      group: 'text',
      rows: 12,
    }),

    // Connections
    defineField({
      name: 'speaker',
      title: 'Speaker',
      type: 'reference',
      group: 'connections',
      to: [{type: 'attorney'}],
    }),
    defineField({
      name: 'relatedPages',
      title: 'Related Pages',
      type: 'array',
      group: 'connections',
      of: [defineArrayMember({type: 'reference', to: [{type: 'practiceArea'}]})],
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
    select: {title: 'title', subtitle: 'duration', media: 'thumbnail'},
  },
})
