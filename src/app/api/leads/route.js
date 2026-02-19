import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser, requireAuth } from '@/lib/auth';
import { sanitizeObject } from '@/lib/sanitize';
import { rateLimit } from '@/lib/rateLimit';

const leadLimiter = rateLimit({ interval: 15 * 60 * 1000, maxRequests: 5 });

export async function GET(request) {
    const user = await getAuthUser();
    const authError = requireAuth(user);
    if (authError) return NextResponse.json({ error: authError.error }, { status: authError.status });

    try {
        const { searchParams } = new URL(request.url);
        const status = searchParams.get('status') || '';
        const search = searchParams.get('search') || '';
        const exportCsv = searchParams.get('export') === 'csv';

        const where = {
            ...(status && { status }),
            ...(search && {
                OR: [
                    { name: { contains: search } },
                    { email: { contains: search } },
                    { phone: { contains: search } },
                ],
            }),
        };

        const leads = await prisma.lead.findMany({
            where,
            include: { property: { select: { id: true, title: true } } },
            orderBy: { createdAt: 'desc' },
        });

        if (exportCsv) {
            const headers = ['Nombre', 'Teléfono', 'Email', 'Mensaje', 'Propiedad', 'Estado', 'Notas', 'Fecha'];
            const rows = leads.map((l) =>
                [l.name, l.phone, l.email, l.message, l.property?.title || '', l.status, l.notes, l.createdAt.toISOString()].map(
                    (v) => `"${String(v).replace(/"/g, '""')}"`
                )
            );
            const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

            return new NextResponse(csv, {
                headers: {
                    'Content-Type': 'text/csv; charset=utf-8',
                    'Content-Disposition': 'attachment; filename="leads.csv"',
                },
            });
        }

        return NextResponse.json({ leads });
    } catch (error) {
        console.error('Leads list error:', error);
        return NextResponse.json({ error: 'Error al obtener leads' }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        // Rate limit for public submissions
        const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
        const { allowed } = leadLimiter(ip);
        if (!allowed) {
            return NextResponse.json({ error: 'Demasiadas solicitudes. Intenta más tarde.' }, { status: 429 });
        }

        const body = await request.json();
        const sanitized = sanitizeObject(body);

        if (!sanitized.name || (!sanitized.phone && !sanitized.email)) {
            return NextResponse.json({ error: 'Nombre y al menos teléfono o email son requeridos' }, { status: 400 });
        }

        const lead = await prisma.lead.create({
            data: {
                name: sanitized.name,
                phone: sanitized.phone || '',
                email: sanitized.email || '',
                message: sanitized.message || '',
                propertyId: sanitized.propertyId ? parseInt(sanitized.propertyId) : null,
                preferredDate: sanitized.preferredDate ? new Date(sanitized.preferredDate) : null,
            },
        });

        return NextResponse.json({ lead }, { status: 201 });
    } catch (error) {
        console.error('Create lead error:', error);
        return NextResponse.json({ error: 'Error al crear lead' }, { status: 500 });
    }
}
