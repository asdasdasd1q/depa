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
        const lead = await prisma.lead.findUnique({
            where: { id: parseInt(id) },
            include: { property: { select: { id: true, title: true } } },
        });

        if (!lead) {
            return NextResponse.json({ error: 'Lead no encontrado' }, { status: 404 });
        }

        return NextResponse.json({ lead });
    } catch (error) {
        return NextResponse.json({ error: 'Error al obtener lead' }, { status: 500 });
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

        const lead = await prisma.lead.update({
            where: { id: parseInt(id) },
            data: sanitized,
            include: { property: { select: { id: true, title: true } } },
        });

        return NextResponse.json({ lead });
    } catch (error) {
        return NextResponse.json({ error: 'Error al actualizar lead' }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    const user = await getAuthUser();
    const authError = requireAuth(user);
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const { id } = await params;
        await prisma.lead.delete({ where: { id: parseInt(id) } });
        return NextResponse.json({ message: 'Lead eliminado' });
    } catch (error) {
        return NextResponse.json({ error: 'Error al eliminar lead' }, { status: 500 });
    }
}
