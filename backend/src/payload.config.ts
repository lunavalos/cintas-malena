import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Categories } from './collections/Categories'
import { Posts } from './collections/Posts'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const frontendURL = process.env.FRONTEND_URL || 'http://localhost:3000'
const serverURL = process.env.SERVER_URL || 'http://localhost:3001'

export default buildConfig({
  serverURL,
  cors: [frontendURL, serverURL],
  csrf: [frontendURL, serverURL],
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '— Cintas Malena CMS',
    },
    livePreview: {
      collections: ['posts'],
      url: ({ data }) => {
        const slug = typeof data?.slug === 'string' && data.slug ? data.slug : 'preview'
        return `${frontendURL}/blog/${slug}?preview=true`
      },
      breakpoints: [
        { label: 'Móvil', name: 'mobile', width: 375, height: 667 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Escritorio', name: 'desktop', width: 1440, height: 900 },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Posts, Media, Categories, Users],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'cintas-malena-dev-secret-2026',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI || 'file:./cintas-malena.db',
    },
  }),
  sharp,
})
