import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getBlogPostBySlug, type BlogPost } from '@/lib/payload'
import { BlogPostLiveView } from '@/components/blog/BlogPostLiveView'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ preview?: string }>
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params
  const { preview } = await searchParams
  const { post } = await getBlogPostBySlug(slug, preview === 'true')
  if (!post) {
    return { title: preview === 'true' ? 'Vista previa del artículo' : 'Artículo no encontrado' }
  }
  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params, searchParams }: Props) {
  const { slug } = await params
  const { preview } = await searchParams
  const isPreview = preview === 'true'
  const { post, rawDoc } = await getBlogPostBySlug(slug, isPreview)

  if (!post) {
    if (isPreview) {
      const emptyDraft: BlogPost = {
        id: 'preview',
        title: 'Vista previa del artículo',
        slug,
        excerpt: 'Escribe el título, resumen y bloques dinámicos en Payload para verlos aquí en vivo.',
        publishedAt: new Date().toISOString(),
        authorName: 'Equipo Cintas Malena',
        readingTime: 4,
        layout: [],
      }
      return <BlogPostLiveView initialPost={emptyDraft} rawDoc={{}} isPreview />
    }
    notFound()
  }

  return <BlogPostLiveView initialPost={post} rawDoc={rawDoc} isPreview={isPreview} />
}
