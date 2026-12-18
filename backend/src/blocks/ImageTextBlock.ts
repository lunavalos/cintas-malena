import type { Block } from 'payload'

export const ImageTextBlock: Block = {
  slug: 'imageText',
  labels: {
    singular: 'Sección de Imagen y Texto',
    plural: 'Secciones de Imagen y Texto',
  },
  fields: [
    {
      name: 'title',
      label: 'Título',
      type: 'text',
      required: true,
    },
    {
      name: 'text',
      label: 'Descripción / Contenido',
      type: 'textarea',
      required: true,
    },
    {
      name: 'image',
      label: 'Imagen (Multimedia)',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'imageUrl',
      label: 'URL de imagen alternativa',
      type: 'text',
      admin: {
        description: 'Opcional: ruta externa o del frontend si no se sube archivo.',
      },
    },
    {
      name: 'imagePosition',
      label: 'Posición de la imagen',
      type: 'select',
      defaultValue: 'right',
      options: [
        { label: 'Derecha', value: 'right' },
        { label: 'Izquierda', value: 'left' },
      ],
    },
  ],
}
