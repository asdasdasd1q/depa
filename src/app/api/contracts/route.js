import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser, requireAuth } from '@/lib/auth';
import { sanitizeObject } from '@/lib/sanitize';

export async function GET() {
    const user = await getAuthUser();
    const authError = requireAuth(user);
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const contracts = await prisma.contract.findMany({
            include: { property: { select: { id: true, title: true } } },
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json({ contracts });
    } catch (error) {
        return NextResponse.json({ error: 'Error al obtener contratos' }, { status: 500 });
    }
}

export async function POST(request) {
    const user = await getAuthUser();
    const authError = requireAuth(user);
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const body = await request.json();
        const sanitized = sanitizeObject(body);

        const contract = await prisma.contract.create({
            data: {
                propertyId: parseInt(sanitized.propertyId),
                tenantName: sanitized.tenantName,
                tenantEmail: sanitized.tenantEmail || '',
                tenantPhone: sanitized.tenantPhone || '',
                startDate: new Date(sanitized.startDate),
                endDate: sanitized.endDate ? new Date(sanitized.endDate) : null,
                amount: parseFloat(sanitized.amount),
                currency: sanitized.currency || 'PEN',
                deposit: sanitized.deposit ? parseFloat(sanitized.deposit) : null,
                documentUrl: sanitized.documentUrl || null,
                notes: sanitized.notes || '',
            },
            include: { property: { select: { id: true, title: true } } },
        });

        return NextResponse.json({ contract }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Error al crear contrato' }, { status: 500 });
    }
}
