import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility functions for ChińskieAuto.pl
 */

/**
 * Merge Tailwind CSS classes with proper precedence
 * Used for conditional styling in components
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}

/**
 * Format price in Polish złoty
 * @param price - Price in PLN (integer)
 * @returns Formatted string (e.g., "139 900 zł")
 */
export function formatPrice(price: number): string {
    return new Intl.NumberFormat('pl-PL', {
        style: 'currency',
        currency: 'PLN',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(price);
}

/**
 * Format drive type for display
 */
export function formatDriveType(driveType: string): string {
    const driveTypeMap: Record<string, string> = {
        BEV: 'Elektryczny',
        PHEV: 'Plug-in Hybrid',
        HEV: 'Hybrid',
        ICE: 'Spalinowy',
        'ICE+LPG': 'Spalinowy + LPG',
    };

    return driveTypeMap[driveType] || driveType;
}

/**
 * Get drive type badge color
 */
export function getDriveTypeBadgeColor(driveType: string): string {
    const colorMap: Record<string, string> = {
        BEV: 'bg-green-100 text-green-800 border-green-200',
        PHEV: 'bg-blue-100 text-blue-800 border-blue-200',
        HEV: 'bg-cyan-100 text-cyan-800 border-cyan-200',
        ICE: 'bg-gray-100 text-gray-800 border-gray-200',
        'ICE+LPG': 'bg-purple-100 text-purple-800 border-purple-200',
    };

    return colorMap[driveType] || 'bg-gray-100 text-gray-800 border-gray-200';
}

/**
 * Generate slug from brand and model
 * @param brand - Car brand
 * @param model - Car model
 * @returns URL-friendly slug
 */
export function generateSlug(brand: string, model: string): string {
    return `${brand.toLowerCase()}-${model
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '')}`;
}

/**
 * Format electric range with unit
 */
export function formatRange(rangeKm: number | null): string {
    if (!rangeKm) return '—';
    return `${rangeKm} km`;
}

/**
 * Format battery capacity with unit
 */
export function formatBattery(batteryKwh: string | null): string {
    if (!batteryKwh) return '—';
    return `${batteryKwh} kWh`;
}

/**
 * Format acceleration with unit
 */
export function formatAcceleration(acceleration: string | null): string {
    if (!acceleration) return '—';
    return `${acceleration} s`;
}

/**
 * Format power with unit
 */
export function formatPower(powerHp: number | null): string {
    if (!powerHp) return '—';
    return `${powerHp} KM`;
}

/**
 * Format torque with unit
 */
export function formatTorque(torqueNm: number | null): string {
    if (!torqueNm) return '—';
    return `${torqueNm} Nm`;
}

/**
 * Check if a value is the best (highest) in an array
 * Used for highlighting best specs in comparison table
 */
export function isBestValue(
    value: number | null,
    values: (number | null)[],
): boolean {
    if (value === null) return false;
    const validValues = values.filter((v): v is number => v !== null);
    if (validValues.length === 0) return false;
    return value === Math.max(...validValues);
}

/**
 * Check if a value is the best (lowest) in an array
 * Used for price and acceleration (lower is better)
 */
export function isLowestValue(
    value: number | null,
    values: (number | null)[],
): boolean {
    if (value === null) return false;
    const validValues = values.filter((v): v is number => v !== null);
    if (validValues.length === 0) return false;
    return value === Math.min(...validValues);
}
