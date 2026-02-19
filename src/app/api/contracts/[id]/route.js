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
        const contract = await prisma.contract.findUnique({
            where: { id: parseInt(id) },
            include: { property: { select: { id: true, title: true } } },
        });

        if (!contract) {
            return NextResponse.json({ error: 'Contrato no encontrado' }, { status: 404 });
        }
        return NextResponse.json({ contract });
    } catch (error) {
        return NextResponse.json({ error: 'Error al obtener contrato' }, { status: 500 });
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

        const updateData = { ...sanitized };
        if (updateData.propertyId) updateData.propertyId = parseInt(updateData.propertyId);
        if (updateData.amount) updateData.amount = parseFloat(updateData.amount);
        if (updateData.deposit !== undefined) updateData.deposit = updateData.deposit ? parseFloat(updateData.deposit) : null;
        if (updateData.startDate) updateData.startDate = new Date(updateData.startDate);
        if (updateData.endDate !== undefined) updateData.endDate = updateData.endDate ? new Date(updateData.endDate) : null;

        const contract = await prisma.contract.update({
            where: { id: parseInt(id) },
            data: updateData,
            include: { property: { select: { id: true, title: true } } },
        });

        return NextResponse.json({ contract });
    } catch (error) {
        return NextResponse.json({ error: 'Error al actualizar contrato' }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    const user = await getAuthUser();
    const authError = requireAuth(user);
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const { id } = await params;
        await prisma.contract.delete({ where: { id: parseInt(id) } });
        return NextResponse.json({ message: 'Contrato eliminado' });
    } catch (error) {
        return NextResponse.json({ error: 'Error al eliminar contrato' }, { status: 500 });
    }
}
