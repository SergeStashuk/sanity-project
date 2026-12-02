import {defineArrayMember, defineField, defineType} from 'sanity'
import {StarIcon} from '@sanity/icons/Star'

export default defineType({
  name: 'testimonialsBlock',
  title: 'Testimonials Carousel',
  type: 'object',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'testimonials',
      title: 'Testimonials',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'testimonial'}]})],
      description: 'Leave empty to show the featured testimonials.',
      validation: (Rule) => Rule.unique(),
    }),
  ],
  preview: {
    select: {count: 'testimonials.length'},
    prepare({count}) {
      return {
        title: 'Testimonials carousel',
        subtitle: count ? `${count} selected` : 'Featured testimonials',
      }
    },
  },
})
