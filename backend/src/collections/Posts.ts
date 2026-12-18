import type { CollectionConfig } from 'payload'
import { RichTextBlock } from '../blocks/RichTextBlock'
import { ImageTextBlock } from '../blocks/ImageTextBlock'
import { CtaBlock } from '../blocks/CtaBlock'
import { FeaturesBlock } from '../blocks/FeaturesBlock'
import { FaqBlock } from '../blocks/FaqBlock'

const formatSlug = (val: string): string =>
  val
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

const frontendURL = process.env.FRONTEND_URL || 'http://localhost:3000'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: 'Artículo',
    plural: 'Artículos del Blog',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'status', 'publishedAt'],
    livePreview: {
      url: ({ data }) => {
        const slug = typeof data?.slug === 'string' && data.slug ? data.slug : 'preview'
        return `${frontendURL}/blog/${slug}?preview=true`
      },
    },
  },
  versions: {
    drafts: {
      autosave: {
        interval: 400,
      },
    },
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contenido Principal',
          fields: [
            {
              name: 'title',
              label: 'Título del Artículo',
              type: 'text',
              required: true,
            },
            {
              name: 'excerpt',
              label: 'Resumen / Extracto',
              type: 'textarea',
              required: true,
              admin: {
                description:
                  'Extracto visible en las tarjetas del blog y metadatos del artículo.',
              },
            },
            {
              name: 'coverImage',
              label: 'Imagen Destacada (Hero)',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'coverImageUrl',
              label: 'URL de imagen de portada alternativa',
              type: 'text',
              admin: {
                description:
                  'Opcional: ruta externa o del frontend si no se sube archivo a Multimedia.',
              },
            },
            {
              name: 'layout',
              label: 'Bloques Dinámicos de Contenido',
              type: 'blocks',
              blocks: [
                RichTextBlock,
                ImageTextBlock,
                CtaBlock,
                FeaturesBlock,
                FaqBlock,
              ],
            },
            {
              name: 'content',
              label: 'Contenido clásico (opcional / compatibilidad)',
              type: 'richText',
              required: false,
              admin: {
                condition: (_, siblingData) =>
                  !siblingData?.layout || siblingData.layout.length === 0,
              },
            },
          ],
        },
        {
          label: 'Clasificación & Metadatos',
          fields: [
            {
              name: 'slug',
              label: 'Slug (URL)',
              type: 'text',
              required: true,
              unique: true,
              index: true,
              admin: {
                description: 'Se genera automáticamente del título si se deja vacío.',
              },
              hooks: {
                beforeValidate: [
                  ({ value, data }) => {
                    if (typeof value === 'string' && value.trim().length > 0) {
                      return formatSlug(value)
                    }
                    if (data?.title && typeof data.title === 'string') {
                      return formatSlug(data.title)
                    }
                    return value
                  },
                ],
              },
            },
            {
              name: 'category',
              label: 'Categoría',
              type: 'relationship',
              relationTo: 'categories',
              required: false,
            },
            {
              name: 'authorName',
              label: 'Autor',
              type: 'text',
              defaultValue: 'Equipo Cintas Malena',
            },
            {
              name: 'readingTime',
              label: 'Tiempo de lectura (min)',
              type: 'number',
              defaultValue: 4,
              min: 1,
              max: 60,
            },
            {
              name: 'publishedAt',
              label: 'Fecha de publicación',
              type: 'date',
              required: true,
              defaultValue: () => new Date().toISOString(),
              admin: {
                date: {
                  pickerAppearance: 'dayOnly',
                },
              },
            },
            {
              name: 'status',
              label: 'Estado',
              type: 'select',
              defaultValue: 'published',
              required: true,
              options: [
                { label: 'Borrador', value: 'draft' },
                { label: 'Publicado', value: 'published' },
              ],
            },
            {
              name: 'featured',
              label: 'Artículo destacado',
              type: 'checkbox',
              defaultValue: false,
            },
          ],
        },
      ],
    },
  ],
}
