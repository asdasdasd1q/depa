import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request, { params }) {
    try {
        const { id } = await params;
        const property = await prisma.property.findUnique({
            where: { id: parseInt(id) },
            include: { images: { orderBy: { order: 'asc' } } },
        });

        if (!property) {
            return NextResponse.json({ error: 'Propiedad no encontrada' }, { status: 404 });
        }

        return NextResponse.json({ property });
    } catch (error) {
        console.error('Public property detail error:', error);
        return NextResponse.json({ error: 'Error al obtener propiedad' }, { status: 500 });
    }
}
