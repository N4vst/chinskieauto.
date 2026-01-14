import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

/**
 * Database connection configuration for ChińskieAuto.pl
 * 
 * Uses Supabase PostgreSQL with postgres.js driver
 * for optimal performance with Drizzle ORM.
 */

// Validate environment variable
if (!process.env.DATABASE_URL) {
    throw new Error(
        'DATABASE_URL environment variable is not set. ' +
        'Please add it to your .env.local file.',
    );
}

/**
 * PostgreSQL client connection
 * 
 * Max connections limited to 1 for serverless environments (Vercel)
 * to prevent connection pool exhaustion.
 */
const client = postgres(process.env.DATABASE_URL, {
    max: 1,
    idle_timeout: 20,
    connect_timeout: 10,
});

/**
 * Drizzle ORM instance
 * 
 * Provides type-safe database queries with schema validation.
 * Import this in your API routes and server components.
 */
export const db = drizzle(client, { schema });

/**
 * Type-safe schema exports for queries
 */
export { schema };
