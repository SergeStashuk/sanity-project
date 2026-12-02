import {defineField, defineType} from 'sanity'
import {LinkIcon} from '@sanity/icons/Link'

export default defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
    }),
    defineField({
      name: 'linkType',
      title: 'Link Type',
      type: 'string',
      options: {
        list: [
          {title: 'Internal page', value: 'internal'},
          {title: 'External URL', value: 'external'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'internal',
    }),
    defineField({
      name: 'internal',
      title: 'Internal Page',
      type: 'reference',
      to: [
        {type: 'practiceArea'},
        {type: 'attorney'},
        {type: 'page'},
        {type: 'newsPost'},
        {type: 'newsCategory'},
        {type: 'video'},
      ],
      hidden: ({parent}) => parent?.linkType !== 'internal',
    }),
    defineField({
      name: 'external',
      title: 'External URL',
      type: 'url',
      validation: (Rule) => Rule.uri({allowRelative: true, scheme: ['http', 'https', 'tel', 'mailto']}),
      hidden: ({parent}) => parent?.linkType !== 'external',
    }),
  ],
  preview: {
    select: {label: 'label', linkType: 'linkType', page: 'internal.title', name: 'internal.name', url: 'external'},
    prepare({label, linkType, page, name, url}) {
      const target = linkType === 'external' ? url : page || name
      return {title: label, subtitle: target}
    },
  },
})