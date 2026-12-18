import type { Block } from 'payload'

export const RichTextBlock: Block = {
  slug: 'richText',
  labels: {
    singular: 'Texto Enriquecido',
    plural: 'Textos Enriquecidos',
  },
  fields: [
    {
      name: 'content',
      label: 'Contenido',
      type: 'richText',
      required: true,
    },
  ],
}
