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

export default function ContractsPage() {
    const [contracts, setContracts] = useState([]);
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingContract, setEditingContract] = useState(null);
    const [form, setForm] = useState({});
    const [saving, setSaving] = useState(false);

    const fetchContracts = async () => {
        try {
            const [cRes, pRes] = await Promise.all([fetch('/api/contracts'), fetch('/api/properties')]);
            const [cData, pData] = await Promise.all([cRes.json(), pRes.json()]);
            setContracts(cData.contracts || []);
            setProperties(pData.properties || []);
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchContracts(); }, []);

    const openCreate = () => {
        setEditingContract(null);
        setForm({ propertyId: '', tenantName: '', tenantEmail: '', tenantPhone: '', startDate: '', endDate: '', amount: '', currency: 'PEN', deposit: '', notes: '' });
        setShowModal(true);
    };

    const openEdit = (contract) => {
        setEditingContract(contract);
        setForm({
            ...contract,
            propertyId: contract.propertyId,
            startDate: contract.startDate?.split('T')[0] || '',
            endDate: contract.endDate?.split('T')[0] || '',
        });
        setShowModal(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const url = editingContract ? `/api/contracts/${editingContract.id}` : '/api/contracts';
            const method = editingContract ? 'PUT' : 'POST';
            await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
            setShowModal(false);
            fetchContracts();
        } catch (e) { console.error(e); }
        finally { setSaving(false); }
    };

    const handleDelete = async (id) => {
        if (!confirm('¿Eliminar este contrato?')) return;
        await fetch(`/api/contracts/${id}`, { method: 'DELETE' });
        fetchContracts();
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f8fafc' }}>Contratos</h1>
                    <p style={{ color: '#64748b', fontSize: '0.875rem' }}>{contracts.length} contratos</p>
                </div>
                <button onClick={openCreate} style={btnPrimary}>+ Nuevo Contrato</button>
            </div>

            <div style={{ background: 'rgba(30,41,59,0.6)', borderRadius: '0.75rem', border: '1px solid rgba(148,163,184,0.1)', overflow: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid rgba(148,163,184,0.1)' }}>
                            {['Inquilino', 'Propiedad', 'Período', 'Monto', 'Notas', 'Acciones'].map((h) => (
                                <th key={h} style={{ padding: '0.75rem 1rem', color: '#94a3b8', fontWeight: 500, textAlign: 'left', whiteSpace: 'nowrap' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={6} style={{ padding: '2rem', color: '#64748b', textAlign: 'center' }}>Cargando...</td></tr>
                        ) : contracts.length === 0 ? (
                            <tr><td colSpan={6} style={{ padding: '2rem', color: '#64748b', textAlign: 'center' }}>No hay contratos</td></tr>
                        ) : contracts.map((c) => (
                            <tr key={c.id} style={{ borderBottom: '1px solid rgba(148,163,184,0.05)' }}>
                                <td style={{ padding: '0.75rem 1rem' }}>
                                    <div style={{ color: '#f8fafc', fontWeight: 500 }}>{c.tenantName}</div>
                                    <div style={{ color: '#64748b', fontSize: '0.75rem' }}>{c.tenantPhone}</div>
                                </td>
                                <td style={{ padding: '0.75rem 1rem', color: '#94a3b8', fontSize: '0.8125rem' }}>{c.property?.title || '—'}</td>
                                <td style={{ padding: '0.75rem 1rem', color: '#94a3b8', fontSize: '0.8125rem', whiteSpace: 'nowrap' }}>
                                    {new Date(c.startDate).toLocaleDateString('es-PE')} → {c.endDate ? new Date(c.endDate).toLocaleDateString('es-PE') : 'Indefinido'}
                                </td>
                                <td style={{ padding: '0.75rem 1rem', color: '#f8fafc', fontWeight: 500 }}>
                                    {c.currency === 'USD' ? '$' : 'S/'}{c.amount.toLocaleString()}
                                </td>
                                <td style={{ padding: '0.75rem 1rem', color: '#64748b', fontSize: '0.8125rem', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.notes || '—'}</td>
                                <td style={{ padding: '0.75rem 1rem' }}>
                                    <div style={{ display: 'flex', gap: '0.375rem' }}>
                                        <button onClick={() => openEdit(c)} style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)', color: '#38bdf8', padding: '0.3rem 0.625rem', borderRadius: '0.375rem', fontSize: '0.75rem', cursor: 'pointer' }}>Editar</button>
                                        <button onClick={() => handleDelete(c.id)} style={{ background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)', color: '#f87171', padding: '0.3rem 0.625rem', borderRadius: '0.375rem', fontSize: '0.75rem', cursor: 'pointer' }}>✕</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1rem' }}>
                    <div style={{ background: '#1e293b', borderRadius: '1rem', border: '1px solid rgba(148,163,184,0.1)', width: '100%', maxWidth: '550px', maxHeight: '90vh', overflow: 'auto', padding: '2rem' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc', marginBottom: '1.5rem' }}>
                            {editingContract ? 'Editar Contrato' : 'Nuevo Contrato'}
                        </h2>
                        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Propiedad *</label>
                                <select value={form.propertyId || ''} onChange={(e) => setForm({ ...form, propertyId: e.target.value })} required style={inputStyle}>
                                    <option value="">Seleccionar...</option>
                                    {properties.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                                </select>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div style={{ gridColumn: '1 / -1' }}>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Nombre del Inquilino *</label>
                                    <input value={form.tenantName || ''} onChange={(e) => setForm({ ...form, tenantName: e.target.value })} required style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Email</label>
                                    <input type="email" value={form.tenantEmail || ''} onChange={(e) => setForm({ ...form, tenantEmail: e.target.value })} style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Teléfono</label>
                                    <input value={form.tenantPhone || ''} onChange={(e) => setForm({ ...form, tenantPhone: e.target.value })} style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Fecha Inicio *</label>
                                    <input type="date" value={form.startDate || ''} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Fecha Fin</label>
                                    <input type="date" value={form.endDate || ''} onChange={(e) => setForm({ ...form, endDate: e.target.value })} style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Monto *</label>
                                    <input type="number" step="0.01" value={form.amount || ''} onChange={(e) => setForm({ ...form, amount: e.target.value })} required style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Moneda</label>
                                    <select value={form.currency || 'PEN'} onChange={(e) => setForm({ ...form, currency: e.target.value })} style={inputStyle}>
                                        <option value="PEN">PEN (S/)</option>
                                        <option value="USD">USD ($)</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Depósito</label>
                                    <input type="number" step="0.01" value={form.deposit || ''} onChange={(e) => setForm({ ...form, deposit: e.target.value })} style={inputStyle} />
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '0.375rem' }}>Notas</label>
                                <textarea value={form.notes || ''} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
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
