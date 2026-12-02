import {defineField, defineType} from 'sanity'
import {ImageIcon} from '@sanity/icons/Image'

export default defineType({
  name: 'imageWithAlt',
  title: 'Image',
  type: 'image',
  icon: ImageIcon,
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt Text',
      type: 'string',
      description: 'Describe the image for screen readers and Google.',
      validation: (Rule) => Rule.required(),
    }),
  ],
})
