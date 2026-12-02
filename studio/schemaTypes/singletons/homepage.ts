import {defineArrayMember, defineField, defineType} from 'sanity'
import {HomeIcon} from '@sanity/icons/Home'

export default defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  icon: HomeIcon,
  groups: [
    {name: 'hero', title: 'Hero'},
    {name: 'featured', title: 'Featured'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    // Hero
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({name: 'heading', title: 'Heading (H1)', type: 'string'}),
        defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3}),
        defineField({name: 'button', title: 'Button', type: 'link'}),
      ],
    }),

    // Featured
    defineField({
      name: 'featuredAttorneys',
      title: 'Featured Attorneys',
      type: 'array',
      group: 'featured',
      of: [defineArrayMember({type: 'reference', to: [{type: 'attorney'}]})],
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: 'featuredPracticeAreas',
      title: 'Featured Practice Areas',
      type: 'array',
      group: 'featured',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'practiceArea'}],
          options: {filter: '!defined(parent) && language == "en"'},
        }),
      ],
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: 'featuredResults',
      title: 'Featured Case Results',
      type: 'array',
      group: 'featured',
      of: [defineArrayMember({type: 'reference', to: [{type: 'caseResult'}]})],
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: 'featuredTestimonials',
      title: 'Featured Testimonials',
      type: 'array',
      group: 'featured',
      of: [defineArrayMember({type: 'reference', to: [{type: 'testimonial'}]})],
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
    prepare: () => ({title: 'Homepage'}),
  },
})
