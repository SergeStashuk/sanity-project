import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    // Defaults
    defineField({
      name: 'defaultOffice',
      title: 'Default Office',
      type: 'reference',
      to: [{type: 'office'}],
      description: 'Used on practice pages that have no office set.',
    }),
    defineField({
      name: 'defaultRelatedPages',
      title: 'Default Related Pages',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'practiceArea'}]})],
      description: 'Used on practice pages that have no related pages set.',
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: 'defaultShareImage',
      title: 'Default Share Image',
      type: 'image',
      description: 'Used when a page has no share image or featured image. 1200x630 works best.',
    }),
  ],
  preview: {
    prepare: () => ({title: 'Site Settings'}),
  },
})
