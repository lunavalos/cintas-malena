import { getPayload } from 'payload'
import config from './payload.config'

const createLexicalContent = (
  blocks: Array<{ type: 'h2' | 'p'; text: string }>,
) => ({
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: blocks.map((block) =>
      block.type === 'h2'
        ? {
            type: 'heading',
            tag: 'h2',
            format: '',
            indent: 0,
            version: 1,
            direction: 'ltr',
            children: [
              {
                type: 'text',
                text: block.text,
                format: 0,
                style: '',
                mode: 'normal',
                detail: 0,
                version: 1,
              },
            ],
          }
        : {
            type: 'paragraph',
            format: '',
            indent: 0,
            version: 1,
            direction: 'ltr',
            textFormat: 0,
            textStyle: '',
            children: [
              {
                type: 'text',
                text: block.text,
                format: 0,
                style: '',
                mode: 'normal',
                detail: 0,
                version: 1,
              },
            ],
          },
    ),
  },
})

async function seed() {
  const payload = await getPayload({ config })

  console.log('Iniciando seed de Cintas Malena CMS con bloques dinámicos...')

  const categoryDefs = [
    {
      name: 'Fabricación a la Medida',
      slug: 'fabricacion-a-la-medida',
      description: 'Soluciones textiles personalizadas, medidas de 5 mm a 5 cm y especificaciones técnicas.',
    },
    {
      name: 'Guías Técnicas',
      slug: 'guias-tecnicas',
      description: 'Cómo seleccionar materiales, anchos y acabados de cintas rígidas para tu industria.',
    },
    {
      name: 'Industria y Procesos',
      slug: 'industria-y-procesos',
      description: 'Tendencias en confección, sector automotriz, médico y acabados como el cabeteado.',
    },
  ]

  const categoryMap: Record<string, string | number> = {}

  for (const cat of categoryDefs) {
    const existing = await payload.find({
      collection: 'categories',
      where: { slug: { equals: cat.slug } },
    })

    if (existing.docs.length > 0) {
      categoryMap[cat.slug] = existing.docs[0].id
    } else {
      const created = await payload.create({
        collection: 'categories',
        data: cat,
      })
      categoryMap[cat.slug] = created.id
    }
  }

  const posts = [
    {
      title: 'Cinta rígida a la medida: cómo elegir el ancho ideal de 5 mm a 5 cm',
      slug: 'cinta-rigida-a-la-medida-como-elegir-ancho-ideal',
      status: 'published',
      _status: 'published',
      featured: true,
      publishedAt: '2026-03-10T12:00:00.000Z',
      category: categoryMap['fabricacion-a-la-medida'],
      authorName: 'Equipo Técnico Cintas Malena',
      readingTime: 4,
      coverImageUrl: '/images/WhatsApp%20Image%202026-12-02%20at%2016.50.19%20(2).webp',
      excerpt:
        'Guía práctica para definir el ancho, tejido y material adecuado según el uso en confección, calzado, industria automotriz o sector quirúrgico.',
      layout: [
        {
          blockType: 'richText',
          content: createLexicalContent([
            {
              type: 'p',
              text: 'En Cintas Malena S.A. de C.V. fabricamos cintas rígidas tejidas en medidas que van desde los 5 mm hasta los 5 cm de ancho. Seleccionar el ancho correcto influye directamente en la resistencia, el costo y la estética del producto terminado.',
            },
          ]),
        },
        {
          blockType: 'features',
          title: 'Rangos de ancho más solicitados',
          items: [
            {
              title: '5 mm a 15 mm',
              description:
                'Ideales para tapacosturas, cintas para hombros, jaretas, compresas y cinta umbilical.',
            },
            {
              title: '20 mm a 35 mm',
              description:
                'Recomendados para mochilas, jaladeras, fajas, cabestrillos y confección deportiva.',
            },
            {
              title: '38 mm a 5 cm',
              description:
                'Máximo soporte para maletas, cinturones, asientos automotrices y maquinaria textil.',
            },
          ],
        },
        {
          blockType: 'cta',
          eyebrow: 'FABRICACIÓN DIRECTA EN PUEBLA',
          title: '¿Necesitas un ancho o color especial?',
          description:
            'Desarrollamos cintas rígidas a la medida en poliéster, algodón y polipropileno con envíos a toda la República Mexicana.',
          buttonLabel: 'Cotizar proyecto',
          buttonUrl: '/contacto',
          theme: 'dark',
        },
      ],
    },
    {
      title: 'Poliéster, algodón o polipropileno: cómo elegir la cinta rígida ideal',
      slug: 'poliester-algodon-o-polipropileno-como-elegir-cinta-rigida',
      status: 'published',
      _status: 'published',
      featured: false,
      publishedAt: '2026-02-24T12:00:00.000Z',
      category: categoryMap['guias-tecnicas'],
      authorName: 'Ingeniería Textil · Puebla',
      readingTime: 5,
      coverImageUrl: '/images/WhatsApp%20Image%202026-12-02%20at%2016.50.19%20(7).webp',
      excerpt:
        'Comparamos resistencia a la tracción, tacto, absorción y durabilidad de los tres materiales más solicitados en medidas desde 5 mm hasta 5 cm de ancho.',
      layout: [
        {
          blockType: 'richText',
          content: createLexicalContent([
            {
              type: 'p',
              text: 'Elegir la fibra correcta determina el desempeño mecánico y estético de tu producto. En Cintas Malena fabricamos cintas rígidas a la medida desde 5 mm hasta 5 cm de ancho en poliéster, algodón y polipropileno.',
            },
            {
              type: 'h2',
              text: 'Poliéster: alta resistencia y estabilidad dimensional',
            },
            {
              type: 'p',
              text: 'El poliéster destaca por su excelente resistencia a la abrasión, baja deformación bajo tensión y retención de color. Es ideal para cintas tapacosturas, mochilas, calzado y aplicaciones automotrices.',
            },
          ]),
        },
        {
          blockType: 'imageText',
          title: 'Algodón y polipropileno según tu industria',
          text: 'El algodón es el favorito en confección de prendas, compresas, cintas umbilicales y ropa quirúrgica donde la suavidad es prioridad. Por su parte, el polipropileno es ligero, resistente a la humedad y brilla en bolsas, maletas, loncheras y jaladeras.',
          imageUrl: '/images/WhatsApp%20Image%202026-12-02%20at%2016.50.18.webp',
          imagePosition: 'right',
        },
      ],
    },
    {
      title: 'Cabeteado profesional: el detalle que eleva cordones, agujetas y prendas deportivas',
      slug: 'cabeteado-profesional-puntas-de-acetato-cordones-agujetas',
      status: 'published',
      _status: 'published',
      featured: false,
      publishedAt: '2026-02-05T12:00:00.000Z',
      category: categoryMap['industria-y-procesos'],
      authorName: 'Equipo Cintas Malena',
      readingTime: 3,
      coverImageUrl: '/images/WhatsApp%20Image%202026-12-02%20at%2016.50.19%20(5).webp',
      excerpt:
        'Conoce cómo la colocación de puntas de acetato evita el deshilachado, acelera el ensamble en línea y mejora el acabado de pants, sudaderas, bolsas y calzado.',
      layout: [
        {
          blockType: 'richText',
          content: createLexicalContent([
            {
              type: 'p',
              text: 'Un cordón o agujeta sin un terminado limpio pierde durabilidad desde el primer lavado. El servicio de cabeteado consiste en aplicar puntas de acetato con precisión industrial sobre cintas, jaretas y cordones planos o redondos.',
            },
          ]),
        },
        {
          blockType: 'faq',
          title: 'Preguntas frecuentes sobre cabeteado',
          items: [
            {
              question: '¿Sobre qué productos se puede aplicar el cabeteado?',
              answer:
                'Aplicamos puntas de acetato en agujetas planas y redondas, jaretas para pants, cordones de sudaderas, bolsas y cintas textiles.',
            },
            {
              question: '¿Pueden fabricar el cordón y entregarlo ya cortado y cabeteado?',
              answer:
                'Sí, fabricamos el cordón o cinta en el material y color que necesites y lo entregamos cortado a la medida exacta con puntas de acetato.',
            },
          ],
        },
      ],
    },
  ]

  for (const post of posts) {
    const existing = await payload.find({
      collection: 'posts',
      where: { slug: { equals: post.slug } },
    })

    if (existing.docs.length === 0) {
      await payload.create({
        collection: 'posts',
        data: post as never,
      })
      console.log(`Artículo creado: ${post.title}`)
    } else {
      await payload.update({
        collection: 'posts',
        id: existing.docs[0].id,
        data: post as never,
      })
      console.log(`Artículo actualizado con bloques: ${post.slug}`)
    }
  }

  console.log('Seed completado con éxito.')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Error en seed:', err)
  process.exit(1)
})
