'use client';
import { useState, useEffect } from 'react';

const inputStyle = {
    width: '100%', padding: '0.625rem 0.75rem', borderRadius: '0.375rem',
    border: '1px solid rgba(148,163,184,0.2)', background: 'rgba(15,23,42,0.5)',
    color: '#f8fafc', fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box',
};

const btnPrimary = {
    padding: '0.625rem 1.25rem', borderRadius: '0.5rem', border: 'none',
    background: 'linear-gradient(135deg, #38bdf8, #818cf8)', color: '#fff',
    fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer',
};

export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [form, setForm] = useState({});
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const fetchUsers = async () => {
        try {
            const res = await fetch('/api/users');
            const data = await res.json();
            setUsers(data.users || []);
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchUsers(); }, []);

    const openCreate = () => {
        setEditingUser(null);
        setForm({ name: '', email: '', password: '', role: 'EDITOR' });
        setError('');
        setShowModal(true);
    };

    const openEdit = (user) => {
        setEditingUser(user);
        setForm({ name: user.name, email: user.email, password: '', role: user.role });
        setError('');
        setShowModal(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            const body = { ...form };
            if (editingUser && !body.password) delete body.password;

            const url = editingUser ? `/api/users/${editingUser.id}` : '/api/users';
            const method = editingUser ? 'PUT' : 'POST';
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
            const data = await res.json();

            if (!res.ok) { setError(data.error); return; }
            setShowModal(false);
            fetchUsers();
        } catch (e) { setError('Error de conexión'); }
        finally { setSaving(false); }
    };

    const handleDelete = async (id) => {
        if (!confirm('¿Eliminar este usuario?')) return;
        const res = await fetch(`/api/users/${id}`, { method: 'DELETE' });
        const data = await res.json();
        if (!res.ok) { alert(data.error); return; }
        fetchUsers();
    };

    const ROLE_BADGE = {
        ADMIN: { bg: 'rgba(248,113,113,0.15)', color: '#f87171' },
        EDITOR: { bg: 'rgba(56,189,248,0.15)', color: '#38bdf8' },
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f8fafc' }}>Usuarios</h1>
                    <p style={{ color: '#64748b', fontSize: '0.875rem' }}>{users.length} usuarios</p>
                </div>
                <button onClick={openCreate} style={btnPrimary}>+ Nuevo Usuario</button>
            </div>

            <div style={{ background: 'rgba(30,41,59,0.6)', borderRadius: '0.75rem', border: '1px solid rgba(148,163,184,0.1)', overflow: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid rgba(148,163,184,0.1)' }}>
                            {['Nombre', 'Email', 'Rol', 'Creado', 'Acciones'].map((h) => (
                                <th key={h} style={{ padding: '0.75rem 1rem', color: '#94a3b8', fontWeight: 500, textAlign: 'left' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={5} style={{ padding: '2rem', color: '#64748b', textAlign: 'center' }}>Cargando...</td></tr>
                        ) : users.map((u) => {
                            const rb = ROLE_BADGE[u.role] || ROLE_BADGE.EDITOR;
                            return (
                                <tr key={u.id} style={{ borderBottom: '1px solid rgba(148,163,184,0.05)' }}>
                                    <td style={{ padding: '0.75rem 1rem', color: '#f8fafc', fontWeight: 500 }}>{u.name}</td>
                                    <td style={{ padding: '0.75rem 1rem', color: '#94a3b8' }}>{u.email}</td>
                                    <td style={{ padding: '0.75rem 1rem' }}>
                                        <span style={{ padding: '0.2rem 0.625rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 500, background: rb.bg, color: rb.color }}>{u.role}</span>
                                    </td>
                                    <td style={{ padding: '0.75rem 1rem', color: '#64748b', fontSize: '0.8125rem' }}>{new Date(u.createdAt).toLocaleDateString('es-PE')}</td>
                                    <td style={{ padding: '0.75rem 1rem' }}>
                                        <div style={{ display: 'flex', gap: '0.375rem' }}>
                                            <button onClick={() => openEdit(u)} style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)', color: '#38bdf8', padding: '0.3rem 0.625rem', borderRadius: '0.375rem', fontSize: '0.75rem', cursor: 'pointer' }}>Editar</button>
                                            <button onClick={() => handleDelete(u.id)} style={{ background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)', color: '#f87171', padding: '0.3rem 0.625rem', borderRadius: '0.375rem', fontSize: '0.75rem', cursor: 'pointer' }}>✕</button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1rem' }}>
                    <div style={{ background: '#1e293b', borderRadius: '1rem', border: '1px solid rgba(148,163,184,0.1)', width: '100%', maxWidth: '450px', padding: '2rem' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc', marginBottom: '1.5rem' }}>
                            {editingUser ? 'Editar Usuario' : 'Nuevo Usuario'}
                        </h2>
                        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {error && (
                                <div style={{ padding: '0.625rem 0.75rem', borderRadius: '0.375rem', background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)', color: '#f87171', fontSize: '0.8125rem' }}>{error}</div>
                            )}
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Nombre *</label>
                                <input value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} required style={inputStyle} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Email *</label>
                                <input type="email" value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} required style={inputStyle} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>
                                    Contraseña {editingUser ? '(dejar vacío para no cambiar)' : '*'}
                                </label>
                                <input type="password" value={form.password || ''} onChange={(e) => setForm({ ...form, password: e.target.value })} {...(!editingUser ? { required: true } : {})} style={inputStyle} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Rol</label>
                                <select value={form.role || 'EDITOR'} onChange={(e) => setForm({ ...form, role: e.target.value })} style={inputStyle}>
                                    <option value="EDITOR">Editor</option>
                                    <option value="ADMIN">Administrador</option>
                                </select>
                            </div>
                            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                                <button type="button" onClick={() => setShowModal(false)} style={{ padding: '0.625rem 1.25rem', borderRadius: '0.5rem', border: '1px solid rgba(148,163,184,0.2)', background: 'transparent', color: '#94a3b8', cursor: 'pointer' }}>Cancelar</button>
                                <button type="submit" disabled={saving} style={{ ...btnPrimary, opacity: saving ? 0.6 : 1 }}>{saving ? 'Guardando...' : 'Guardar'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
