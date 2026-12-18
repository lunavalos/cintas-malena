import React from 'react'
import type { LexicalNode, LexicalRichText } from '@/lib/payload'

function renderInlineText(node: LexicalNode, key: number): React.ReactNode {
  const text = node.text ?? ''
  const fmt = typeof node.format === 'number' ? node.format : 0

  let content: React.ReactNode = text
  if (fmt & 1) content = <strong key={`b-${key}`} className="font-bold text-black">{content}</strong>
  if (fmt & 2) content = <em key={`i-${key}`}>{content}</em>
  if (fmt & 8) content = <u key={`u-${key}`}>{content}</u>

  return <React.Fragment key={key}>{content}</React.Fragment>
}

function renderNode(node: LexicalNode, index: number): React.ReactNode {
  if (node.type === 'text') {
    return renderInlineText(node, index)
  }

  const children = node.children?.map((child, idx) => renderNode(child, idx))

  switch (node.type) {
    case 'heading': {
      if (node.tag === 'h3') {
        return (
          <h3 key={index} className="mt-8 mb-3 text-xl font-bold text-black">
            {children}
          </h3>
        )
      }
      return (
        <h2 key={index} className="mt-10 mb-4 text-2xl font-bold tracking-tight text-black sm:text-3xl">
          {children}
        </h2>
      )
    }
    case 'quote':
      return (
        <blockquote
          key={index}
          className="my-6 border-l-4 border-[#EA1F22] bg-[#F6F5F3] py-4 pr-5 pl-6 text-base italic text-black/80"
        >
          {children}
        </blockquote>
      )
    case 'list':
      return node.listType === 'number' ? (
        <ol key={index} className="my-5 list-decimal space-y-2 pl-6 text-base text-black/80">
          {children}
        </ol>
      ) : (
        <ul key={index} className="my-5 list-disc space-y-2 pl-6 text-base text-black/80">
          {children}
        </ul>
      )
    case 'listitem':
      return <li key={index}>{children}</li>
    case 'link':
      return (
        <a
          key={index}
          href={node.url || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#EA1F22] underline underline-offset-4 hover:text-[#B8211F]"
        >
          {children}
        </a>
      )
    case 'paragraph':
    default:
      return (
        <p key={index} className="my-4 text-base leading-[1.75] font-light text-black/80 sm:text-lg">
          {children}
        </p>
      )
  }
}

export function LexicalRenderer({ content }: { content: LexicalRichText }) {
  const nodes = content?.root?.children ?? []
  return <div className="max-w-none">{nodes.map((node, i) => renderNode(node, i))}</div>
}
