import { NextResponse } from 'next/server';
import { db } from '@/db';
import { cars } from '@/db/schema';
import { eq, and, gte, lte, inArray, desc, asc } from 'drizzle-orm';

/**
 * GET /api/cars
 * 
 * Fetch all cars with optional filters:
 * - brand: Filter by brand (comma-separated for multiple)
 * - driveType: Filter by drive type (BEV, PHEV, HEV, ICE, ICE+LPG)
 * - minPrice: Minimum price in PLN
 * - maxPrice: Maximum price in PLN
 * - segment: Filter by segment (SUV, Sedan, Kombi, etc.)
 * - sortBy: Sort field (price, power, range, acceleration)
 * - sortOrder: Sort direction (asc, desc)
 * - limit: Number of results (default: 100)
 * - offset: Pagination offset (default: 0)
 * 
 * Example: /api/cars?driveType=BEV&maxPrice=150000&sortBy=price&sortOrder=asc
 */
export async function GET(request: Request): Promise<NextResponse> {
    try {
        const { searchParams } = new URL(request.url);

        // Parse filters
        const brandParam = searchParams.get('brand');
        const driveTypeParam = searchParams.get('driveType');
        const minPriceParam = searchParams.get('minPrice');
        const maxPriceParam = searchParams.get('maxPrice');
        const segmentParam = searchParams.get('segment');
        const sortByParam = searchParams.get('sortBy') || 'price';
        const sortOrderParam = searchParams.get('sortOrder') || 'asc';
        const limitParam = searchParams.get('limit') || '100';
        const offsetParam = searchParams.get('offset') || '0';

        // Build query conditions
        const conditions = [];

        if (brandParam) {
            const brands = brandParam.split(',');
            conditions.push(inArray(cars.brand, brands));
        }

        if (driveTypeParam) {
            conditions.push(eq(cars.driveType, driveTypeParam));
        }

        if (minPriceParam) {
            const minPrice = parseInt(minPriceParam, 10);
            if (!isNaN(minPrice)) {
                conditions.push(gte(cars.pricePln, minPrice));
            }
        }

        if (maxPriceParam) {
            const maxPrice = parseInt(maxPriceParam, 10);
            if (!isNaN(maxPrice)) {
                conditions.push(lte(cars.pricePln, maxPrice));
            }
        }

        if (segmentParam) {
            conditions.push(eq(cars.segment, segmentParam));
        }

        // Determine sort column
        const sortColumnMap: Record<string, any> = {
            price: cars.pricePln,
            power: cars.powerHp,
            range: cars.rangeKm,
            acceleration: cars.acceleration0To100,
        };

        const sortColumn = sortColumnMap[sortByParam] || cars.pricePln;
        const sortFn = sortOrderParam === 'desc' ? desc : asc;

        // Execute query
        const limit = parseInt(limitParam, 10);
        const offset = parseInt(offsetParam, 10);

        const results = await db
            .select()
            .from(cars)
            .where(conditions.length > 0 ? and(...conditions) : undefined)
            .orderBy(sortFn(sortColumn))
            .limit(limit)
            .offset(offset);

        // Get total count for pagination
        const totalCountResults = await db
            .select()
            .from(cars)
            .where(conditions.length > 0 ? and(...conditions) : undefined);

        return NextResponse.json({
            data: results,
            meta: {
                total: totalCountResults.length,
                limit,
                offset,
                hasMore: offset + limit < totalCountResults.length,
            },
        });
    } catch (error) {
        console.error('Error fetching cars:', error);
        return NextResponse.json(
            { error: 'Failed to fetch cars' },
            { status: 500 },
        );
    }
}
