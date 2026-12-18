import type { Block } from 'payload'

export const FeaturesBlock: Block = {
  slug: 'features',
  labels: {
    singular: 'Características (Features)',
    plural: 'Bloques de Características',
  },
  fields: [
    {
      name: 'title',
      label: 'Título de la sección',
      type: 'text',
      required: true,
    },
    {
      name: 'items',
      label: 'Lista de características',
      type: 'array',
      minRows: 1,
      required: true,
      fields: [
        {
          name: 'title',
          label: 'Título',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          label: 'Descripción',
          type: 'textarea',
          required: true,
        },
      ],
    },
  ],
}
