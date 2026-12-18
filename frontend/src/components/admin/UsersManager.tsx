'use client'

import { useId, useState } from 'react'
import {
  Check,
  Eye,
  EyeOff,
  Pencil,
  Shield,
  Trash2,
  UserPlus,
  Users as UsersIcon,
  X,
} from 'lucide-react'
import { type AdminUser, cmsFetch } from './types'
import { ConfirmDialog } from './ConfirmDialog'

interface UsersManagerProps {
  users: AdminUser[]
  currentUser: AdminUser
  onRefresh: () => Promise<void>
  onNotify: (message: string, tone?: 'success' | 'error') => void
}

export function UsersManager({
  users,
  currentUser,
  onRefresh,
  onNotify,
}: UsersManagerProps) {
  const nameId = useId()
  const emailId = useId()
  const passwordId = useId()
  const roleId = useId()

  const isAdmin = currentUser.role !== 'editor'

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'admin' | 'editor'>('editor')
  const [showPassword, setShowPassword] = useState(false)
  const [creating, setCreating] = useState(false)

  const [editingId, setEditingId] = useState<string | number | null>(null)
  const [editName, setEditName] = useState('')
  const [editRole, setEditRole] = useState<'admin' | 'editor'>('editor')
  const [editPassword, setEditPassword] = useState('')
  const [savingEdit, setSavingEdit] = useState(false)

  const [deleteTarget, setDeleteTarget] = useState<AdminUser | null>(null)
  const [deleting, setDeleting] = useState(false)

  const handleCreate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setCreating(true)

    const res = await cmsFetch('users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        password,
        role,
      }),
    })

    setCreating(false)

    if (!res.ok) {
      onNotify(res.errorMessage || 'No se pudo crear el usuario.', 'error')
      return
    }

    setName('')
    setEmail('')
    setPassword('')
    setRole('editor')
    await onRefresh()
    onNotify('Usuario creado correctamente.')
  }

  const handleSaveEdit = async (userId: string | number) => {
    if (!editName.trim()) return
    setSavingEdit(true)
    const payload: Record<string, unknown> = {
      name: editName.trim(),
      role: editRole,
    }
    if (editPassword.trim().length >= 8) {
      payload.password = editPassword.trim()
    } else if (editPassword.trim().length > 0) {
      setSavingEdit(false)
      onNotify('La nueva contraseña debe tener al menos 8 caracteres.', 'error')
      return
    }

    const res = await cmsFetch(`users/${userId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    setSavingEdit(false)
    if (!res.ok) {
      onNotify(res.errorMessage || 'No se pudo actualizar el usuario.', 'error')
      return
    }

    setEditingId(null)
    setEditPassword('')
    await onRefresh()
    onNotify('Usuario actualizado correctamente.')
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    const res = await cmsFetch(`users/${deleteTarget.id}`, { method: 'DELETE' })
    setDeleting(false)

    if (!res.ok) {
      onNotify(res.errorMessage || 'No se pudo eliminar el usuario.', 'error')
      setDeleteTarget(null)
      return
    }

    setDeleteTarget(null)
    await onRefresh()
    onNotify('Usuario eliminado.')
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#EA1F22]">
          ACCESOS Y PERMISOS
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-black sm:text-3xl">
          Usuarios del Panel
        </h1>
        <p className="mt-1 text-sm text-black/60">
          Administra las cuentas de administradores y editores del blog de Cintas Malena.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          {users.map((user) => {
            const isSelf = String(user.id) === String(currentUser.id)
            const isEditing = String(editingId) === String(user.id)

            return (
              <div
                key={String(user.id)}
                className="rounded-2xl border border-black/10 bg-white p-4 shadow-xs"
              >
                {isEditing ? (
                  <div className="space-y-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        placeholder="Nombre completo"
                        className="min-h-[42px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm"
                      />
                      <select
                        value={editRole}
                        onChange={(e) =>
                          setEditRole(e.target.value === 'admin' ? 'admin' : 'editor')
                        }
                        className="min-h-[42px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm"
                      >
                        <option value="admin">Administrador</option>
                        <option value="editor">Editor de Blog</option>
                      </select>
                    </div>
                    <input
                      type="password"
                      value={editPassword}
                      onChange={(e) => setEditPassword(e.target.value)}
                      autoComplete="new-password"
                      placeholder="Nueva contraseña (opcional, mín. 8 caracteres)"
                      className="min-h-[42px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm"
                    />
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null)
                          setEditPassword('')
                        }}
                        className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-xl border border-black/15 px-3 text-xs font-semibold text-black/65 hover:bg-[#F6F5F3]"
                      >
                        <X aria-hidden="true" className="h-3.5 w-3.5" />
                        Cancelar
                      </button>
                      <button
                        type="button"
                        disabled={savingEdit}
                        onClick={() => void handleSaveEdit(user.id)}
                        className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-xl bg-[#0A0A0A] px-3.5 text-xs font-bold text-white hover:bg-[#EA1F22] disabled:opacity-60"
                      >
                        <Check aria-hidden="true" className="h-3.5 w-3.5" />
                        {savingEdit ? 'Guardando...' : 'Guardar'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3.5">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0A0A0A] text-sm font-bold text-white">
                        {(user.name || user.email || 'A').slice(0, 2).toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="truncate text-sm font-bold text-black">
                            {user.name || 'Usuario'}
                          </p>
                          {isSelf && (
                            <span className="rounded-full bg-[#EA1F22]/12 px-2 py-0.5 text-[10px] font-bold text-[#EA1F22]">
                              Tu sesión
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 rounded-full bg-black/8 px-2 py-0.5 text-[10px] font-semibold text-black">
                            <Shield aria-hidden="true" className="h-2.5 w-2.5" />
                            {user.role === 'admin' ? 'Administrador' : 'Editor de Blog'}
                          </span>
                        </div>
                        <p className="truncate text-xs text-black/60">{user.email}</p>
                      </div>
                    </div>

                    {isAdmin && (
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(user.id)
                            setEditName(user.name || '')
                            setEditRole(user.role === 'admin' ? 'admin' : 'editor')
                            setEditPassword('')
                          }}
                          className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-xl border border-black/15 px-3 text-xs font-semibold text-black hover:bg-[#F6F5F3]"
                        >
                          <Pencil aria-hidden="true" className="h-3.5 w-3.5" />
                          Editar
                        </button>
                        {!isSelf && (
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(user)}
                            aria-label={`Eliminar ${user.name || user.email}`}
                            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-red-600 hover:bg-red-50"
                          >
                            <Trash2 aria-hidden="true" className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}

          {users.length === 0 && (
            <div className="rounded-2xl border border-black/10 bg-white py-11 text-center text-sm text-black/60">
              <UsersIcon aria-hidden="true" className="mx-auto h-8 w-8 opacity-35" />
              <p className="mt-2">No se encontraron usuarios.</p>
            </div>
          )}
        </div>

        {isAdmin && (
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-black/12 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EA1F22]/12 text-[#EA1F22]">
                  <UserPlus aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-black">Nuevo usuario</h2>
                  <p className="text-xs text-black/60">Crea una cuenta de acceso al panel.</p>
                </div>
              </div>

              <form onSubmit={handleCreate} className="mt-4 space-y-3.5" method="POST">
                <div>
                  <label htmlFor={nameId} className="block text-xs font-semibold text-black">
                    Nombre completo <span aria-hidden="true" className="text-[#EA1F22]">*</span>
                  </label>
                  <input
                    id={nameId}
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="ej. María González"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor={emailId} className="block text-xs font-semibold text-black">
                    Correo electrónico <span aria-hidden="true" className="text-[#EA1F22]">*</span>
                  </label>
                  <input
                    id={emailId}
                    type="email"
                    required
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="equipo@cintasmalena.com.mx"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor={roleId} className="block text-xs font-semibold text-black">
                    Rol <span aria-hidden="true" className="text-[#EA1F22]">*</span>
                  </label>
                  <select
                    id={roleId}
                    value={role}
                    onChange={(e) =>
                      setRole(e.target.value === 'admin' ? 'admin' : 'editor')
                    }
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm"
                  >
                    <option value="admin">Administrador (Acceso total)</option>
                    <option value="editor">Editor de Blog (Contenido y multimedia)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor={passwordId} className="block text-xs font-semibold text-black">
                    Contraseña <span aria-hidden="true" className="text-[#EA1F22]">*</span>
                  </label>
                  <div className="relative mt-1">
                    <input
                      id={passwordId}
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mínimo 8 caracteres"
                      className="min-h-[44px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] pl-3 pr-10 text-sm"
                    />
                    <button
                      type="button"
                      aria-pressed={showPassword}
                      aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-black/55 hover:bg-black/8"
                    >
                      {showPassword ? (
                        <EyeOff aria-hidden="true" className="h-4 w-4" />
                      ) : (
                        <Eye aria-hidden="true" className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={creating}
                  className="min-h-[44px] w-full cursor-pointer rounded-xl bg-[#EA1F22] text-sm font-bold text-white transition-colors hover:bg-[#B8211F] disabled:opacity-60"
                >
                  {creating ? 'Creando usuario...' : 'Crear usuario'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="¿Eliminar este usuario?"
        description={`"${deleteTarget?.name || deleteTarget?.email || ''}" perderá acceso al panel de administración.`}
        confirmLabel="Sí, eliminar"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
