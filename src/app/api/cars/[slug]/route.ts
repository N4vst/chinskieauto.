import { NextResponse } from 'next/server';
import { db } from '@/db';
import { cars } from '@/db/schema';
import { eq } from 'drizzle-orm';

/**
 * GET /api/cars/[slug]
 * 
 * Fetch a single car by slug
 * Example: /api/cars/mg-zs-hybrid
 */
export async function GET(
    request: Request,
    { params }: { params: Promise<{ slug: string }> },
): Promise<NextResponse> {
    try {
        const { slug } = await params;

        const result = await db
            .select()
            .from(cars)
            .where(eq(cars.slug, slug))
            .limit(1);

        if (result.length === 0) {
            return NextResponse.json({ error: 'Car not found' }, { status: 404 });
        }

        return NextResponse.json(result[0]);
    } catch (error) {
        console.error('Error fetching car:', error);
        return NextResponse.json(
            { error: 'Failed to fetch car' },
            { status: 500 },
        );
    }
}
