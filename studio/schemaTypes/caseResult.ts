import {defineArrayMember, defineField, defineType} from 'sanity'
import {BillIcon} from '@sanity/icons/Bill'

export default defineType({
  name: 'caseResult',
  title: 'Case Result',
  type: 'document',
  icon: BillIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'amount',
      title: 'Amount ($)',
      type: 'number',
      description: 'Whole dollars, no commas, e.g. 1500000',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: 'outcome',
      title: 'Verdict or Settlement',
      type: 'string',
      options: {
        list: [
          {title: 'Verdict', value: 'verdict'},
          {title: 'Settlement', value: 'settlement'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
    }),
    defineField({
      name: 'caseType',
      title: 'Case Type',
      type: 'string',
      description: 'e.g. "Car Accident"',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'object',
      fields: [
        defineField({name: 'en', title: 'English', type: 'text', rows: 3}),
        defineField({name: 'es', title: 'Spanish', type: 'text', rows: 3}),
      ],
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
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
    defineField({
      name: 'newsPost',
      title: 'News Post',
      type: 'reference',
      to: [{type: 'newsPost'}],
      description: 'Optional. A news post about this result.',
    }),
  ],
  orderings: [
    {title: 'Amount, highest first', name: 'amountDesc', by: [{field: 'amount', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'title', amount: 'amount', outcome: 'outcome'},
    prepare({title, amount, outcome}) {
      const money = typeof amount === 'number' ? `$${amount.toLocaleString('en-US')}` : ''
      return {title, subtitle: [money, outcome].filter(Boolean).join(' - ')}
    },
  },
})
