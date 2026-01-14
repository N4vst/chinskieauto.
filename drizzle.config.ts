import type { Config } from 'drizzle-kit';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });

/**
 * Drizzle Kit configuration for ChińskieAuto.pl
 * 
 * Manages database migrations and schema introspection.
 * Run: npm run db:generate to create migrations
 * Run: npm run db:migrate to apply migrations
 */
export default {
    schema: './src/db/schema.ts',
    out: './drizzle',
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL!,
    },
    verbose: true,
    strict: true,
} satisfies Config;
