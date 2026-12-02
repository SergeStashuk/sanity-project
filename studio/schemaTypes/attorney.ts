import {defineArrayMember, defineField, defineType} from 'sanity'
import {UserIcon} from '@sanity/icons/User'

export default defineType({
  name: 'attorney',
  title: 'Attorney',
  type: 'document',
  icon: UserIcon,
  groups: [
    {name: 'profile', title: 'Profile'},
    {name: 'details', title: 'Details'},
    {name: 'connections', title: 'Connections'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    // Profile
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      group: 'profile',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'profile',
      options: {source: 'name'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      group: 'profile',
      description: 'e.g. "Managing Partner"',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      group: 'profile',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'bio',
      title: 'Bio',
      type: 'blockContent',
      group: 'profile',
    }),

    // Details
    defineField({name: 'phone', title: 'Phone', type: 'string', group: 'details'}),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      group: 'details',
      validation: (Rule) => Rule.email(),
    }),
    defineField({
      name: 'education',
      title: 'Education',
      type: 'array',
      group: 'details',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'barAdmissions',
      title: 'Bar Admissions',
      type: 'array',
      group: 'details',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'languages',
      title: 'Languages Spoken',
      type: 'array',
      group: 'details',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'details',
    }),

    // Connections
    defineField({
      name: 'office',
      title: 'Office',
      type: 'reference',
      group: 'connections',
      to: [{type: 'office'}],
    }),
    defineField({
      name: 'practiceAreas',
      title: 'Practice Areas',
      type: 'array',
      group: 'connections',
      of: [defineArrayMember({type: 'reference', to: [{type: 'practiceArea'}]})],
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
    select: {title: 'name', subtitle: 'role', media: 'photo'},
  },
})