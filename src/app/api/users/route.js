import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser, requireAuth, hashPassword } from '@/lib/auth';
import { sanitizeObject } from '@/lib/sanitize';

export async function GET() {
    const user = await getAuthUser();
    const authError = requireAuth(user, 'ADMIN');
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const users = await prisma.user.findMany({
            select: { id: true, email: true, name: true, role: true, createdAt: true },
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json({ users });
    } catch (error) {
        return NextResponse.json({ error: 'Error al obtener usuarios' }, { status: 500 });
    }
}

export async function POST(request) {
    const user = await getAuthUser();
    const authError = requireAuth(user, 'ADMIN');
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const body = await request.json();
        const sanitized = sanitizeObject(body);

        if (!sanitized.email || !sanitized.password || !sanitized.name) {
            return NextResponse.json({ error: 'Email, contraseña y nombre son requeridos' }, { status: 400 });
        }

        const existing = await prisma.user.findUnique({ where: { email: sanitized.email } });
        if (existing) {
            return NextResponse.json({ error: 'El email ya está registrado' }, { status: 400 });
        }

        const hashedPassword = await hashPassword(sanitized.password);

        const newUser = await prisma.user.create({
            data: {
                email: sanitized.email,
                password: hashedPassword,
                name: sanitized.name,
                role: sanitized.role || 'EDITOR',
            },
            select: { id: true, email: true, name: true, role: true, createdAt: true },
        });

        return NextResponse.json({ user: newUser }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Error al crear usuario' }, { status: 500 });
    }
}
