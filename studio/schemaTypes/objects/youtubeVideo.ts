import {defineField, defineType} from 'sanity'
import {VideoIcon} from '@sanity/icons/Video'

export default defineType({
  name: 'youtubeVideo',
  title: 'YouTube Video',
  type: 'object',
  icon: VideoIcon,
  fields: [
    defineField({
      name: 'url',
      title: 'YouTube Video URL',
      type: 'url',
      validation: (Rule) => Rule.required().uri({scheme: ['https']}),
    }),
  ],
  preview: {
    select: {url: 'url'},
    prepare({url}) {
      return {title: 'YouTube video', subtitle: url}
    },
  },
})
