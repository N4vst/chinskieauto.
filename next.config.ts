import type { NextConfig } from 'next';

/**
 * Next.js configuration for ChińskieAuto.pl
 * 
 * Optimized for performance, SEO, and internationalization
 */
const nextConfig: NextConfig = {
    // Enable React strict mode for better error detection
    reactStrictMode: true,

    // Image optimization configuration
    images: {
        formats: ['image/webp', 'image/avif'],
        deviceSizes: [375, 768, 1024, 1440, 1920],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        remotePatterns: [
            {
                // Supabase storage (for car images in Phase 2)
                protocol: 'https',
                hostname: '**.supabase.co',
            },
            {
                // API4.AI processed images
                protocol: 'https',
                hostname: 'api4.ai',
            },
        ],
    },

    // TypeScript strict mode
    typescript: {
        ignoreBuildErrors: false,
    },

    // ESLint during builds
    eslint: {
        ignoreDuringBuilds: false,
    },

    // Experimental features
    experimental: {
        // Optimize package imports
        optimizePackageImports: ['lucide-react', 'drizzle-orm'],
    },

    // Headers for security
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    {
                        key: 'X-DNS-Prefetch-Control',
                        value: 'on',
                    },
                    {
                        key: 'X-Frame-Options',
                        value: 'SAMEORIGIN',
                    },
                    {
                        key: 'X-Content-Type-Options',
                        value: 'nosniff',
                    },
                    {
                        key: 'Referrer-Policy',
                        value: 'origin-when-cross-origin',
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
