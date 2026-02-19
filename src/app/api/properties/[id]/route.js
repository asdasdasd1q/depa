import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser, requireAuth } from '@/lib/auth';
import { sanitizeObject } from '@/lib/sanitize';

export async function GET(request, { params }) {
    const user = await getAuthUser();
    const authError = requireAuth(user);
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const { id } = await params;
        const property = await prisma.property.findUnique({
            where: { id: parseInt(id) },
            include: { images: { orderBy: { order: 'asc' } }, leads: true, contracts: true },
        });

        if (!property) {
            return NextResponse.json({ error: 'Propiedad no encontrada' }, { status: 404 });
        }

        return NextResponse.json({ property });
    } catch (error) {
        console.error('Get property error:', error);
        return NextResponse.json({ error: 'Error al obtener propiedad' }, { status: 500 });
    }
}

export async function PUT(request, { params }) {
    const user = await getAuthUser();
    const authError = requireAuth(user);
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const { id } = await params;
        const body = await request.json();
        const sanitized = sanitizeObject(body);
        const { images, ...propertyData } = sanitized;

        // Update property
        const updateData = { ...propertyData };
        if (updateData.price !== undefined) updateData.price = parseFloat(updateData.price) || 0;
        if (updateData.maintenance !== undefined) updateData.maintenance = updateData.maintenance ? parseFloat(updateData.maintenance) : null;
        if (updateData.deposit !== undefined) updateData.deposit = updateData.deposit ? parseFloat(updateData.deposit) : null;
        if (updateData.bedrooms !== undefined) updateData.bedrooms = parseInt(updateData.bedrooms) || 1;
        if (updateData.bathrooms !== undefined) updateData.bathrooms = parseInt(updateData.bathrooms) || 1;
        if (updateData.area !== undefined) updateData.area = updateData.area ? parseFloat(updateData.area) : null;
        if (updateData.latitude !== undefined) updateData.latitude = updateData.latitude ? parseFloat(updateData.latitude) : null;
        if (updateData.longitude !== undefined) updateData.longitude = updateData.longitude ? parseFloat(updateData.longitude) : null;
        if (updateData.availableFrom !== undefined) updateData.availableFrom = updateData.availableFrom ? new Date(updateData.availableFrom) : null;
        if (updateData.availableTo !== undefined) updateData.availableTo = updateData.availableTo ? new Date(updateData.availableTo) : null;

        const property = await prisma.property.update({
            where: { id: parseInt(id) },
            data: updateData,
            include: { images: { orderBy: { order: 'asc' } } },
        });

        // Update images if provided
        if (images !== undefined) {
            await prisma.propertyImage.deleteMany({ where: { propertyId: parseInt(id) } });
            if (images.length > 0) {
                await prisma.propertyImage.createMany({
                    data: images.map((url, i) => ({ propertyId: parseInt(id), url, order: i })),
                });
            }
        }

        const updated = await prisma.property.findUnique({
            where: { id: parseInt(id) },
            include: { images: { orderBy: { order: 'asc' } } },
        });

        return NextResponse.json({ property: updated });
    } catch (error) {
        console.error('Update property error:', error);
        return NextResponse.json({ error: 'Error al actualizar propiedad' }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    const user = await getAuthUser();
    const authError = requireAuth(user);
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const { id } = await params;
        await prisma.property.delete({ where: { id: parseInt(id) } });
        return NextResponse.json({ message: 'Propiedad eliminada' });
    } catch (error) {
        console.error('Delete property error:', error);
        return NextResponse.json({ error: 'Error al eliminar propiedad' }, { status: 500 });
    }
}
