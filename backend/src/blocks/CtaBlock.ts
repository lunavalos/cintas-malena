import type { Block } from 'payload'

export const CtaBlock: Block = {
  slug: 'cta',
  labels: {
    singular: 'Llamado a la Acción (CTA)',
    plural: 'Llamados a la Acción (CTA)',
  },
  fields: [
    {
      name: 'eyebrow',
      label: 'Subtítulo superior (opcional)',
      type: 'text',
      defaultValue: 'FABRICACIÓN A LA MEDIDA',
    },
    {
      name: 'title',
      label: 'Título principal',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      label: 'Descripción',
      type: 'textarea',
    },
    {
      name: 'buttonLabel',
      label: 'Texto del botón',
      type: 'text',
      defaultValue: 'Cotizar proyecto',
      required: true,
    },
    {
      name: 'buttonUrl',
      label: 'Enlace del botón',
      type: 'text',
      defaultValue: '/contacto',
      required: true,
    },
    {
      name: 'theme',
      label: 'Estilo visual',
      type: 'select',
      defaultValue: 'dark',
      options: [
        { label: 'Oscuro (#141414)', value: 'dark' },
        { label: 'Claro (#F6F5F3)', value: 'light' },
      ],
    },
  ],
}
