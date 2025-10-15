import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function UserForm() {
    const { id } = useParams()
    const navigate = useNavigate()
    const isEdit = Boolean(id)

    const [user, setUser] = useState(null)
    const [draft, setDraft] = useState(null)
    const [editMode, setEditMode] = useState(!isEdit) 
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (isEdit) {
            fetchUser()
        } else {
            setDraft({
                name: '',
                email: '',
                role: '',
                avatar: '',
                password: ''
            })
        }
    }, [isEdit, id])

    const fetchUser = () => {
        setLoading(true)
        setError(null)
        axios.get(`https://api.escuelajs.co/api/v1/users/${id}`)
            .then((res) => {
                setUser(res.data)
                setDraft(res.data)
            })
            .catch((err) => {
                console.log('error al llamar getUser: ', err)
                setError('No se pudo cargar el usuario.')
            })
            .finally(() => setLoading(false))
    }

    const handleEdit = () => {
        setDraft(user)
        setEditMode(true)
    }

    const handleCancel = () => {
        setDraft(user)
        setEditMode(false)
        setError(null)
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setDraft(prev => ({ ...prev, [name]: value }))
    }

    const handleSave = () => {
        if (!draft?.name || !draft?.email) {
            setError('Nombre y email son obligatorios.')
            return
        }
        if (!isEdit && !draft?.password) {
            setError('Para crear un usuario, la contraseña es obligatoria.')
            return
        }

        setSaving(true)
        setError(null)

        const payload = {
            name: draft.name,
            email: draft.email,
            role: draft.role || 'customer',
            avatar: draft.avatar || `https://i.pravatar.cc/150?u=${id || draft.email}`,
        }
        if (draft.password && draft.password.trim().length > 0) {
            payload.password = draft.password
        }

        const req = isEdit
            ? axios.put(`https://api.escuelajs.co/api/v1/users/${id}`, payload)
            : axios.post(`https://api.escuelajs.co/api/v1/users/`, payload)

        req.then((res) => {
            if (isEdit) {
                setUser(res.data)
                setDraft(res.data)
                setEditMode(false)
            } else {
                navigate('/')
            }
        })
            .catch((err) => {
                console.log('error al guardar usuario: ', err)
                setError('No se pudo guardar. Revisa los datos e inténtalo de nuevo.')
            })
            .finally(() => setSaving(false))
    }

    const handleDelete = () => {
        const ok = window.confirm('¿Eliminar este usuario? Esta acción no se puede deshacer.')
        if (!ok) return

        setSaving(true)
        setError(null)
        axios.delete(`https://api.escuelajs.co/api/v1/users/${id}`)
            .then(() => navigate('/'))
            .catch((err) => {
                console.log('error al eliminar usuario: ', err)
                setError('No se pudo eliminar el usuario.')
            })
            .finally(() => setSaving(false))
    }

    const fmt = (iso) => {
        if (!iso) return '—'
        try { return new Date(iso).toLocaleString() } catch { return iso }
    }

    if (loading) return <div style={{ padding: 16 }}>Cargando usuario...</div>
    if (error && isEdit && !user) return <div style={{ padding: 16, color: 'crimson' }}>{error}</div>

    return (
        <div style={{ maxWidth: 820, margin: '24px auto', padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h2 style={{ margin: 0 }}>
                    {isEdit ? (editMode ? `Editar Usuario #${user?.id}` : `Usuario #${user?.id}`) : 'Crear Usuario'}
                </h2>
                {isEdit ? (
                    !editMode ? (
                        <div style={{ display: 'flex', gap: 8 }}>
                            <button onClick={handleEdit} disabled={saving}>✏️ Editar</button>
                            <button onClick={handleDelete} disabled={saving}
                                style={{ color: 'white', background: '#e11d48', border: 0, padding: '8px 12px', borderRadius: 6 }}>
                                🗑️ Eliminar
                            </button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', gap: 8 }}>
                            <button onClick={handleSave} disabled={saving}
                                style={{ color: 'white', background: '#16a34a', border: 0, padding: '8px 12px', borderRadius: 6 }}>
                                💾 Guardar
                            </button>
                            <button onClick={handleCancel} disabled={saving}>↩️ Cancelar</button>
                        </div>
                    )
                ) : (
                    <div>
                        <button onClick={handleSave} disabled={saving}
                            style={{ color: 'white', background: '#16a34a', border: 0, padding: '8px 12px', borderRadius: 6 }}>
                            💾 Guardar
                        </button>
                    </div>
                )}
            </div>

            {error && <div style={{ marginBottom: 12, color: 'crimson' }}>{error}</div>}

            {isEdit && !editMode ? (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '200px 1fr',
                    gap: 16,
                    border: '1px solid #2c2c2cff',
                    borderRadius: 12,
                    padding: 16,
                    background: '#2c2c2cff'
                }}>
                    <div>
                        <img
                            src={user?.avatar || `https://i.pravatar.cc/200?u=${user?.id}`}
                            alt={user?.name}
                            style={{ width: 200, height: 200, objectFit: 'cover', borderRadius: 12 }}
                        />
                    </div>
                    <div style={{ display: 'grid', gap: 12 }}>
                        <Field label="ID" value={user?.id} />
                        <Field label="Nombre" value={user?.name} />
                        <Field label="Email" value={user?.email} />
                        <Field label="Rol" value={user?.role || 'customer'} />
                        <Field label="Avatar URL" value={user?.avatar} />
                        <Field label="Creado" value={fmt(user?.creationAt)} />
                        <Field label="Actualizado" value={fmt(user?.updatedAt)} />
                    </div>
                </div>
            ) : (
                <form
                    onSubmit={(e) => { e.preventDefault(); handleSave(); }}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '200px 1fr',
                        gap: 16,
                        border: '1px solid #2c2c2cff',
                        borderRadius: 12,
                        padding: 16,
                        background: '#2c2c2cff'
                    }}
                >
                    <div>
                        <img
                            src={draft?.avatar || `https://static.vecteezy.com/system/resources/previews/005/005/788/non_2x/user-icon-in-trendy-flat-style-isolated-on-grey-background-user-symbol-for-your-web-site-design-logo-app-ui-illustration-eps10-free-vector.jpg`}
                            alt={draft?.name}
                            style={{ width: 200, height: 200, objectFit: 'cover', borderRadius: 12, marginBottom: 8 }}
                        />
                    </div>

                    <div style={{ display: 'grid', gap: 12 }}>
                        {isEdit && <ReadOnly label="ID" value={user?.id} />}
                        <Input label="Nombre" name="name" value={draft?.name || ''} onChange={handleChange} />
                        <Input label="Email" type="email" name="email" value={draft?.email || ''} onChange={handleChange} />
                        <Input label="Rol" name="role" value={draft?.role || ''} onChange={handleChange} placeholder="customer | admin" />
                        <Input label="Avatar URL" name="avatar" value={draft?.avatar || ''} onChange={handleChange} placeholder="https://..." />
                        <Input
                            label={`Password ${isEdit ? '(opcional)' : '(obligatorio)'}`}
                            type="password"
                            name="password"
                            value={draft?.password || ''}
                            onChange={handleChange}
                            placeholder={isEdit ? 'Dejar vacío para no cambiar' : 'Mín. 6 caracteres'}
                        />
                        {isEdit && (
                            <>
                                <ReadOnly label="Creado" value={fmt(user?.creationAt)} />
                                <ReadOnly label="Actualizado" value={fmt(user?.updatedAt)} />
                            </>
                        )}
                    </div>
                </form>
            )}
        </div>
    )
}

function Field({ label, value }) {
    return (
        <div>
            <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>{label}</div>
            <div style={{ fontWeight: 600, wordBreak: 'break-all' }}>{value ?? '—'}</div>
        </div>
    )
}

function ReadOnly({ label, value }) {
    return (
        <div>
            <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>{label}</div>
            <div style={{ background: '#f9fafb', border: "1px solid #e5e7eb", borderRadius: 8, padding: '8px 10px' }}>
                {value ?? '—'}
            </div>
        </div>
    )
}

function Input({ label, name, value, onChange, type = 'text', placeholder }) {
    return (
        <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 12, color: '#6b7280' }}>{label}</span>
            <input
                type={type}
                name={name}
                value={value}
                placeholder={placeholder}
                onChange={onChange}
                style={{
                    padding: '10px 12px',
                    borderRadius: 8,
                    border: '1px solid #e5e7eb',
                    outline: 'none'
                }}
            />
        </label>
    )
}
