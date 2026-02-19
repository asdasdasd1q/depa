'use client';
import { useState, useEffect } from 'react';

const CARD_STYLE = {
    background: 'rgba(30,41,59,0.6)',
    backdropFilter: 'blur(10px)',
    borderRadius: '0.75rem',
    border: '1px solid rgba(148,163,184,0.1)',
    padding: '1.5rem',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
};

export default function DashboardPage() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [propRes, leadRes, contractRes] = await Promise.all([
                    fetch('/api/properties'),
                    fetch('/api/leads'),
                    fetch('/api/contracts'),
                ]);
                const [propData, leadData, contractData] = await Promise.all([
                    propRes.json(),
                    leadRes.json(),
                    contractRes.json(),
                ]);

                const properties = propData.properties || [];
                const leads = leadData.leads || [];
                const contracts = contractData.contracts || [];

                const now = new Date();
                const d7 = new Date(now - 7 * 24 * 60 * 60 * 1000);
                const d30 = new Date(now - 30 * 24 * 60 * 60 * 1000);

                setStats({
                    available: properties.filter((p) => p.status === 'AVAILABLE').length,
                    reserved: properties.filter((p) => p.status === 'RESERVED').length,
                    rented: properties.filter((p) => p.status === 'RENTED').length,
                    totalProperties: properties.length,
                    newLeads7d: leads.filter((l) => new Date(l.createdAt) >= d7).length,
                    newLeads30d: leads.filter((l) => new Date(l.createdAt) >= d30).length,
                    totalLeads: leads.length,
                    pendingLeads: leads.filter((l) => l.status === 'NEW').length,
                    activeContracts: contracts.length,
                    recentLeads: leads.slice(0, 5),
                });
            } catch (error) {
                console.error('Dashboard stats error:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) {
        return <div style={{ color: '#94a3b8', padding: '2rem' }}>Cargando dashboard...</div>;
    }

    if (!stats) {
        return <div style={{ color: '#f87171', padding: '2rem' }}>Error al cargar estadísticas</div>;
    }

    const cards = [
        { label: 'Disponibles', value: stats.available, icon: '🟢', color: '#34d399', bg: 'rgba(52,211,153,0.1)' },
        { label: 'Reservadas', value: stats.reserved, icon: '🟡', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)' },
        { label: 'Alquiladas', value: stats.rented, icon: '🔵', color: '#60a5fa', bg: 'rgba(96,165,250,0.1)' },
        { label: 'Total Propiedades', value: stats.totalProperties, icon: '🏠', color: '#a78bfa', bg: 'rgba(167,139,250,0.1)' },
        { label: 'Leads (7 días)', value: stats.newLeads7d, icon: '📩', color: '#38bdf8', bg: 'rgba(56,189,248,0.1)' },
        { label: 'Leads (30 días)', value: stats.newLeads30d, icon: '📬', color: '#818cf8', bg: 'rgba(129,140,248,0.1)' },
        { label: 'Leads Pendientes', value: stats.pendingLeads, icon: '⏳', color: '#fb923c', bg: 'rgba(251,146,60,0.1)' },
        { label: 'Contratos Activos', value: stats.activeContracts, icon: '📄', color: '#2dd4bf', bg: 'rgba(45,212,191,0.1)' },
    ];

    const STATUS_BADGE = {
        NEW: { label: 'Nuevo', bg: 'rgba(56,189,248,0.15)', color: '#38bdf8' },
        CONTACTED: { label: 'Contactado', bg: 'rgba(251,191,36,0.15)', color: '#fbbf24' },
        VISITED: { label: 'Visitado', bg: 'rgba(167,139,250,0.15)', color: '#a78bfa' },
        CLOSED: { label: 'Cerrado', bg: 'rgba(52,211,153,0.15)', color: '#34d399' },
        DISCARDED: { label: 'Descartado', bg: 'rgba(248,113,113,0.15)', color: '#f87171' },
    };

    return (
        <div>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f8fafc' }}>Dashboard</h1>
                <p style={{ color: '#64748b', fontSize: '0.875rem', marginTop: '0.25rem' }}>Resumen de tu plataforma de alquileres</p>
            </div>

            {/* Stats grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '1rem',
                marginBottom: '2rem',
            }}>
                {cards.map((card) => (
                    <div key={card.label} style={{
                        ...CARD_STYLE,
                        cursor: 'default',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                            <span style={{ fontSize: '0.8125rem', color: '#94a3b8', fontWeight: 500 }}>{card.label}</span>
                            <span style={{
                                width: '36px', height: '36px', borderRadius: '0.5rem',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.125rem', background: card.bg,
                            }}>
                                {card.icon}
                            </span>
                        </div>
                        <div style={{ fontSize: '2rem', fontWeight: 700, color: card.color }}>{card.value}</div>
                    </div>
                ))}
            </div>

            {/* Recent leads */}
            <div style={CARD_STYLE}>
                <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f8fafc', marginBottom: '1rem' }}>Leads Recientes</h2>
                {stats.recentLeads.length === 0 ? (
                    <p style={{ color: '#64748b', fontSize: '0.875rem' }}>No hay leads aún</p>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {stats.recentLeads.map((lead) => {
                            const badge = STATUS_BADGE[lead.status] || STATUS_BADGE.NEW;
                            return (
                                <div
                                    key={lead.id}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        padding: '0.75rem 1rem',
                                        borderRadius: '0.5rem',
                                        background: 'rgba(15,23,42,0.4)',
                                        border: '1px solid rgba(148,163,184,0.05)',
                                    }}
                                >
                                    <div>
                                        <div style={{ color: '#f8fafc', fontSize: '0.875rem', fontWeight: 500 }}>{lead.name}</div>
                                        <div style={{ color: '#64748b', fontSize: '0.75rem', marginTop: '0.125rem' }}>
                                            {lead.property?.title || 'Sin propiedad asignada'}
                                        </div>
                                    </div>
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '9999px',
                                        fontSize: '0.75rem',
                                        fontWeight: 500,
                                        background: badge.bg,
                                        color: badge.color,
                                    }}>
                                        {badge.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
