'use client';
import { useState, useEffect } from 'react';

const STATUS_COLORS = {
    AVAILABLE: { label: 'Disponible', bg: 'rgba(52,211,153,0.15)', color: '#34d399' },
    RESERVED: { label: 'Reservada', bg: 'rgba(251,191,36,0.15)', color: '#fbbf24' },
    RENTED: { label: 'Alquilada', bg: 'rgba(96,165,250,0.15)', color: '#60a5fa' },
};

const TYPE_LABELS = { APARTMENT: 'Departamento', HOUSE: 'Casa', ROOM: 'Habitación' };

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

export default function PropertiesPage() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingProp, setEditingProp] = useState(null);
    const [form, setForm] = useState({});
    const [imageFiles, setImageFiles] = useState([]);
    const [saving, setSaving] = useState(false);

    const fetchProperties = async () => {
        try {
            const params = new URLSearchParams();
            if (search) params.set('search', search);
            if (filterStatus) params.set('status', filterStatus);
            const res = await fetch(`/api/properties?${params}`);
            const data = await res.json();
            setProperties(data.properties || []);
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchProperties(); }, [search, filterStatus]);

    const openCreate = () => {
        setEditingProp(null);
        setForm({ title: '', address: '', zone: '', city: 'Lima', price: '', currency: 'PEN', maintenance: '', deposit: '', description: '', rules: '', services: '', type: 'APARTMENT', bedrooms: 1, bathrooms: 1, area: '', floor: '', parking: false, pets: false, furnished: false, status: 'AVAILABLE' });
        setImageFiles([]);
        setShowModal(true);
    };

    const openEdit = (prop) => {
        setEditingProp(prop);
        setForm({ ...prop });
        setImageFiles([]);
        setShowModal(true);
    };

    const handleUpload = async () => {
        if (imageFiles.length === 0) return [];
        const formData = new FormData();
        imageFiles.forEach((f) => formData.append('files', f));
        const res = await fetch('/api/upload', { method: 'POST', body: formData });
        const data = await res.json();
        return data.urls || [];
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            let images = editingProp ? editingProp.images.map((img) => img.url) : [];
            const newUrls = await handleUpload();
            images = [...images, ...newUrls];

            const body = { ...form, images };
            const url = editingProp ? `/api/properties/${editingProp.id}` : '/api/properties';
            const method = editingProp ? 'PUT' : 'POST';

            await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
            setShowModal(false);
            fetchProperties();
        } catch (e) { console.error(e); }
        finally { setSaving(false); }
    };

    const handleDelete = async (id) => {
        if (!confirm('¿Estás seguro de eliminar esta propiedad?')) return;
        await fetch(`/api/properties/${id}`, { method: 'DELETE' });
        fetchProperties();
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f8fafc' }}>Propiedades</h1>
                    <p style={{ color: '#64748b', fontSize: '0.875rem' }}>{properties.length} propiedades</p>
                </div>
                <button onClick={openCreate} style={btnPrimary}>+ Nueva Propiedad</button>
            </div>

            {/* Filters */}
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                <input
                    placeholder="Buscar por título, zona..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ ...inputStyle, maxWidth: '300px' }}
                />
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={{ ...inputStyle, maxWidth: '180px' }}>
                    <option value="">Todos los estados</option>
                    <option value="AVAILABLE">Disponible</option>
                    <option value="RESERVED">Reservada</option>
                    <option value="RENTED">Alquilada</option>
                </select>
            </div>

            {/* Table */}
            <div style={{ background: 'rgba(30,41,59,0.6)', borderRadius: '0.75rem', border: '1px solid rgba(148,163,184,0.1)', overflow: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid rgba(148,163,184,0.1)' }}>
                            {['Propiedad', 'Tipo', 'Zona', 'Precio', 'Estado', 'Leads', 'Acciones'].map((h) => (
                                <th key={h} style={{ padding: '0.75rem 1rem', color: '#94a3b8', fontWeight: 500, textAlign: 'left', whiteSpace: 'nowrap' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={7} style={{ padding: '2rem', color: '#64748b', textAlign: 'center' }}>Cargando...</td></tr>
                        ) : properties.length === 0 ? (
                            <tr><td colSpan={7} style={{ padding: '2rem', color: '#64748b', textAlign: 'center' }}>No hay propiedades</td></tr>
                        ) : properties.map((prop) => {
                            const st = STATUS_COLORS[prop.status] || STATUS_COLORS.AVAILABLE;
                            return (
                                <tr key={prop.id} style={{ borderBottom: '1px solid rgba(148,163,184,0.05)' }}>
                                    <td style={{ padding: '0.75rem 1rem' }}>
                                        <div style={{ color: '#f8fafc', fontWeight: 500 }}>{prop.title}</div>
                                        <div style={{ color: '#64748b', fontSize: '0.75rem' }}>{prop.address}</div>
                                    </td>
                                    <td style={{ padding: '0.75rem 1rem', color: '#94a3b8' }}>{TYPE_LABELS[prop.type]}</td>
                                    <td style={{ padding: '0.75rem 1rem', color: '#94a3b8' }}>{prop.zone}</td>
                                    <td style={{ padding: '0.75rem 1rem', color: '#f8fafc', fontWeight: 500 }}>
                                        {prop.currency === 'USD' ? '$' : 'S/'}{prop.price.toLocaleString()}
                                    </td>
                                    <td style={{ padding: '0.75rem 1rem' }}>
                                        <span style={{ padding: '0.2rem 0.625rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 500, background: st.bg, color: st.color }}>{st.label}</span>
                                    </td>
                                    <td style={{ padding: '0.75rem 1rem', color: '#94a3b8' }}>{prop._count?.leads || 0}</td>
                                    <td style={{ padding: '0.75rem 1rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button onClick={() => openEdit(prop)} style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)', color: '#38bdf8', padding: '0.375rem 0.75rem', borderRadius: '0.375rem', fontSize: '0.75rem', cursor: 'pointer' }}>Editar</button>
                                            <button onClick={() => handleDelete(prop.id)} style={{ background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)', color: '#f87171', padding: '0.375rem 0.75rem', borderRadius: '0.375rem', fontSize: '0.75rem', cursor: 'pointer' }}>Eliminar</button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {showModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1rem' }}>
                    <div style={{ background: '#1e293b', borderRadius: '1rem', border: '1px solid rgba(148,163,184,0.1)', width: '100%', maxWidth: '700px', maxHeight: '90vh', overflow: 'auto', padding: '2rem' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc', marginBottom: '1.5rem' }}>
                            {editingProp ? 'Editar Propiedad' : 'Nueva Propiedad'}
                        </h2>
                        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div style={{ gridColumn: '1 / -1' }}>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Título *</label>
                                    <input value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} required style={inputStyle} />
                                </div>
                                <div style={{ gridColumn: '1 / -1' }}>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Dirección *</label>
                                    <input value={form.address || ''} onChange={(e) => setForm({ ...form, address: e.target.value })} required style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Zona</label>
                                    <input value={form.zone || ''} onChange={(e) => setForm({ ...form, zone: e.target.value })} style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Ciudad</label>
                                    <input value={form.city || ''} onChange={(e) => setForm({ ...form, city: e.target.value })} style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Precio *</label>
                                    <input type="number" step="0.01" value={form.price || ''} onChange={(e) => setForm({ ...form, price: e.target.value })} required style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Moneda</label>
                                    <select value={form.currency || 'PEN'} onChange={(e) => setForm({ ...form, currency: e.target.value })} style={inputStyle}>
                                        <option value="PEN">PEN (S/)</option>
                                        <option value="USD">USD ($)</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Tipo</label>
                                    <select value={form.type || 'APARTMENT'} onChange={(e) => setForm({ ...form, type: e.target.value })} style={inputStyle}>
                                        <option value="APARTMENT">Departamento</option>
                                        <option value="HOUSE">Casa</option>
                                        <option value="ROOM">Habitación</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Estado</label>
                                    <select value={form.status || 'AVAILABLE'} onChange={(e) => setForm({ ...form, status: e.target.value })} style={inputStyle}>
                                        <option value="AVAILABLE">Disponible</option>
                                        <option value="RESERVED">Reservada</option>
                                        <option value="RENTED">Alquilada</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Dormitorios</label>
                                    <input type="number" min="0" value={form.bedrooms ?? 1} onChange={(e) => setForm({ ...form, bedrooms: parseInt(e.target.value) })} style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Baños</label>
                                    <input type="number" min="0" value={form.bathrooms ?? 1} onChange={(e) => setForm({ ...form, bathrooms: parseInt(e.target.value) })} style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Área (m²)</label>
                                    <input type="number" step="0.1" value={form.area || ''} onChange={(e) => setForm({ ...form, area: e.target.value })} style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Piso</label>
                                    <input value={form.floor || ''} onChange={(e) => setForm({ ...form, floor: e.target.value })} style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Mantenimiento</label>
                                    <input type="number" step="0.01" value={form.maintenance || ''} onChange={(e) => setForm({ ...form, maintenance: e.target.value })} style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Depósito</label>
                                    <input type="number" step="0.01" value={form.deposit || ''} onChange={(e) => setForm({ ...form, deposit: e.target.value })} style={inputStyle} />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Descripción</label>
                                <textarea value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Reglas</label>
                                <textarea value={form.rules || ''} onChange={(e) => setForm({ ...form, rules: e.target.value })} rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Servicios</label>
                                <textarea value={form.services || ''} onChange={(e) => setForm({ ...form, services: e.target.value })} rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
                            </div>

                            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                                {[
                                    { key: 'parking', label: 'Estacionamiento' },
                                    { key: 'pets', label: 'Mascotas' },
                                    { key: 'furnished', label: 'Amoblado' },
                                ].map((cb) => (
                                    <label key={cb.key} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#94a3b8', fontSize: '0.875rem', cursor: 'pointer' }}>
                                        <input type="checkbox" checked={Boolean(form[cb.key])} onChange={(e) => setForm({ ...form, [cb.key]: e.target.checked })} />
                                        {cb.label}
                                    </label>
                                ))}
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Imágenes</label>
                                {editingProp?.images?.length > 0 && (
                                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                                        {editingProp.images.map((img) => (
                                            <div key={img.id} style={{ width: '80px', height: '60px', borderRadius: '0.375rem', overflow: 'hidden', border: '1px solid rgba(148,163,184,0.2)' }}>
                                                <img src={img.url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <input type="file" multiple accept="image/*" onChange={(e) => setImageFiles([...e.target.files])} style={{ color: '#94a3b8', fontSize: '0.8125rem' }} />
                            </div>

                            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                                <button type="button" onClick={() => setShowModal(false)} style={{ padding: '0.625rem 1.25rem', borderRadius: '0.5rem', border: '1px solid rgba(148,163,184,0.2)', background: 'transparent', color: '#94a3b8', fontSize: '0.875rem', cursor: 'pointer' }}>Cancelar</button>
                                <button type="submit" disabled={saving} style={{ ...btnPrimary, opacity: saving ? 0.6 : 1 }}>{saving ? 'Guardando...' : 'Guardar'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
