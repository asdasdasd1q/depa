'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function PropertyDetailPage() {
    const { id } = useParams();
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeImg, setActiveImg] = useState(0);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '', preferredDate: '' });
    const [formSent, setFormSent] = useState(false);
    const [sending, setSending] = useState(false);

    useEffect(() => {
        fetch(`/api/public/properties/${id}`)
            .then((res) => res.json())
            .then((data) => { setProperty(data.property); setLoading(false); })
            .catch(() => setLoading(false));
    }, [id]);

    const sendLead = async (e) => {
        e.preventDefault();
        setSending(true);
        try {
            await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, propertyId: parseInt(id) }),
            });
            setFormSent(true);
        } catch (e) { console.error(e); }
        finally { setSending(false); }
    };

    const whatsappMsg = property
        ? encodeURIComponent(`Hola, me interesa la propiedad: ${property.title} (${property.currency === 'USD' ? '$' : 'S/'}${property.price}/mes). ¿Podemos coordinar una visita?`)
        : '';
    const whatsappUrl = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '51999999999'}?text=${whatsappMsg}`;

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a', color: '#94a3b8' }}>
                Cargando propiedad...
            </div>
        );
    }

    if (!property) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0f172a', color: '#94a3b8', gap: '1rem' }}>
                <span style={{ fontSize: '3rem' }}>😕</span>
                <p>Propiedad no encontrada</p>
                <Link href="/" style={{ color: '#38bdf8', fontSize: '0.875rem' }}>← Volver al inicio</Link>
            </div>
        );
    }

    const currSymbol = property.currency === 'USD' ? '$' : 'S/';
    const typeLabel = { APARTMENT: 'Departamento', HOUSE: 'Casa', ROOM: 'Habitación' }[property.type];
    const statusLabel = { AVAILABLE: 'Disponible', RESERVED: 'Reservada', RENTED: 'Alquilada' }[property.status];
    const statusColor = { AVAILABLE: '#34d399', RESERVED: '#fbbf24', RENTED: '#60a5fa' }[property.status];

    const specs = [
        { icon: '🛏️', label: 'Dormitorios', value: property.bedrooms },
        { icon: '🚿', label: 'Baños', value: property.bathrooms },
        ...(property.area ? [{ icon: '📐', label: 'Área', value: `${property.area} m²` }] : []),
        ...(property.floor ? [{ icon: '🏢', label: 'Piso', value: property.floor }] : []),
        { icon: '🅿️', label: 'Estacionamiento', value: property.parking ? 'Sí' : 'No' },
        { icon: '🐾', label: 'Mascotas', value: property.pets ? 'Sí' : 'No' },
        { icon: '🪑', label: 'Amoblado', value: property.furnished ? 'Sí' : 'No' },
    ];

    const inputStyle = {
        width: '100%', padding: '0.75rem', borderRadius: '0.5rem',
        border: '1px solid rgba(148,163,184,0.2)', background: 'rgba(15,23,42,0.5)',
        color: '#f8fafc', fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box',
    };

    return (
        <div style={{ background: '#0f172a', minHeight: '100vh' }}>
            {/* Top bar */}
            <div style={{ background: 'rgba(15,23,42,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(148,163,184,0.1)', padding: '1rem 1.5rem', position: 'sticky', top: 0, zIndex: 40 }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Link href="/" style={{ color: '#38bdf8', fontSize: '0.875rem', fontWeight: 500 }}>← Volver</Link>
                    <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.125rem' }}>🏢</span>
                        <span style={{ fontSize: '1rem', fontWeight: 700, background: 'linear-gradient(135deg, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Rentar</span>
                    </Link>
                </div>
            </div>

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2rem', alignItems: 'start' }}>
                    {/* Left column */}
                    <div>
                        {/* Gallery */}
                        <div style={{ borderRadius: '0.75rem', overflow: 'hidden', marginBottom: '2rem' }}>
                            {property.images?.length > 0 ? (
                                <>
                                    <div style={{ position: 'relative', height: '400px', background: '#1e293b' }}>
                                        <img src={property.images[activeImg]?.url} alt={property.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        <div style={{ position: 'absolute', top: '1rem', left: '1rem', display: 'flex', gap: '0.375rem' }}>
                                            <span style={{ padding: '0.25rem 0.75rem', borderRadius: '0.375rem', background: 'rgba(15,23,42,0.8)', color: statusColor, fontSize: '0.75rem', fontWeight: 600 }}>{statusLabel}</span>
                                            <span style={{ padding: '0.25rem 0.75rem', borderRadius: '0.375rem', background: 'rgba(15,23,42,0.8)', color: '#38bdf8', fontSize: '0.75rem', fontWeight: 600 }}>{typeLabel}</span>
                                        </div>
                                    </div>
                                    {property.images.length > 1 && (
                                        <div style={{ display: 'flex', gap: '0.5rem', padding: '0.75rem', background: '#1e293b' }}>
                                            {property.images.map((img, i) => (
                                                <div
                                                    key={img.id}
                                                    onClick={() => setActiveImg(i)}
                                                    style={{
                                                        width: '80px', height: '60px', borderRadius: '0.375rem', overflow: 'hidden', cursor: 'pointer',
                                                        border: activeImg === i ? '2px solid #38bdf8' : '2px solid transparent',
                                                        opacity: activeImg === i ? 1 : 0.6, transition: 'all 0.2s',
                                                    }}
                                                >
                                                    <img src={img.url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div style={{ height: '400px', background: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', fontSize: '4rem' }}>🏠</div>
                            )}
                        </div>

                        {/* Title & Address */}
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#f8fafc', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>{property.title}</h1>
                        {(property.addressVisible !== false) && (
                            <p style={{ color: '#64748b', fontSize: '0.9375rem', marginBottom: '1.5rem' }}>📍 {property.address}</p>
                        )}

                        {/* Specs grid */}
                        <div style={{
                            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.75rem', marginBottom: '2rem',
                        }}>
                            {specs.map((s) => (
                                <div key={s.label} style={{
                                    background: 'rgba(30,41,59,0.6)', borderRadius: '0.5rem', padding: '0.75rem',
                                    border: '1px solid rgba(148,163,184,0.08)', textAlign: 'center',
                                }}>
                                    <span style={{ fontSize: '1.25rem', display: 'block', marginBottom: '0.25rem' }}>{s.icon}</span>
                                    <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'block' }}>{s.label}</span>
                                    <span style={{ fontSize: '0.875rem', color: '#f8fafc', fontWeight: 600 }}>{s.value}</span>
                                </div>
                            ))}
                        </div>

                        {/* Description */}
                        {property.description && (
                            <div style={{ marginBottom: '1.5rem' }}>
                                <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f8fafc', marginBottom: '0.75rem' }}>Descripción</h2>
                                <p style={{ color: '#94a3b8', lineHeight: 1.7, fontSize: '0.9375rem', whiteSpace: 'pre-line' }}>{property.description}</p>
                            </div>
                        )}

                        {/* Rules */}
                        {property.rules && (
                            <div style={{ marginBottom: '1.5rem' }}>
                                <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f8fafc', marginBottom: '0.75rem' }}>Reglas</h2>
                                <p style={{ color: '#94a3b8', lineHeight: 1.7, fontSize: '0.9375rem', whiteSpace: 'pre-line' }}>{property.rules}</p>
                            </div>
                        )}

                        {/* Services */}
                        {property.services && (
                            <div style={{ marginBottom: '1.5rem' }}>
                                <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f8fafc', marginBottom: '0.75rem' }}>Servicios</h2>
                                <p style={{ color: '#94a3b8', lineHeight: 1.7, fontSize: '0.9375rem', whiteSpace: 'pre-line' }}>{property.services}</p>
                            </div>
                        )}
                    </div>

                    {/* Right sidebar */}
                    <div style={{ position: 'sticky', top: '80px' }}>
                        {/* Price card */}
                        <div style={{
                            background: 'rgba(30,41,59,0.8)', backdropFilter: 'blur(10px)',
                            borderRadius: '0.75rem', border: '1px solid rgba(148,163,184,0.1)',
                            padding: '1.5rem', marginBottom: '1rem',
                        }}>
                            <div style={{ marginBottom: '1rem' }}>
                                <span style={{ fontSize: '2rem', fontWeight: 800, background: 'linear-gradient(135deg, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                    {currSymbol}{property.price.toLocaleString()}
                                </span>
                                <span style={{ color: '#64748b', fontSize: '0.9375rem' }}> /mes</span>
                            </div>

                            {(property.maintenance || property.deposit) && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', marginBottom: '1.25rem', paddingBottom: '1.25rem', borderBottom: '1px solid rgba(148,163,184,0.1)' }}>
                                    {property.maintenance > 0 && (
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem' }}>
                                            <span style={{ color: '#64748b' }}>Mantenimiento</span>
                                            <span style={{ color: '#94a3b8' }}>{currSymbol}{property.maintenance.toLocaleString()}</span>
                                        </div>
                                    )}
                                    {property.deposit > 0 && (
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem' }}>
                                            <span style={{ color: '#64748b' }}>Depósito</span>
                                            <span style={{ color: '#94a3b8' }}>{currSymbol}{property.deposit.toLocaleString()}</span>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* WhatsApp button */}
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                                    width: '100%', padding: '0.875rem', borderRadius: '0.5rem', border: 'none',
                                    background: '#25d366', color: '#fff', fontSize: '0.9375rem', fontWeight: 600,
                                    cursor: 'pointer', textDecoration: 'none', marginBottom: '0.75rem',
                                    boxShadow: '0 4px 12px rgba(37,211,102,0.3)', transition: 'transform 0.2s, box-shadow 0.2s',
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(37,211,102,0.4)'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(37,211,102,0.3)'; }}
                            >
                                💬 Contactar por WhatsApp
                            </a>

                            <button
                                onClick={() => setShowForm(!showForm)}
                                style={{
                                    width: '100%', padding: '0.75rem', borderRadius: '0.5rem',
                                    border: '1px solid rgba(56,189,248,0.3)',
                                    background: 'rgba(56,189,248,0.1)', color: '#38bdf8',
                                    fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer',
                                }}
                            >
                                📅 Solicitar Visita
                            </button>
                        </div>

                        {/* Visit request form */}
                        {showForm && (
                            <div style={{
                                background: 'rgba(30,41,59,0.8)', backdropFilter: 'blur(10px)',
                                borderRadius: '0.75rem', border: '1px solid rgba(148,163,184,0.1)',
                                padding: '1.5rem',
                            }}>
                                {formSent ? (
                                    <div style={{ textAlign: 'center', padding: '1rem' }}>
                                        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
                                        <p style={{ color: '#34d399', fontWeight: 600, marginBottom: '0.25rem' }}>¡Solicitud enviada!</p>
                                        <p style={{ color: '#64748b', fontSize: '0.8125rem' }}>Te contactaremos pronto.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={sendLead} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                        <h3 style={{ color: '#f8fafc', fontSize: '1rem', fontWeight: 600, marginBottom: '0.25rem' }}>Solicitar Visita</h3>
                                        <input placeholder="Tu nombre *" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={inputStyle} />
                                        <input placeholder="Teléfono *" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} style={inputStyle} />
                                        <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} style={inputStyle} />
                                        <input type="date" value={formData.preferredDate} onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })} style={inputStyle} />
                                        <textarea placeholder="Mensaje (opcional)" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
                                        <button type="submit" disabled={sending} style={{
                                            padding: '0.75rem', borderRadius: '0.5rem', border: 'none',
                                            background: 'linear-gradient(135deg, #38bdf8, #818cf8)', color: '#fff',
                                            fontWeight: 600, cursor: sending ? 'not-allowed' : 'pointer', opacity: sending ? 0.6 : 1,
                                        }}>
                                            {sending ? 'Enviando...' : 'Enviar Solicitud'}
                                        </button>
                                    </form>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Responsive override */}
            <style>{`
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: '1fr 380px'"],
          div[style*="grid-template-columns: 1fr 380px"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </div>
    );
}
