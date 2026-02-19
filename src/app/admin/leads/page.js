'use client';
import { useState, useEffect } from 'react';

const STATUS_BADGE = {
    NEW: { label: 'Nuevo', bg: 'rgba(56,189,248,0.15)', color: '#38bdf8' },
    CONTACTED: { label: 'Contactado', bg: 'rgba(251,191,36,0.15)', color: '#fbbf24' },
    VISITED: { label: 'Visitado', bg: 'rgba(167,139,250,0.15)', color: '#a78bfa' },
    CLOSED: { label: 'Cerrado', bg: 'rgba(52,211,153,0.15)', color: '#34d399' },
    DISCARDED: { label: 'Descartado', bg: 'rgba(248,113,113,0.15)', color: '#f87171' },
};

const inputStyle = {
    width: '100%', padding: '0.625rem 0.75rem', borderRadius: '0.375rem',
    border: '1px solid rgba(148,163,184,0.2)', background: 'rgba(15,23,42,0.5)',
    color: '#f8fafc', fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box',
};

export default function LeadsPage() {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [editingLead, setEditingLead] = useState(null);
    const [notes, setNotes] = useState('');

    const fetchLeads = async () => {
        try {
            const params = new URLSearchParams();
            if (search) params.set('search', search);
            if (filterStatus) params.set('status', filterStatus);
            const res = await fetch(`/api/leads?${params}`);
            const data = await res.json();
            setLeads(data.leads || []);
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchLeads(); }, [search, filterStatus]);

    const updateStatus = async (id, status) => {
        await fetch(`/api/leads/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) });
        fetchLeads();
    };

    const saveNotes = async (id) => {
        await fetch(`/api/leads/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ notes }) });
        setEditingLead(null);
        fetchLeads();
    };

    const deleteLead = async (id) => {
        if (!confirm('¿Eliminar este lead?')) return;
        await fetch(`/api/leads/${id}`, { method: 'DELETE' });
        fetchLeads();
    };

    const exportCSV = () => {
        window.open('/api/leads?export=csv', '_blank');
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f8fafc' }}>Leads</h1>
                    <p style={{ color: '#64748b', fontSize: '0.875rem' }}>{leads.length} contactos</p>
                </div>
                <button onClick={exportCSV} style={{ padding: '0.625rem 1.25rem', borderRadius: '0.5rem', border: '1px solid rgba(52,211,153,0.3)', background: 'rgba(52,211,153,0.1)', color: '#34d399', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer' }}>
                    📥 Exportar CSV
                </button>
            </div>

            {/* Filters */}
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                <input placeholder="Buscar por nombre, email, teléfono..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ ...inputStyle, maxWidth: '300px' }} />
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={{ ...inputStyle, maxWidth: '180px' }}>
                    <option value="">Todos los estados</option>
                    {Object.entries(STATUS_BADGE).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
            </div>

            {/* Table */}
            <div style={{ background: 'rgba(30,41,59,0.6)', borderRadius: '0.75rem', border: '1px solid rgba(148,163,184,0.1)', overflow: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid rgba(148,163,184,0.1)' }}>
                            {['Nombre', 'Contacto', 'Propiedad', 'Mensaje', 'Estado', 'Acciones'].map((h) => (
                                <th key={h} style={{ padding: '0.75rem 1rem', color: '#94a3b8', fontWeight: 500, textAlign: 'left', whiteSpace: 'nowrap' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={6} style={{ padding: '2rem', color: '#64748b', textAlign: 'center' }}>Cargando...</td></tr>
                        ) : leads.length === 0 ? (
                            <tr><td colSpan={6} style={{ padding: '2rem', color: '#64748b', textAlign: 'center' }}>No hay leads</td></tr>
                        ) : leads.map((lead) => {
                            const badge = STATUS_BADGE[lead.status] || STATUS_BADGE.NEW;
                            return (
                                <tr key={lead.id} style={{ borderBottom: '1px solid rgba(148,163,184,0.05)' }}>
                                    <td style={{ padding: '0.75rem 1rem' }}>
                                        <div style={{ color: '#f8fafc', fontWeight: 500 }}>{lead.name}</div>
                                        <div style={{ color: '#475569', fontSize: '0.75rem' }}>{new Date(lead.createdAt).toLocaleDateString('es-PE')}</div>
                                    </td>
                                    <td style={{ padding: '0.75rem 1rem' }}>
                                        <div style={{ color: '#94a3b8', fontSize: '0.8125rem' }}>{lead.phone}</div>
                                        <div style={{ color: '#64748b', fontSize: '0.75rem' }}>{lead.email}</div>
                                    </td>
                                    <td style={{ padding: '0.75rem 1rem', color: '#94a3b8', fontSize: '0.8125rem' }}>{lead.property?.title || '—'}</td>
                                    <td style={{ padding: '0.75rem 1rem', color: '#94a3b8', fontSize: '0.8125rem', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lead.message}</td>
                                    <td style={{ padding: '0.75rem 1rem' }}>
                                        <select
                                            value={lead.status}
                                            onChange={(e) => updateStatus(lead.id, e.target.value)}
                                            style={{ padding: '0.25rem 0.5rem', borderRadius: '0.375rem', border: `1px solid ${badge.color}30`, background: badge.bg, color: badge.color, fontSize: '0.75rem', cursor: 'pointer', outline: 'none' }}
                                        >
                                            {Object.entries(STATUS_BADGE).map(([k, v]) => <option key={k} value={k} style={{ color: '#000' }}>{v.label}</option>)}
                                        </select>
                                    </td>
                                    <td style={{ padding: '0.75rem 1rem' }}>
                                        <div style={{ display: 'flex', gap: '0.375rem' }}>
                                            <button
                                                onClick={() => { setEditingLead(lead); setNotes(lead.notes); }}
                                                style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)', color: '#38bdf8', padding: '0.3rem 0.625rem', borderRadius: '0.375rem', fontSize: '0.75rem', cursor: 'pointer' }}
                                            >Notas</button>
                                            <button
                                                onClick={() => deleteLead(lead.id)}
                                                style={{ background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)', color: '#f87171', padding: '0.3rem 0.625rem', borderRadius: '0.375rem', fontSize: '0.75rem', cursor: 'pointer' }}
                                            >✕</button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Notes modal */}
            {editingLead && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1rem' }}>
                    <div style={{ background: '#1e293b', borderRadius: '1rem', border: '1px solid rgba(148,163,184,0.1)', width: '100%', maxWidth: '500px', padding: '2rem' }}>
                        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#f8fafc', marginBottom: '1rem' }}>Notas - {editingLead.name}</h2>
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={4}
                            placeholder="Agrega notas sobre este lead..."
                            style={{ ...inputStyle, resize: 'vertical', marginBottom: '1rem' }}
                        />
                        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                            <button onClick={() => setEditingLead(null)} style={{ padding: '0.5rem 1rem', borderRadius: '0.375rem', border: '1px solid rgba(148,163,184,0.2)', background: 'transparent', color: '#94a3b8', cursor: 'pointer' }}>Cancelar</button>
                            <button onClick={() => saveNotes(editingLead.id)} style={{ padding: '0.5rem 1rem', borderRadius: '0.375rem', border: 'none', background: 'linear-gradient(135deg, #38bdf8, #818cf8)', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Guardar</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
