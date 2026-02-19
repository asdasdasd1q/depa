import Link from 'next/link';

export const metadata = {
    title: 'Términos y Condiciones | Rentar Departamento',
    description: 'Términos y condiciones de uso de la plataforma Rentar Departamento.',
};

export default function TerminosPage() {
    return (
        <div style={{ background: '#0f172a', minHeight: '100vh' }}>
            <div style={{ background: 'rgba(15,23,42,0.95)', borderBottom: '1px solid rgba(148,163,184,0.1)', padding: '1rem 1.5rem' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Link href="/" style={{ color: '#38bdf8', fontSize: '0.875rem', fontWeight: 500 }}>← Volver</Link>
                    <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.125rem' }}>🏢</span>
                        <span style={{ fontSize: '1rem', fontWeight: 700, background: 'linear-gradient(135deg, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Rentar</span>
                    </Link>
                </div>
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem 1.5rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#f8fafc', marginBottom: '2rem' }}>Términos y Condiciones</h1>

                <div style={{ color: '#94a3b8', lineHeight: 1.8, fontSize: '0.9375rem' }}>
                    <h2 style={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.75rem' }}>1. Uso de la Plataforma</h2>
                    <p style={{ marginBottom: '1rem' }}>
                        Rentar Departamento es una plataforma informativa para la publicación y búsqueda de propiedades en alquiler.
                        La plataforma no procesa pagos, no cobra comisiones ni actúa como intermediario financiero. Su función es
                        facilitar el contacto entre propietarios y potenciales inquilinos.
                    </p>

                    <h2 style={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.75rem' }}>2. Publicación de Propiedades</h2>
                    <p style={{ marginBottom: '1rem' }}>
                        Los propietarios son responsables de la veracidad y precisión de la información publicada sobre sus propiedades,
                        incluyendo precios, características, fotografías y disponibilidad. Rentar Departamento no se hace responsable
                        de la exactitud de esta información.
                    </p>

                    <h2 style={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.75rem' }}>3. Contacto y Negociación</h2>
                    <p style={{ marginBottom: '1rem' }}>
                        Toda negociación, acuerdo de alquiler y firma de contrato se realiza directamente entre las partes interesadas.
                        Rentar Departamento no interviene en ningún acuerdo comercial ni garantiza el resultado de las negociaciones.
                    </p>

                    <h2 style={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.75rem' }}>4. Responsabilidad</h2>
                    <p style={{ marginBottom: '1rem' }}>
                        Rentar Departamento no se responsabiliza por daños directos o indirectos derivados del uso de la plataforma,
                        incluyendo pero no limitado a pérdidas económicas, daños a la propiedad o disputas entre usuarios.
                    </p>

                    <h2 style={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.75rem' }}>5. Modificaciones</h2>
                    <p style={{ marginBottom: '1rem' }}>
                        Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios serán efectivos
                        inmediatamente después de su publicación en esta página.
                    </p>

                    <p style={{ marginTop: '2rem', color: '#64748b', fontSize: '0.8125rem' }}>
                        Última actualización: Febrero 2026
                    </p>
                </div>
            </div>
        </div>
    );
}
