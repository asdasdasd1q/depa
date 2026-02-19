import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const search = searchParams.get('search') || '';
        const type = searchParams.get('type') || '';
        const zone = searchParams.get('zone') || '';
        const minPrice = parseFloat(searchParams.get('minPrice')) || 0;
        const maxPrice = parseFloat(searchParams.get('maxPrice')) || 999999;
        const bedrooms = parseInt(searchParams.get('bedrooms')) || 0;
        const page = parseInt(searchParams.get('page')) || 1;
        const limit = parseInt(searchParams.get('limit')) || 12;

        const where = {
            status: 'AVAILABLE',
            price: { gte: minPrice, lte: maxPrice },
            ...(search && {
                OR: [
                    { title: { contains: search } },
                    { zone: { contains: search } },
                    { city: { contains: search } },
                    { description: { contains: search } },
                ],
            }),
            ...(type && { type }),
            ...(zone && { zone: { contains: zone } }),
            ...(bedrooms > 0 && { bedrooms: { gte: bedrooms } }),
        };

        const [properties, total] = await Promise.all([
            prisma.property.findMany({
                where,
                include: { images: { orderBy: { order: 'asc' } } },
                orderBy: { createdAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            prisma.property.count({ where }),
        ]);

        return NextResponse.json({
            properties,
            pagination: { page, limit, total, pages: Math.ceil(total / limit) },
        });
    } catch (error) {
        console.error('Public properties error:', error);
        return NextResponse.json({ error: 'Error al obtener propiedades' }, { status: 500 });
    }
}
