import {defineArrayMember, defineField, defineType} from 'sanity'
import {DoubleQuoteIcon} from '@sanity/icons/DoubleQuote'

export default defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  icon: DoubleQuoteIcon,
  fields: [
    defineField({
      name: 'clientName',
      title: 'Client Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'object',
      description: 'Short headline above the quote, e.g. "They fought for me".',
      fields: [
        defineField({name: 'en', title: 'English', type: 'string'}),
        defineField({name: 'es', title: 'Spanish', type: 'string'}),
      ],
    }),
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'object',
      fields: [
        defineField({
          name: 'en',
          title: 'English',
          type: 'text',
          rows: 4,
          validation: (Rule) => Rule.required(),
        }),
        defineField({name: 'es', title: 'Spanish', type: 'text', rows: 4}),
      ],
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'attorneys',
      title: 'Attorneys',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'attorney'}]})],
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: 'practiceArea',
      title: 'Practice Area',
      type: 'reference',
      to: [{type: 'practiceArea'}],
    }),
  ],
  preview: {
    select: {clientName: 'clientName', title: 'title.en', quote: 'quote.en'},
    prepare({clientName, title, quote}) {
      return {title: clientName, subtitle: title || quote}
    },
  },
})
