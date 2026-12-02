import {defineConfig, type DocumentActionComponent} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {
  documentInternationalization,
  useDeleteTranslationAction,
} from '@sanity/document-internationalization'
import {schemaTypes, singletonTypes} from './schemaTypes'

const singletons = new Set(singletonTypes)
const translatedTypes = ['practiceArea']
const plurals: Record<string, string> = {
  practiceArea: 'Practice Areas',
  attorney: 'Attorneys',
  page: 'Pages',
  newsPost: 'News Posts',
  newsCategory: 'News Categories',
  video: 'Videos',
  office: 'Offices',
  caseResult: 'Case Results',
  testimonial: 'Testimonials',
  faqItem: 'FAQ Items',
}

export default defineConfig({
  name: 'default',
  title: 'Claudless Sanders',
  icon: () => <img src="/static/logoSanders.webp" alt="" style={{width: '100%'}} />,

  projectId: 'bjtm4syo',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            ...singletonTypes.map((type) =>
              S.documentTypeListItem(type).child(S.document().schemaType(type).documentId(type)),
            ),
            S.divider(),
            ...S.documentTypeListItems()
              .filter((item) => !singletons.has(item.getId()!))
              .filter((item) => item.getId() !== 'translation.metadata')
              .map((item) => item.title(plurals[item.getId()!] ?? item.getTitle()!)),
          ]),
    }),
    visionTool(),
    documentInternationalization({
      supportedLanguages: [
        {id: 'en', title: 'English'},
        {id: 'es', title: 'Spanish'},
      ],
      schemaTypes: translatedTypes,
    }),
  ],

  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(
        ({id, schemaType}) =>
          !singletons.has(schemaType) &&
          !translatedTypes.includes(id),
      ),
  },

  document: {
    actions: (input, context) => {
      if (singletons.has(context.schemaType)) {
        return input.filter(
          ({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action),
        )
      }
      if (translatedTypes.includes(context.schemaType)) {
        return [...input, useDeleteTranslationAction as DocumentActionComponent]
      }
      return input
    },
  },
})
