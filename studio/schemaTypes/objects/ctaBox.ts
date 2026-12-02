import {defineField, defineType} from 'sanity'
import {LaunchIcon} from '@sanity/icons/Launch'

// text is hardcoded on the site, same box everywhere
export default defineType({
  name: 'ctaBox',
  title: 'CTA Box',
  type: 'object',
  icon: LaunchIcon,
  fields: [
    // objects need at least one field
    defineField({
      name: 'placeholder',
      type: 'string',
      hidden: true,
    }),
  ],
  preview: {
    prepare() {
      return {title: 'CTA box', subtitle: 'We Have Your Back'}
    },
  },
})
