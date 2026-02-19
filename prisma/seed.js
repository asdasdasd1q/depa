const { PrismaClient } = require('.prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const bcrypt = require('bcryptjs');

const adapter = new PrismaBetterSqlite3({ url: 'file:./dev.db' });
const prisma = new PrismaClient({ adapter });

async function seed() {
    console.log('🌱 Seeding database...');

    const adminPass = await bcrypt.hash('admin123', 10);
    const editorPass = await bcrypt.hash('editor123', 10);

    const admin = await prisma.user.create({
        data: { email: 'admin@rentar.com', password: adminPass, name: 'Admin Principal', role: 'ADMIN' },
    });
    const editor = await prisma.user.create({
        data: { email: 'editor@rentar.com', password: editorPass, name: 'Editor Demo', role: 'EDITOR' },
    });
    console.log(`✅ Users: ${admin.email}, ${editor.email}`);

    const properties = [
        { title: 'Departamento Moderno en Miraflores', address: 'Av. Larco 1025, Miraflores', zone: 'Miraflores', city: 'Lima', price: 2500, currency: 'PEN', maintenance: 200, deposit: 5000, description: 'Hermoso departamento moderno de 2 dormitorios con vista al parque. Cocina equipada, edificio con ascensor y estacionamiento.', rules: 'No fumar. Horario de silencio después de las 10pm.', services: 'Agua, luz, internet incluido.', type: 'APARTMENT', bedrooms: 2, bathrooms: 1, area: 85, floor: '5to piso', parking: true, pets: false, furnished: true, status: 'AVAILABLE', images: { create: [{ url: '/uploads/prop1-1.jpg', order: 0 }] } },
        { title: 'Suite Ejecutiva en San Isidro', address: 'Calle Las Begonias 450, San Isidro', zone: 'San Isidro', city: 'Lima', price: 1200, currency: 'USD', maintenance: 150, deposit: 2400, description: 'Suite ejecutiva ideal para profesionales. Ubicación privilegiada en zona financiera.', rules: 'Contrato mínimo 6 meses.', services: 'Todos los servicios incluidos.', type: 'APARTMENT', bedrooms: 1, bathrooms: 1, area: 55, floor: '12vo piso', parking: true, pets: false, furnished: true, status: 'AVAILABLE', images: { create: [{ url: '/uploads/prop2-1.jpg', order: 0 }] } },
        { title: 'Casa Familiar en Surco', address: 'Jr. Monte de los Olivos 340, Surco', zone: 'Santiago de Surco', city: 'Lima', price: 4200, currency: 'PEN', maintenance: 0, deposit: 8400, description: 'Amplia casa de 3 pisos con jardín y terraza. 4 dormitorios, sala de estar, comedor independiente.', rules: 'Se aceptan mascotas con depósito adicional.', services: 'Agua y luz por cuenta del inquilino.', type: 'HOUSE', bedrooms: 4, bathrooms: 3, area: 200, floor: '3 pisos', parking: true, pets: true, furnished: false, status: 'AVAILABLE', images: { create: [{ url: '/uploads/prop3-1.jpg', order: 0 }] } },
        { title: 'Habitación en Barranco', address: 'Av. Grau 520, Barranco', zone: 'Barranco', city: 'Lima', price: 950, currency: 'PEN', maintenance: 0, deposit: 950, description: 'Habitación amoblada en casa compartida en el bohemio barrio de Barranco.', rules: 'No fiestas. Limpieza compartida.', services: 'Agua, luz e internet incluidos.', type: 'ROOM', bedrooms: 1, bathrooms: 1, area: 18, parking: false, pets: false, furnished: true, status: 'AVAILABLE', images: { create: [{ url: '/uploads/prop4-1.jpg', order: 0 }] } },
        { title: 'Penthouse con Terraza en Lince', address: 'Av. Arequipa 2800, Lince', zone: 'Lince', city: 'Lima', price: 3800, currency: 'PEN', maintenance: 350, deposit: 7600, description: 'Espectacular penthouse con terraza de 40m². Vista panorámica. 3 dormitorios, cocina de diseño.', rules: 'No se permiten modificaciones estructurales.', services: 'Agua y mantenimiento incluidos.', type: 'APARTMENT', bedrooms: 3, bathrooms: 2, area: 140, floor: '15vo piso', parking: true, pets: true, furnished: false, status: 'RESERVED', images: { create: [{ url: '/uploads/prop5-1.jpg', order: 0 }] } },
        { title: 'Mini Departamento en Jesús María', address: 'Jr. Huáscar 1200, Jesús María', zone: 'Jesús María', city: 'Lima', price: 1400, currency: 'PEN', maintenance: 120, deposit: 2800, description: 'Acogedor mini departamento ideal para parejas. Cerca de Campo de Marte.', rules: 'No mascotas. No fumar.', services: 'Agua incluida.', type: 'APARTMENT', bedrooms: 1, bathrooms: 1, area: 42, floor: '3er piso', parking: false, pets: false, furnished: true, status: 'RENTED', images: { create: [{ url: '/uploads/prop6-1.jpg', order: 0 }] } },
    ];

    for (const prop of properties) { await prisma.property.create({ data: prop }); }
    console.log(`✅ ${properties.length} properties`);

    const leads = [
        { name: 'Carlos Mendoza', phone: '999111222', email: 'carlos@email.com', message: 'Me interesa el depa en Miraflores.', propertyId: 1, status: 'NEW' },
        { name: 'María García', phone: '999333444', email: 'maria@email.com', message: 'Info sobre el penthouse.', propertyId: 5, status: 'CONTACTED' },
        { name: 'José López', phone: '999555666', email: 'jose@email.com', message: '¿Aceptan mascota pequeña?', propertyId: 3, status: 'VISITED' },
        { name: 'Ana Torres', phone: '999777888', email: 'ana@email.com', message: 'Busco habitación por 3 meses.', propertyId: 4, status: 'NEW' },
        { name: 'Pedro Sánchez', phone: '999999000', email: 'pedro@email.com', message: 'Interesado en la suite.', propertyId: 2, status: 'CONTACTED' },
        { name: 'Lucia Ramírez', phone: '998111333', email: 'lucia@email.com', message: '¿Costo total mensual?', propertyId: 1, status: 'NEW' },
        { name: 'Roberto Díaz', phone: '998444555', email: 'roberto@email.com', message: 'Necesito estacionamiento.', propertyId: 5, status: 'DISCARDED', notes: 'No le convino la ubicación.' },
        { name: 'Carmen Flores', phone: '998666777', email: 'carmen@email.com', message: 'Me interesa para enero.', propertyId: 6, status: 'CLOSED', notes: 'Firmó contrato.' },
        { name: 'Fernando Castillo', phone: '997111222', email: 'fernando@email.com', message: 'Busco casa para familia.', propertyId: 3, status: 'NEW' },
        { name: 'Isabel Morales', phone: '997333444', email: 'isabel@email.com', message: '¿Más opciones en Barranco?', status: 'NEW' },
    ];

    for (const lead of leads) { await prisma.lead.create({ data: lead }); }
    console.log(`✅ ${leads.length} leads`);

    await prisma.contract.create({
        data: { propertyId: 6, tenantName: 'Carmen Flores', tenantEmail: 'carmen@email.com', tenantPhone: '998666777', startDate: new Date('2025-01-15'), endDate: new Date('2026-01-14'), amount: 1400, currency: 'PEN', deposit: 2800, notes: 'Contrato por 12 meses.' },
    });
    console.log('✅ 1 contract');
    console.log('🎉 Seed complete!');
}

seed().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
