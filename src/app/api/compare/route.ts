import { NextResponse } from 'next/server';
import { db } from '@/db';
import { cars } from '@/db/schema';
import { inArray } from 'drizzle-orm';

/**
 * GET /api/compare
 * 
 * Compare multiple cars by slugs
 * Query params: slugs (comma-separated)
 * 
 * Example: /api/compare?slugs=mg-zs-hybrid,byd-seal,omoda-5-ev
 */
export async function GET(request: Request): Promise<NextResponse> {
    try {
        const { searchParams } = new URL(request.url);
        const slugsParam = searchParams.get('slugs');

        if (!slugsParam) {
            return NextResponse.json(
                { error: 'Missing slugs parameter' },
                { status: 400 },
            );
        }

        const slugs = slugsParam.split(',').filter(Boolean);

        if (slugs.length < 2) {
            return NextResponse.json(
                { error: 'At least 2 cars required for comparison' },
                { status: 400 },
            );
        }

        if (slugs.length > 4) {
            return NextResponse.json(
                { error: 'Maximum 4 cars allowed for comparison' },
                { status: 400 },
            );
        }

        const results = await db
            .select()
            .from(cars)
            .where(inArray(cars.slug, slugs));

        if (results.length !== slugs.length) {
            return NextResponse.json(
                { error: 'One or more cars not found' },
                { status: 404 },
            );
        }

        // Sort results to match input order
        const orderedResults = slugs
            .map((slug) => results.find((car) => car.slug === slug))
            .filter(Boolean);

        return NextResponse.json({
            data: orderedResults,
            meta: {
                count: orderedResults.length,
            },
        });
    } catch (error) {
        console.error('Error comparing cars:', error);
        return NextResponse.json(
            { error: 'Failed to compare cars' },
            { status: 500 },
        );
    }
}
