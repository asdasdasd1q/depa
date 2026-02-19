'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

// ─── Navbar ───
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      background: scrolled ? 'rgba(15,23,42,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(148,163,184,0.1)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.5rem' }}>🏢</span>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, background: 'linear-gradient(135deg, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Rentar
          </span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <div style={{ display: 'flex', gap: '1.5rem' }} className="desktop-nav">
            <Link href="/" style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500, transition: 'color 0.2s' }}>Inicio</Link>
            <Link href="/terminos" style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500, transition: 'color 0.2s' }}>Términos</Link>
            <Link href="/privacidad" style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500, transition: 'color 0.2s' }}>Privacidad</Link>
          </div>
          <Link href="/admin/login" style={{
            padding: '0.5rem 1.25rem', borderRadius: '0.5rem', fontSize: '0.8125rem', fontWeight: 600,
            background: 'linear-gradient(135deg, #38bdf8, #818cf8)', color: '#fff',
            transition: 'opacity 0.2s', boxShadow: '0 2px 10px rgba(56,189,248,0.3)',
          }}>
            Admin
          </Link>
          <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu-btn" style={{ display: 'none', background: 'none', border: 'none', color: '#f8fafc', fontSize: '1.5rem', cursor: 'pointer' }}>
            ☰
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: 'rgba(15,23,42,0.98)', padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '1px solid rgba(148,163,184,0.1)' }} className="mobile-menu">
          <Link href="/" onClick={() => setMenuOpen(false)} style={{ color: '#94a3b8', fontSize: '0.9375rem' }}>Inicio</Link>
          <Link href="/terminos" onClick={() => setMenuOpen(false)} style={{ color: '#94a3b8', fontSize: '0.9375rem' }}>Términos</Link>
          <Link href="/privacidad" onClick={() => setMenuOpen(false)} style={{ color: '#94a3b8', fontSize: '0.9375rem' }}>Privacidad</Link>
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
        @media (min-width: 641px) { .mobile-menu { display: none !important; } }
      `}</style>
    </nav>
  );
}

// ─── Footer ───
function Footer() {
  return (
    <footer style={{
      background: '#0c1222',
      borderTop: '1px solid rgba(148,163,184,0.1)',
      padding: '3rem 1.5rem 2rem',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.25rem' }}>🏢</span>
              <span style={{ fontSize: '1.125rem', fontWeight: 700, background: 'linear-gradient(135deg, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Rentar</span>
            </div>
            <p style={{ color: '#64748b', fontSize: '0.8125rem', lineHeight: 1.6 }}>
              Plataforma de alquileres en Lima, Perú. Encuentra tu hogar ideal.
            </p>
          </div>
          <div>
            <h3 style={{ color: '#f8fafc', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.75rem' }}>Enlaces</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link href="/" style={{ color: '#64748b', fontSize: '0.8125rem' }}>Inicio</Link>
              <Link href="/terminos" style={{ color: '#64748b', fontSize: '0.8125rem' }}>Términos</Link>
              <Link href="/privacidad" style={{ color: '#64748b', fontSize: '0.8125rem' }}>Privacidad</Link>
            </div>
          </div>
          <div>
            <h3 style={{ color: '#f8fafc', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.75rem' }}>Contacto</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '51999999999'}`} target="_blank" rel="noopener noreferrer" style={{ color: '#34d399', fontSize: '0.8125rem' }}>
                💬 WhatsApp
              </a>
              <span style={{ color: '#64748b', fontSize: '0.8125rem' }}>📍 Lima, Perú</span>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(148,163,184,0.1)', paddingTop: '1.5rem', textAlign: 'center' }}>
          <p style={{ color: '#475569', fontSize: '0.75rem' }}>
            © {new Date().getFullYear()} Rentar Departamento. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Property Card ───
function PropertyCard({ property }) {
  const [fav, setFav] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('rentar_favs') || '[]');
    setFav(favs.includes(property.id));
  }, [property.id]);

  const toggleFav = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const favs = JSON.parse(localStorage.getItem('rentar_favs') || '[]');
    const updated = fav ? favs.filter((id) => id !== property.id) : [...favs, property.id];
    localStorage.setItem('rentar_favs', JSON.stringify(updated));
    setFav(!fav);
  };

  const currSymbol = property.currency === 'USD' ? '$' : 'S/';
  const typeLabel = { APARTMENT: 'Depto', HOUSE: 'Casa', ROOM: 'Hab.' }[property.type] || property.type;

  return (
    <Link href={`/propiedad/${property.id}`} style={{ textDecoration: 'none' }}>
      <div style={{
        background: 'rgba(30,41,59,0.6)',
        borderRadius: '0.75rem',
        border: '1px solid rgba(148,163,184,0.1)',
        overflow: 'hidden',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        cursor: 'pointer',
      }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
      >
        {/* Image */}
        <div style={{ position: 'relative', height: '200px', background: '#1e293b' }}>
          {property.images?.[0] ? (
            <img src={property.images[0].url} alt={property.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', fontSize: '2.5rem' }}>🏠</div>
          )}
          {/* Badges */}
          <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', display: 'flex', gap: '0.375rem' }}>
            <span style={{ padding: '0.25rem 0.625rem', borderRadius: '0.375rem', background: 'rgba(15,23,42,0.75)', backdropFilter: 'blur(4px)', color: '#38bdf8', fontSize: '0.6875rem', fontWeight: 600 }}>
              {typeLabel}
            </span>
          </div>
          {/* Fav button */}
          <button
            onClick={toggleFav}
            style={{
              position: 'absolute', top: '0.75rem', right: '0.75rem',
              width: '32px', height: '32px', borderRadius: '50%',
              background: 'rgba(15,23,42,0.75)', backdropFilter: 'blur(4px)',
              border: 'none', cursor: 'pointer', fontSize: '1rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'transform 0.2s',
            }}
          >
            {fav ? '❤️' : '🤍'}
          </button>
        </div>

        {/* Info */}
        <div style={{ padding: '1rem' }}>
          <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#f8fafc', marginBottom: '0.375rem', lineHeight: 1.3 }}>{property.title}</h3>
          <p style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.75rem' }}>📍 {property.zone}, {property.city}</p>

          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>🛏️ {property.bedrooms}</span>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>🚿 {property.bathrooms}</span>
            {property.area && <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>📐 {property.area}m²</span>}
            {property.parking && <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>🅿️</span>}
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 700, background: 'linear-gradient(135deg, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {currSymbol}{property.price.toLocaleString()}
            </span>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>/mes</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── Home Page ───
export default function HomePage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [zone, setZone] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [bedrooms, setBedrooms] = useState('');

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (type) params.set('type', type);
      if (zone) params.set('zone', zone);
      if (minPrice) params.set('minPrice', minPrice);
      if (maxPrice) params.set('maxPrice', maxPrice);
      if (bedrooms) params.set('bedrooms', bedrooms);

      const res = await fetch(`/api/public/properties?${params}`);
      const data = await res.json();
      setProperties(data.properties || []);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, [search, type, zone, minPrice, maxPrice, bedrooms]);

  useEffect(() => {
    const timer = setTimeout(fetchProperties, 300);
    return () => clearTimeout(timer);
  }, [fetchProperties]);

  return (
    <div>
      <Navbar />

      {/* Hero */}
      <section style={{
        position: 'relative',
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '6rem 1.5rem 4rem',
        background: 'radial-gradient(ellipse at 50% 50%, rgba(56,189,248,0.08) 0%, transparent 60%)',
        overflow: 'hidden',
      }}>
        {/* Animated bg */}
        <div style={{
          position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%',
          background: 'radial-gradient(circle at 25% 25%, rgba(56,189,248,0.05) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(129,140,248,0.05) 0%, transparent 50%)',
          animation: 'float 20s infinite alternate',
        }} />

        <div style={{ position: 'relative', maxWidth: '700px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '9999px', background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)', marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '0.8125rem', color: '#38bdf8', fontWeight: 500 }}>🏠 Plataforma de Alquileres en Lima</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.25rem', letterSpacing: '-0.03em' }}>
            Encuentra tu{' '}
            <span style={{ background: 'linear-gradient(135deg, #38bdf8, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              hogar ideal
            </span>
          </h1>

          <p style={{ fontSize: '1.125rem', color: '#94a3b8', maxWidth: '550px', margin: '0 auto 2.5rem', lineHeight: 1.6 }}>
            Explora departamentos, casas y habitaciones disponibles. Contacta directamente por WhatsApp.
          </p>
        </div>

        <style>{`
          @keyframes float {
            0% { transform: translateY(0) rotate(0deg); }
            100% { transform: translateY(-30px) rotate(3deg); }
          }
        `}</style>
      </section>

      {/* Search & Filters */}
      <section style={{ maxWidth: '1200px', margin: '-3rem auto 0', padding: '0 1.5rem', position: 'relative', zIndex: 10 }}>
        <div style={{
          background: 'rgba(30,41,59,0.8)',
          backdropFilter: 'blur(16px)',
          borderRadius: '1rem',
          border: '1px solid rgba(148,163,184,0.1)',
          padding: '1.5rem',
          boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem' }}>
            <div style={{ gridColumn: 'span 2' }}>
              <input
                placeholder="🔍 Buscar por zona, título..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: '100%', padding: '0.75rem 1rem', borderRadius: '0.5rem',
                  border: '1px solid rgba(148,163,184,0.15)', background: 'rgba(15,23,42,0.6)',
                  color: '#f8fafc', fontSize: '0.9375rem', outline: 'none', boxSizing: 'border-box',
                }}
              />
            </div>
            <select value={type} onChange={(e) => setType(e.target.value)} style={{
              padding: '0.75rem', borderRadius: '0.5rem',
              border: '1px solid rgba(148,163,184,0.15)', background: 'rgba(15,23,42,0.6)',
              color: '#94a3b8', fontSize: '0.875rem', outline: 'none',
            }}>
              <option value="">Tipo</option>
              <option value="APARTMENT">Departamento</option>
              <option value="HOUSE">Casa</option>
              <option value="ROOM">Habitación</option>
            </select>
            <select value={bedrooms} onChange={(e) => setBedrooms(e.target.value)} style={{
              padding: '0.75rem', borderRadius: '0.5rem',
              border: '1px solid rgba(148,163,184,0.15)', background: 'rgba(15,23,42,0.6)',
              color: '#94a3b8', fontSize: '0.875rem', outline: 'none',
            }}>
              <option value="">Dormitorios</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
            </select>
            <input placeholder="Min S/" type="number" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} style={{
              padding: '0.75rem', borderRadius: '0.5rem',
              border: '1px solid rgba(148,163,184,0.15)', background: 'rgba(15,23,42,0.6)',
              color: '#f8fafc', fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box',
            }} />
            <input placeholder="Max S/" type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} style={{
              padding: '0.75rem', borderRadius: '0.5rem',
              border: '1px solid rgba(148,163,184,0.15)', background: 'rgba(15,23,42,0.6)',
              color: '#f8fafc', fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box',
            }} />
          </div>
        </div>
      </section>

      {/* Listings */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc' }}>
            Propiedades Disponibles
          </h2>
          <span style={{ color: '#64748b', fontSize: '0.875rem' }}>{properties.length} resultados</span>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: '#64748b' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⏳</div>
            Cargando propiedades...
          </div>
        ) : properties.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: '#64748b' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔍</div>
            No se encontraron propiedades. Intenta con otros filtros.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
