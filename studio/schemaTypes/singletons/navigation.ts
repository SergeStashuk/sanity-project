import {defineArrayMember, defineField, defineType} from 'sanity'
import {MenuIcon} from '@sanity/icons/Menu'

export default defineType({
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  icon: MenuIcon,
  fields: [
    defineField({
      name: 'headerMenu',
      title: 'Header Menu',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'menuItem',
          title: 'Menu Item',
          type: 'object',
          fields: [
            defineField({
              name: 'link',
              title: 'Link',
              type: 'link',
              description: 'Leave the page empty if the item should only open its submenu.',
              validation: (Rule) =>
                Rule.custom((link?: {label?: string}) => (link?.label ? true : 'Add a label')),
            }),
            defineField({
              name: 'submenu',
              title: 'Submenu',
              type: 'array',
              of: [defineArrayMember({type: 'link'})],
            }),
          ],
          preview: {
            select: {title: 'link.label', submenu: 'submenu'},
            prepare({title, submenu}) {
              const count = submenu?.length ?? 0
              return {title, subtitle: count ? `${count} submenu links` : undefined}
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'footerMenus',
      title: 'Footer Menus',
      type: 'array',
      description: 'Each menu is one column in the footer.',
      of: [
        defineArrayMember({
          name: 'footerMenu',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Column Title',
              type: 'string',
            }),
            defineField({
              name: 'links',
              title: 'Links',
              type: 'array',
              of: [defineArrayMember({type: 'link'})],
            }),
          ],
          preview: {select: {title: 'title'}},
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Navigation'}),
  },
})
