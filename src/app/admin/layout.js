'use client';
import { useState, useEffect, createContext, useContext } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const NAV_ITEMS = [
    { href: '/admin', label: 'Dashboard', icon: '📊' },
    { href: '/admin/propiedades', label: 'Propiedades', icon: '🏠' },
    { href: '/admin/leads', label: 'Leads', icon: '👥' },
    { href: '/admin/contratos', label: 'Contratos', icon: '📄' },
    { href: '/admin/usuarios', label: 'Usuarios', icon: '⚙️', adminOnly: true },
];

export default function AdminLayout({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (pathname === '/admin/login') {
            setLoading(false);
            return;
        }
        fetch('/api/auth/me')
            .then((res) => res.ok ? res.json() : Promise.reject())
            .then((data) => { setUser(data.user); setLoading(false); })
            .catch(() => { router.push('/admin/login'); setLoading(false); });
    }, [pathname, router]);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        setUser(null);
        router.push('/admin/login');
    };

    if (pathname === '/admin/login') {
        return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>;
    }

    if (loading) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#0f172a' }}>
                <div style={{ color: '#94a3b8', fontSize: '1.125rem' }}>Cargando...</div>
            </div>
        );
    }

    if (!user) return null;

    const filteredNav = NAV_ITEMS.filter((item) => !item.adminOnly || user.role === 'ADMIN');

    return (
        <AuthContext.Provider value={{ user, setUser }}>
            <div style={{ display: 'flex', minHeight: '100vh', background: '#0f172a' }}>
                {/* Mobile overlay */}
                {sidebarOpen && (
                    <div
                        onClick={() => setSidebarOpen(false)}
                        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40 }}
                    />
                )}

                {/* Sidebar */}
                <aside
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        bottom: 0,
                        width: '260px',
                        background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
                        borderRight: '1px solid rgba(148,163,184,0.1)',
                        display: 'flex',
                        flexDirection: 'column',
                        zIndex: 50,
                        transform: sidebarOpen ? 'translateX(0)' : (typeof window !== 'undefined' && window.innerWidth < 768 ? 'translateX(-100%)' : 'translateX(0)'),
                        transition: 'transform 0.3s ease',
                    }}
                >
                    <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(148,163,184,0.1)' }}>
                        <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc', letterSpacing: '-0.025em' }}>
                            🏢 <span style={{ background: 'linear-gradient(135deg, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Rentar</span>
                        </h1>
                        <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>Panel de Administración</p>
                    </div>

                    <nav style={{ flex: 1, padding: '1rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                        {filteredNav.map((item) => {
                            const active = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setSidebarOpen(false)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        padding: '0.75rem 1rem',
                                        borderRadius: '0.5rem',
                                        fontSize: '0.875rem',
                                        fontWeight: active ? 600 : 400,
                                        color: active ? '#f8fafc' : '#94a3b8',
                                        background: active ? 'rgba(56,189,248,0.1)' : 'transparent',
                                        textDecoration: 'none',
                                        transition: 'all 0.15s ease',
                                    }}
                                >
                                    <span style={{ fontSize: '1.125rem' }}>{item.icon}</span>
                                    {item.label}
                                    {active && <div style={{ marginLeft: 'auto', width: '6px', height: '6px', borderRadius: '50%', background: '#38bdf8' }} />}
                                </Link>
                            );
                        })}
                    </nav>

                    <div style={{ padding: '1rem', borderTop: '1px solid rgba(148,163,184,0.1)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                            <div style={{
                                width: '36px', height: '36px', borderRadius: '50%',
                                background: 'linear-gradient(135deg, #38bdf8, #818cf8)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: '#fff', fontWeight: 700, fontSize: '0.875rem',
                            }}>
                                {user.name?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <div style={{ fontSize: '0.875rem', color: '#f8fafc', fontWeight: 500 }}>{user.name}</div>
                                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{user.role}</div>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            style={{
                                width: '100%', padding: '0.5rem', borderRadius: '0.375rem',
                                border: '1px solid rgba(248,113,113,0.3)', background: 'rgba(248,113,113,0.1)',
                                color: '#f87171', fontSize: '0.8125rem', cursor: 'pointer',
                                transition: 'all 0.15s ease',
                            }}
                        >
                            Cerrar sesión
                        </button>
                    </div>
                </aside>

                {/* Main content */}
                <div style={{ flex: 1, marginLeft: '260px', minWidth: 0 }}>
                    {/* Top bar for mobile */}
                    <header style={{
                        display: 'none',
                        padding: '1rem',
                        background: '#1e293b',
                        borderBottom: '1px solid rgba(148,163,184,0.1)',
                        position: 'sticky',
                        top: 0,
                        zIndex: 30,
                    }}>
                        <button
                            onClick={() => setSidebarOpen(true)}
                            style={{ background: 'none', border: 'none', color: '#f8fafc', fontSize: '1.5rem', cursor: 'pointer' }}
                        >
                            ☰
                        </button>
                    </header>

                    <main style={{ padding: '2rem' }}>
                        {children}
                    </main>
                </div>

                <style>{`
          @media (max-width: 768px) {
            aside { transform: ${sidebarOpen ? 'translateX(0)' : 'translateX(-100%)'} !important; }
            div[style*="marginLeft: '260px'"] { margin-left: 0 !important; }
            header { display: flex !important; }
          }
        `}</style>
            </div>
        </AuthContext.Provider>
    );
}
