import './globals.css';

export const metadata = {
  title: 'Rentar Departamento | Encuentra tu hogar ideal',
  description: 'Plataforma de alquileres de departamentos, casas y habitaciones en Lima, Perú. Busca, filtra y contacta directamente.',
  keywords: 'alquiler, departamento, casa, habitación, Lima, Perú, rentar',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
