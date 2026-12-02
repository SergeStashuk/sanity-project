import {defineField, defineType} from 'sanity'
import {PinIcon} from '@sanity/icons/Pin'

const isGoogleMapsEmbed = (value: string) => /https:\/\/www\.google\.com\/maps\/embed\?pb=/.test(value)

export default defineType({
  name: 'office',
  title: 'Office',
  type: 'document',
  icon: PinIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'e.g. Manhattan',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'text',
      rows: 3,
      description: 'Line breaks show on the site as they are typed here.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'directionsLink',
      title: 'Get Directions Link',
      type: 'url',
      description: 'Google Maps directions URL.',
    }),
    defineField({
      name: 'mapEmbed',
      title: 'Map Embed Code',
      type: 'text',
      rows: 4,
      description: 'In Google Maps: Share > Embed a map > Copy HTML. Paste the whole <iframe> here.',
      validation: (Rule) =>
        Rule.custom((value) =>
          !value || isGoogleMapsEmbed(value) ? true : 'Paste the embed code from Google Maps',
        ),
    }),
  ],
  preview: {
    select: {title: 'name', address: 'address'},
    prepare({title, address}) {
      return {title, subtitle: address?.split('\n')[0]}
    },
  },
})
