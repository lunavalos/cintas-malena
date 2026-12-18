import type { Block } from 'payload'

export const FaqBlock: Block = {
  slug: 'faq',
  labels: {
    singular: 'Preguntas Frecuentes (FAQ)',
    plural: 'Bloques de Preguntas Frecuentes',
  },
  fields: [
    {
      name: 'title',
      label: 'Título de la sección',
      type: 'text',
      defaultValue: 'Preguntas frecuentes',
      required: true,
    },
    {
      name: 'items',
      label: 'Preguntas y respuestas',
      type: 'array',
      minRows: 1,
      required: true,
      fields: [
        {
          name: 'question',
          label: 'Pregunta',
          type: 'text',
          required: true,
        },
        {
          name: 'answer',
          label: 'Respuesta',
          type: 'textarea',
          required: true,
        },
      ],
    },
  ],
}
