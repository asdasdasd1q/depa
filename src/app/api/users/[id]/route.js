import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser, requireAuth, hashPassword } from '@/lib/auth';
import { sanitizeObject } from '@/lib/sanitize';

export async function GET(request, { params }) {
    const user = await getAuthUser();
    const authError = requireAuth(user, 'ADMIN');
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const { id } = await params;
        const targetUser = await prisma.user.findUnique({
            where: { id: parseInt(id) },
            select: { id: true, email: true, name: true, role: true, createdAt: true },
        });

        if (!targetUser) {
            return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });
        }
        return NextResponse.json({ user: targetUser });
    } catch (error) {
        return NextResponse.json({ error: 'Error al obtener usuario' }, { status: 500 });
    }
}

export async function PUT(request, { params }) {
    const user = await getAuthUser();
    const authError = requireAuth(user, 'ADMIN');
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const { id } = await params;
        const body = await request.json();
        const sanitized = sanitizeObject(body);

        const updateData = {};
        if (sanitized.name) updateData.name = sanitized.name;
        if (sanitized.email) updateData.email = sanitized.email;
        if (sanitized.role) updateData.role = sanitized.role;
        if (sanitized.password) updateData.password = await hashPassword(sanitized.password);

        const updated = await prisma.user.update({
            where: { id: parseInt(id) },
            data: updateData,
            select: { id: true, email: true, name: true, role: true, createdAt: true },
        });

        return NextResponse.json({ user: updated });
    } catch (error) {
        return NextResponse.json({ error: 'Error al actualizar usuario' }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    const user = await getAuthUser();
    const authError = requireAuth(user, 'ADMIN');
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const { id } = await params;
        if (parseInt(id) === user.id) {
            return NextResponse.json({ error: 'No puedes eliminar tu propia cuenta' }, { status: 400 });
        }
        await prisma.user.delete({ where: { id: parseInt(id) } });
        return NextResponse.json({ message: 'Usuario eliminado' });
    } catch (error) {
        return NextResponse.json({ error: 'Error al eliminar usuario' }, { status: 500 });
    }
}
