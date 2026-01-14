import {
  pgTable,
  uuid,
  varchar,
  integer,
  decimal,
  boolean,
  text,
  timestamp,
  jsonb,
} from 'drizzle-orm/pg-core';
import { InferSelectModel, InferInsertModel } from 'drizzle-orm';

/**
 * Cars table - stores Chinese car models available in Poland
 * 
 * Supports filtering by brand, price, drive type, and includes
 * detailed technical specifications for comparison features.
 */
export const cars = pgTable('cars', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: varchar('slug', { length: 100 }).notNull().unique(),
  brand: varchar('brand', { length: 50 }).notNull(),
  model: varchar('model', { length: 100 }).notNull(),
  segment: varchar('segment', { length: 20 }),
  driveType: varchar('drive_type', { length: 10 }).notNull(),
  pricePln: integer('price_pln').notNull(),
  powerHp: integer('power_hp'),
  torqueNm: integer('torque_nm'),
  rangeKm: integer('range_km'),
  batteryKwh: decimal('battery_kwh', { precision: 5, scale: 2 }),
  acceleration0To100: decimal('acceleration_0_100', { precision: 4, scale: 2 }),
  hasLpg: boolean('has_lpg').default(false),
  dealerUrl: text('dealer_url'),
  imageUrl: text('image_url'),
  isFeatured: boolean('is_featured').default(false),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
  // Indexes for performance optimization
  priceIdx: {
    name: 'idx_price',
    columns: [table.pricePln],
  },
  driveTypeIdx: {
    name: 'idx_drive_type',
    columns: [table.driveType],
  },
  brandIdx: {
    name: 'idx_brand',
    columns: [table.brand],
  },
}));

/**
 * Newsletter subscribers table - stores email marketing consent
 * 
 * Includes GDPR compliance fields and JSON preferences for
 * future segmentation (e.g., price alerts, new models).
 */
export const newsletterSubscribers = pgTable('newsletter_subscribers', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  subscribedAt: timestamp('subscribed_at').defaultNow(),
  gdprConsent: boolean('gdpr_consent').default(true).notNull(),
  preferences: jsonb('preferences').$type<{
    priceAlerts?: boolean;
    newModels?: boolean;
    weeklyDigest?: boolean;
  }>(),
});

// TypeScript types for type-safe database operations

/**
 * Type for selecting a car from the database
 * (includes all fields with database-generated defaults)
 */
export type Car = InferSelectModel<typeof cars>;

/**
 * Type for inserting a new car into the database
 * (optional fields: id, createdAt, updatedAt, isFeatured, hasLpg)
 */
export type NewCar = InferInsertModel<typeof cars>;

/**
 * Type for selecting a newsletter subscriber from the database
 */
export type NewsletterSubscriber = InferSelectModel<
  typeof newsletterSubscribers
>;

/**
 * Type for inserting a new newsletter subscriber
 * (optional fields: id, subscribedAt, gdprConsent, preferences)
 */
export type NewNewsletterSubscriber = InferInsertModel<
  typeof newsletterSubscribers
>;

/**
 * Valid drive types for filtering
 * BEV - Battery Electric Vehicle
 * PHEV - Plug-in Hybrid Electric Vehicle
 * HEV - Hybrid Electric Vehicle
 * ICE - Internal Combustion Engine
 * ICE+LPG - ICE with LPG installation
 */
export type DriveType = 'BEV' | 'PHEV' | 'HEV' | 'ICE' | 'ICE+LPG';

/**
 * Valid car segments for categorization
 */
export type Segment = 'SUV' | 'Sedan' | 'Kombi' | 'Hatchback' | 'Coupe';

/**
 * Chinese car brands available in Poland (2026)
 */
export type Brand =
  | 'MG'
  | 'BYD'
  | 'Omoda'
  | 'Jaecoo'
  | 'Maxus'
  | 'BAIC'
  | 'Exlantix'
  | 'Jetour'
  | 'Chery'
  | 'Leapmotor'
  | 'NIO'
  | 'Hongqi'
  | 'Seres'
  | 'XPeng'
  | 'Denza';
