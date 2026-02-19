import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser, requireAuth } from '@/lib/auth';
import { sanitizeObject } from '@/lib/sanitize';

export async function GET(request) {
    const user = await getAuthUser();
    const authError = requireAuth(user);
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const { searchParams } = new URL(request.url);
        const search = searchParams.get('search') || '';
        const status = searchParams.get('status') || '';

        const where = {
            ...(search && {
                OR: [
                    { title: { contains: search } },
                    { zone: { contains: search } },
                    { address: { contains: search } },
                ],
            }),
            ...(status && { status }),
        };

        const properties = await prisma.property.findMany({
            where,
            include: { images: { orderBy: { order: 'asc' } }, _count: { select: { leads: true } } },
            orderBy: { createdAt: 'desc' },
        });

        return NextResponse.json({ properties });
    } catch (error) {
        console.error('Properties list error:', error);
        return NextResponse.json({ error: 'Error al obtener propiedades' }, { status: 500 });
    }
}

export async function POST(request) {
    const user = await getAuthUser();
    const authError = requireAuth(user);
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const body = await request.json();
        const sanitized = sanitizeObject(body);

        const { images, ...propertyData } = sanitized;

        const property = await prisma.property.create({
            data: {
                ...propertyData,
                price: parseFloat(propertyData.price) || 0,
                maintenance: propertyData.maintenance ? parseFloat(propertyData.maintenance) : null,
                deposit: propertyData.deposit ? parseFloat(propertyData.deposit) : null,
                bedrooms: parseInt(propertyData.bedrooms) || 1,
                bathrooms: parseInt(propertyData.bathrooms) || 1,
                area: propertyData.area ? parseFloat(propertyData.area) : null,
                parking: Boolean(propertyData.parking),
                pets: Boolean(propertyData.pets),
                furnished: Boolean(propertyData.furnished),
                addressVisible: propertyData.addressVisible !== false,
                latitude: propertyData.latitude ? parseFloat(propertyData.latitude) : null,
                longitude: propertyData.longitude ? parseFloat(propertyData.longitude) : null,
                availableFrom: propertyData.availableFrom ? new Date(propertyData.availableFrom) : null,
                availableTo: propertyData.availableTo ? new Date(propertyData.availableTo) : null,
                ...(images?.length && {
                    images: {
                        create: images.map((url, i) => ({ url, order: i })),
                    },
                }),
            },
            include: { images: true },
        });

        return NextResponse.json({ property }, { status: 201 });
    } catch (error) {
        console.error('Create property error:', error);
        return NextResponse.json({ error: 'Error al crear propiedad' }, { status: 500 });
    }
}
