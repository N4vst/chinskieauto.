/**
 * Import types from database schema
 */
import type { Car, DriveType, Segment, Brand } from '@/db/schema';

/**
 * Car type from database schema
 * Re-exported for use in components
 */
export type { Car, DriveType, Segment, Brand };

/**
 * API response types
 */

export interface CarsListResponse {
    data: Car[];
    meta: {
        total: number;
        limit: number;
        offset: number;
        hasMore: boolean;
    };
}

export interface CompareResponse {
    data: Car[];
    meta: {
        count: number;
    };
}

/**
 * Filter types for car listing
 */
export interface CarFilters {
    brand?: string[]; // Array of brands
    driveType?: DriveType;
    minPrice?: number;
    maxPrice?: number;
    segment?: Segment;
    sortBy?: 'price' | 'power' | 'range' | 'acceleration';
    sortOrder?: 'asc' | 'desc';
    limit?: number;
    offset?: number;
}
