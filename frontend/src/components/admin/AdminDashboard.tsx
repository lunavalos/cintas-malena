'use client'

import { useCallback, useEffect, useId, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  AlertCircle,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderKanban,
  Image as ImageIcon,
  Layers,
  LogOut,
  Menu,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  Users as UsersIcon,
  X,
} from 'lucide-react'
import {
  type AdminCategory,
  type AdminMedia,
  type AdminPost,
  type AdminUser,
  cmsFetch,
  extractId,
  formatShortDate,
  isPostDraft,
  resolveMediaUrl,
} from './types'
import { AdminLogin } from './AdminLogin'
import { PostEditor } from './PostEditor'
import { CategoriesManager } from './CategoriesManager'
import { MediaManager } from './MediaManager'
import { UsersManager } from './UsersManager'
import { ConfirmDialog } from './ConfirmDialog'

type Section = 'posts' | 'categories' | 'media' | 'users'
type StatusFilter = 'all' | 'published' | 'draft'

export function AdminDashboard() {
  const postSearchId = useId()

  const [authLoading, setAuthLoading] = useState(true)
  const [user, setUser] = useState<AdminUser | null>(null)
  const [backendOffline, setBackendOffline] = useState(false)

  const [section, setSection] = useState<Section>('posts')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [posts, setPosts] = useState<AdminPost[]>([])
  const [categories, setCategories] = useState<AdminCategory[]>([])
  const [mediaList, setMediaList] = useState<AdminMedia[]>([])
  const [users, setUsers] = useState<AdminUser[]>([])
  const [dataLoading, setDataLoading] = useState(false)

  // Posts view state
  const [postQuery, setPostQuery] = useState('')
  const [postCategoryFilter, setPostCategoryFilter] = useState<string>('all')
  const [postStatusFilter, setPostStatusFilter] = useState<StatusFilter>('all')
  const [postMode, setPostMode] = useState<'list' | 'create' | 'edit'>('list')
  const [editingPost, setEditingPost] = useState<AdminPost | null>(null)

  // Delete dialog
  const [deleteTarget, setDeleteTarget] = useState<{
    endpoint: string
    title: string
    description: string
    afterDelete: () => Promise<void>
  } | null>(null)
  const [deleting, setDeleting] = useState(false)

  const [toast, setToast] = useState<{
    message: string
    tone: 'success' | 'error'
  } | null>(null)

  const showToast = useCallback(
    (message: string, tone: 'success' | 'error' = 'success') => {
      setToast({ message, tone })
    },
    [],
  )

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 4000)
    return () => window.clearTimeout(timer)
  }, [toast])

  const loadPosts = useCallback(async () => {
    const res = await cmsFetch<{ docs?: AdminPost[] }>(
      'posts?depth=1&limit=100&draft=true&sort=-updatedAt',
    )
    if (res.ok && Array.isArray(res.data?.docs)) setPosts(res.data.docs)
  }, [])

  const loadCategories = useCallback(async () => {
    const res = await cmsFetch<{ docs?: AdminCategory[] }>(
      'categories?limit=100&sort=name',
    )
    if (res.ok && Array.isArray(res.data?.docs)) setCategories(res.data.docs)
  }, [])

  const loadMedia = useCallback(async () => {
    const res = await cmsFetch<{ docs?: AdminMedia[] }>(
      'media?limit=250&sort=-createdAt',
    )
    if (res.ok && Array.isArray(res.data?.docs)) setMediaList(res.data.docs)
  }, [])

  const loadUsers = useCallback(async () => {
    const res = await cmsFetch<{ docs?: AdminUser[] }>('users?limit=100&sort=createdAt')
    if (res.ok && Array.isArray(res.data?.docs)) setUsers(res.data.docs)
  }, [])

  const loadAll = useCallback(async () => {
    setDataLoading(true)
    await Promise.all([loadPosts(), loadCategories(), loadMedia(), loadUsers()])
    setDataLoading(false)
  }, [loadPosts, loadCategories, loadMedia, loadUsers])

  useEffect(() => {
    let mounted = true
    async function checkSession() {
      const res = await cmsFetch<{ user?: AdminUser | null }>('users/me')
      if (!mounted) return
      if (res.status === 503) {
        setBackendOffline(true)
      } else if (res.ok && res.data?.user) {
        setUser(res.data.user)
      }
      setAuthLoading(false)
    }
    void checkSession()
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    if (user) {
      void loadAll()
    }
  }, [user, loadAll])

  const handleLogout = async () => {
    await cmsFetch('users/logout', { method: 'POST' })
    setUser(null)
    setPostMode('list')
    setEditingPost(null)
  }

  const switchSection = (next: Section) => {
    setSection(next)
    setPostMode('list')
    setEditingPost(null)
    setSidebarOpen(false)
  }

  const postStats = useMemo(() => {
    let published = 0
    let drafts = 0
    let featured = 0
    for (const p of posts) {
      if (isPostDraft(p)) drafts += 1
      else published += 1
      if (p.featured) featured += 1
    }
    return { total: posts.length, published, drafts, featured }
  }, [posts])

  const filteredPosts = useMemo(() => {
    const q = postQuery.trim().toLowerCase()
    return posts.filter((post) => {
      const draft = isPostDraft(post)
      if (postStatusFilter === 'published' && draft) return false
      if (postStatusFilter === 'draft' && !draft) return false

      if (postCategoryFilter !== 'all') {
        if (String(extractId(post.category)) !== postCategoryFilter) return false
      }

      if (!q) return true
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt?.toLowerCase().includes(q) ||
        post.slug?.toLowerCase().includes(q) ||
        post.authorName?.toLowerCase().includes(q)
      )
    })
  }, [posts, postQuery, postCategoryFilter, postStatusFilter])

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    const res = await cmsFetch(deleteTarget.endpoint, { method: 'DELETE' })
    setDeleting(false)
    if (!res.ok) {
      showToast(res.errorMessage || 'No se pudo eliminar.', 'error')
      setDeleteTarget(null)
      return
    }
    const after = deleteTarget.afterDelete
    setDeleteTarget(null)
    await after()
    showToast('Elemento eliminado correctamente.')
  }

  if (authLoading) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-[#0A0A0A] px-6 text-white">
        <img
          src="/brand/cintasmalena-isotype-white.svg"
          alt="Cintas Malena"
          className="h-9 w-auto animate-pulse object-contain"
        />
        <p className="mt-4 text-xs font-bold tracking-[0.22em] uppercase text-[#C4BDBA]">
          Cargando panel Cintas Malena...
        </p>
      </div>
    )
  }

  if (backendOffline) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#0A0A0A] px-4">
        <div className="max-w-[430px] rounded-2xl border border-white/10 bg-white p-8 text-center shadow-2xl">
          <AlertCircle aria-hidden="true" className="mx-auto h-10 w-10 text-[#EA1F22]" />
          <h1 className="mt-3 text-xl font-bold text-black">Backend desconectado</h1>
          <p className="mt-2 text-sm leading-relaxed text-black/65">
            No se pudo conectar con Payload CMS. Verifica que el servidor del backend esté activo y recarga esta página.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#EA1F22] px-5 text-sm font-bold text-white transition-colors hover:bg-[#B8211F]"
          >
            <RefreshCw aria-hidden="true" className="h-4 w-4" />
            Reintentar conexión
          </button>
        </div>
      </div>
    )
  }

  if (!user) {
    return <AdminLogin onSuccess={(u) => setUser(u)} />
  }

  const navItems: Array<{
    id: Section
    label: string
    count: number
    Icon: typeof BookOpen
  }> = [
    { id: 'posts', label: 'Artículos del Blog', count: posts.length, Icon: BookOpen },
    { id: 'categories', label: 'Categorías', count: categories.length, Icon: FolderKanban },
    { id: 'media', label: 'Multimedia', count: mediaList.length, Icon: ImageIcon },
    { id: 'users', label: 'Usuarios', count: users.length, Icon: UsersIcon },
  ]

  return (
    <div className="flex min-h-dvh bg-[#F6F5F3] text-black">
      {sidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/65 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Left Obsidian Brand Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[276px] shrink-0 flex-col border-r border-white/10 bg-[#0A0A0A] text-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-dvh lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <button
            type="button"
            onClick={() => switchSection('posts')}
            className="flex cursor-pointer items-center gap-2.5 text-left"
          >
            <img
              src="/brand/cintasmalena-horizontal-logo-white.svg"
              alt="Cintas Malena"
              className="h-5 w-auto object-contain"
            />
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Cerrar menú lateral"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <nav
          aria-label="Menú del panel"
          className="flex-1 space-y-1.5 overflow-y-auto p-4"
        >
          <p className="px-3 pb-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">
            CONTENIDO CMS
          </p>
          {navItems.map(({ id, label, count, Icon }) => {
            const isActive = section === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => switchSection(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[46px] w-full cursor-pointer items-center justify-between rounded-xl px-3.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-white/12 text-white ring-1 ring-[#EA1F22]/75'
                    : 'text-white/70 hover:bg-white/6 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    aria-hidden="true"
                    className={`h-4 w-4 ${isActive ? 'text-[#EA1F22]' : 'text-white/50'}`}
                  />
                  <span>{label}</span>
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isActive ? 'bg-[#EA1F22] text-white' : 'bg-white/10 text-white/70'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}

          <div className="space-y-1.5 pt-5">
            <p className="px-3 pb-1 text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">
              ACCESOS DIRECTOS
            </p>
            <Link
              href="/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[42px] items-center justify-between rounded-xl border border-white/12 bg-white/5 px-3.5 text-sm font-semibold text-white/85 transition-colors hover:border-[#EA1F22]/70 hover:text-white"
            >
              <span>Ver blog público</span>
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 text-[#EA1F22]" />
            </Link>
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[42px] items-center justify-between rounded-xl border border-white/12 bg-white/5 px-3.5 text-sm font-semibold text-white/85 transition-colors hover:border-[#EA1F22]/70 hover:text-white"
            >
              <span>Ver sitio web</span>
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 text-white/55" />
            </Link>
          </div>
        </nav>

        <div className="space-y-3 border-t border-white/10 p-4">
          <div className="flex items-center gap-2.5 px-1">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EA1F22] text-xs font-bold text-white">
              {(user.name || user.email).slice(0, 2).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                {user.name || 'Administrador'}
              </p>
              <p className="truncate text-xs text-white/55">{user.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void handleLogout()}
            className="flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-400/30 bg-red-500/12 px-3.5 text-sm font-semibold text-red-200 transition-colors hover:bg-red-500/25 hover:text-white"
          >
            <LogOut aria-hidden="true" className="h-4 w-4" />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Header */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-black/10 bg-white px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Abrir menú lateral"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-black/15 text-black"
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
          <img
            src="/brand/cintasmalena-horizontal-logo-512.png"
            alt="Cintas Malena"
            className="h-4 w-auto object-contain"
          />
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver sitio web"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/15 text-black"
          >
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </Link>
        </header>

        <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-6 sm:px-8 sm:py-8">
          {/* SECTION 1: BLOG POSTS LIST */}
          {section === 'posts' && postMode === 'list' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#EA1F22]">
                    BLOG TÉCNICO · CINTAS MALENA
                  </p>
                  <h1 className="mt-1 text-2xl font-bold tracking-tight text-black sm:text-3xl">
                    Artículos del Blog
                  </h1>
                  <p className="mt-1 text-sm text-black/60">
                    Crea, edita y publica artículos con bloques visuales sin entrar a Payload.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void loadAll()}
                    disabled={dataLoading}
                    aria-label="Actualizar datos"
                    className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-xl border border-black/15 bg-white px-3.5 text-black/70 transition-colors hover:border-black hover:text-black disabled:opacity-50"
                  >
                    <RefreshCw
                      aria-hidden="true"
                      className={`h-4 w-4 ${dataLoading ? 'animate-spin' : ''}`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPost(null)
                      setPostMode('create')
                    }}
                    className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl bg-[#EA1F22] px-5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#B8211F]"
                  >
                    <Plus aria-hidden="true" className="h-4 w-4" />
                    Nuevo artículo
                  </button>
                </div>
              </div>

              {/* KPI Summary Strip */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Total artículos', value: postStats.total, accent: 'bg-black' },
                  { label: 'Publicados', value: postStats.published, accent: 'bg-emerald-600' },
                  { label: 'Borradores', value: postStats.drafts, accent: 'bg-amber-500' },
                  { label: 'Destacados', value: postStats.featured, accent: 'bg-[#EA1F22]' },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-black/10 bg-white p-4 shadow-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`inline-block h-2 w-2 rounded-full ${kpi.accent}`} />
                      <span className="text-[11px] font-bold tracking-wider uppercase text-black/55">
                        {kpi.label}
                      </span>
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-black">{kpi.value}</p>
                  </div>
                ))}
              </div>

              {/* Search & Filters */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <search className="w-full sm:max-w-[340px]">
                  <label htmlFor={postSearchId} className="sr-only">
                    Buscar artículos
                  </label>
                  <div className="relative">
                    <Search
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-black/45"
                    />
                    <input
                      id={postSearchId}
                      type="search"
                      value={postQuery}
                      onChange={(e) => setPostQuery(e.target.value)}
                      placeholder="Buscar por título, resumen o autor..."
                      className="min-h-[44px] w-full rounded-xl border border-black/15 bg-white pl-10 pr-3.5 text-sm text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
                    />
                  </div>
                </search>

                <select
                  aria-label="Filtrar por categoría"
                  value={postCategoryFilter}
                  onChange={(e) => setPostCategoryFilter(e.target.value)}
                  className="min-h-[44px] rounded-xl border border-black/15 bg-white px-3.5 text-sm font-medium text-black"
                >
                  <option value="all">Todas las categorías</option>
                  {categories.map((cat) => (
                    <option key={String(cat.id)} value={String(cat.id)}>
                      {cat.name}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filtrar por estado"
                  value={postStatusFilter}
                  onChange={(e) => setPostStatusFilter(e.target.value as StatusFilter)}
                  className="min-h-[44px] rounded-xl border border-black/15 bg-white px-3.5 text-sm font-medium text-black"
                >
                  <option value="all">Todos los estados ({posts.length})</option>
                  <option value="published">Publicados ({postStats.published})</option>
                  <option value="draft">Borradores ({postStats.drafts})</option>
                </select>
              </div>

              {dataLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="h-[100px] animate-pulse rounded-2xl border border-black/8 bg-white"
                    />
                  ))}
                </div>
              ) : filteredPosts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-black/20 bg-white py-14 text-center">
                  <BookOpen aria-hidden="true" className="mx-auto h-10 w-10 text-black/25" />
                  <p className="mt-3 text-sm text-black/60">
                    No se encontraron artículos con esos filtros.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredPosts.map((post) => {
                    const coverUrl = resolveMediaUrl(
                      post.coverImage,
                      mediaList,
                      post.coverImageUrl,
                    )
                    const catObj =
                      post.category && typeof post.category === 'object'
                        ? post.category
                        : categories.find(
                            (c) => String(c.id) === String(extractId(post.category)),
                          )
                    const draft = isPostDraft(post)
                    const blockCount = Array.isArray(post.layout) ? post.layout.length : 0

                    return (
                      <article
                        key={String(post.id)}
                        className="flex flex-col gap-4 rounded-2xl border border-black/10 bg-white p-4 shadow-xs transition-colors hover:border-black/30 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <div className="h-[74px] w-[108px] shrink-0 overflow-hidden rounded-xl border border-black/10 bg-[#F6F5F3]">
                            {coverUrl ? (
                              <img
                                src={coverUrl}
                                alt={post.title}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center text-black/30">
                                <ImageIcon aria-hidden="true" className="h-5 w-5" />
                              </div>
                            )}
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="truncate text-base font-bold text-black">
                                {post.title}
                              </h2>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                  draft
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-emerald-100 text-emerald-800'
                                }`}
                              >
                                {draft ? 'Borrador' : 'Publicado'}
                              </span>
                              {post.featured && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#EA1F22]/12 px-2 py-0.5 text-[10px] font-bold text-[#EA1F22]">
                                  <Star aria-hidden="true" className="h-2.5 w-2.5 fill-current" />
                                  Destacado
                                </span>
                              )}
                              {catObj && (
                                <span className="rounded-full bg-[#F6F5F3] px-2.5 py-0.5 text-[10px] font-semibold text-black/70">
                                  {catObj.name}
                                </span>
                              )}
                            </div>

                            <p className="mt-1 line-clamp-1 text-xs text-black/65">
                              {post.excerpt || 'Sin extracto'}
                            </p>

                            <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[11px] text-black/50">
                              <span className="inline-flex items-center gap-1">
                                <Calendar aria-hidden="true" className="h-3 w-3" />
                                {formatShortDate(post.publishedAt)}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Clock aria-hidden="true" className="h-3 w-3" />
                                {post.readingTime || 4} min
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Layers aria-hidden="true" className="h-3 w-3" />
                                {blockCount} {blockCount === 1 ? 'bloque' : 'bloques'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
                          {post.slug && (
                            <a
                              href={
                                draft
                                  ? `/blog/${post.slug}?preview=true`
                                  : `/blog/${post.slug}`
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-black/15 px-3 text-xs font-semibold text-black/70 transition-colors hover:border-black hover:text-black"
                            >
                              <span>{draft ? 'Preview' : 'Ver'}</span>
                              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setEditingPost(post)
                              setPostMode('edit')
                            }}
                            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#0A0A0A] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#EA1F22]"
                          >
                            <Pencil aria-hidden="true" className="h-3.5 w-3.5" />
                            Editar
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteTarget({
                                endpoint: `posts/${post.id}`,
                                title: '¿Eliminar este artículo?',
                                description: `Se eliminará "${post.title}" de forma permanente del blog.`,
                                afterDelete: loadPosts,
                              })
                            }
                            aria-label={`Eliminar ${post.title}`}
                            className="inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-xl text-red-600 hover:bg-red-50"
                          >
                            <Trash2 aria-hidden="true" className="h-4 w-4" />
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* SECTION 1B: POST EDITOR */}
          {section === 'posts' && postMode !== 'list' && (
            <PostEditor
              key={editingPost ? String(editingPost.id) : 'new-post'}
              post={editingPost}
              categories={categories}
              mediaList={mediaList}
              onMediaUploaded={(m) => setMediaList((prev) => [m, ...prev])}
              onSaved={async (savedDoc) => {
                await loadPosts()
                setEditingPost(savedDoc)
                setPostMode('edit')
              }}
              onCancel={() => {
                setPostMode('list')
                setEditingPost(null)
              }}
              onNotify={showToast}
            />
          )}

          {/* SECTION 2: CATEGORIES */}
          {section === 'categories' && (
            <CategoriesManager
              categories={categories}
              posts={posts}
              onRefresh={async () => {
                await Promise.all([loadCategories(), loadPosts()])
              }}
              onNotify={showToast}
            />
          )}

          {/* SECTION 3: MEDIA */}
          {section === 'media' && (
            <MediaManager
              mediaList={mediaList}
              onRefresh={loadMedia}
              onNotify={showToast}
            />
          )}

          {/* SECTION 4: USERS */}
          {section === 'users' && (
            <UsersManager
              users={users}
              currentUser={user}
              onRefresh={loadUsers}
              onNotify={showToast}
            />
          )}
        </main>
      </div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={deleteTarget?.title || '¿Eliminar elemento?'}
        description={deleteTarget?.description || ''}
        confirmLabel="Sí, eliminar"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-4 bottom-4 z-50 flex max-w-[380px] items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold shadow-xl ${
            toast.tone === 'error'
              ? 'border-red-200 bg-red-50 text-red-800'
              : 'border-white/15 bg-[#0A0A0A] text-white'
          }`}
        >
          {toast.tone === 'error' ? (
            <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-red-600" />
          ) : (
            <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-[#EA1F22]" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  )
}
