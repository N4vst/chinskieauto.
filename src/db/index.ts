import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

/**
 * Database connection configuration for ChińskieAuto.pl
 * 
 * Uses Supabase PostgreSQL with postgres.js driver
 * for optimal performance with Drizzle ORM.
 * 
 * NOTE: Connection is lazily initialized on first access
 * to prevent build-time errors on Vercel.
 */

let client: ReturnType<typeof postgres> | null = null;
let dbInstance: ReturnType<typeof drizzle> | null = null;

/**
 * Get or create PostgreSQL client connection
 * 
 * Max connections limited to 1 for serverless environments (Vercel)
 * to prevent connection pool exhaustion.
 */
function getClient() {
    if (!client) {
        if (!process.env.DATABASE_URL) {
            throw new Error(
                'DATABASE_URL environment variable is not set. ' +
                'Please add it to your .env.local file or Vercel environment variables.',
            );
        }

        client = postgres(process.env.DATABASE_URL, {
            max: 1,
            idle_timeout: 20,
            connect_timeout: 10,
        });
    }
    return client;
}

/**
 * Drizzle ORM instance
 * 
 * Provides type-safe database queries with schema validation.
 * Import this in your API routes and server components.
 * 
 * Connection is lazily initialized on first access.
 */
export const db = new Proxy({} as ReturnType<typeof drizzle>, {
    get(target, prop) {
        if (!dbInstance) {
            dbInstance = drizzle(getClient(), { schema });
        }
        return (dbInstance as any)[prop];
    }
});

/**
 * Type-safe schema exports for queries
 */
export { schema };
