import Link from 'next/link';

export const metadata = {
    title: 'Política de Privacidad | Rentar Departamento',
    description: 'Política de privacidad y manejo de datos personales de Rentar Departamento.',
};

export default function PrivacidadPage() {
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
                <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#f8fafc', marginBottom: '2rem' }}>Política de Privacidad</h1>

                <div style={{ color: '#94a3b8', lineHeight: 1.8, fontSize: '0.9375rem' }}>
                    <h2 style={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.75rem' }}>1. Datos que Recopilamos</h2>
                    <p style={{ marginBottom: '1rem' }}>
                        Cuando utilizas nuestra plataforma, podemos recopilar los siguientes datos personales: nombre, dirección de
                        correo electrónico, número de teléfono y mensajes enviados a través de los formularios de contacto.
                    </p>

                    <h2 style={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.75rem' }}>2. Uso de los Datos</h2>
                    <p style={{ marginBottom: '1rem' }}>
                        Los datos recopilados se utilizan exclusivamente para facilitar el contacto entre propietarios e interesados
                        en las propiedades publicadas. No vendemos, alquilamos ni compartimos información personal con terceros
                        para fines comerciales.
                    </p>

                    <h2 style={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.75rem' }}>3. Almacenamiento y Seguridad</h2>
                    <p style={{ marginBottom: '1rem' }}>
                        Los datos se almacenan de forma segura en nuestros servidores. Implementamos medidas de seguridad técnicas
                        y organizativas para proteger la información personal contra acceso no autorizado, pérdida o alteración.
                    </p>

                    <h2 style={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.75rem' }}>4. Tus Derechos</h2>
                    <p style={{ marginBottom: '1rem' }}>
                        Tienes derecho a acceder, rectificar o eliminar tus datos personales en cualquier momento. Para ejercer
                        estos derechos, puedes contactarnos a través de nuestros canales de comunicación.
                    </p>

                    <h2 style={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.75rem' }}>5. Cookies</h2>
                    <p style={{ marginBottom: '1rem' }}>
                        Utilizamos cookies esenciales para el funcionamiento de la plataforma (autenticación de administradores).
                        No utilizamos cookies de seguimiento ni publicidad.
                    </p>

                    <p style={{ marginTop: '2rem', color: '#64748b', fontSize: '0.8125rem' }}>
                        Última actualización: Febrero 2026
                    </p>
                </div>
            </div>
        </div>
    );
}
