import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';

/**
 * Root layout for ChińskieAuto.pl
 * 
 * Includes:
 * - Inter font optimization
 * - Global metadata and SEO
 * - Theme provider (future dark mode support)
 */

const inter = Inter({
    subsets: ['latin', 'latin-ext'],
    variable: '--font-inter',
    display: 'swap',
    weight: ['400', '500', '600', '700'],
});


export const metadata: Metadata = {
    metadataBase: new URL('https://chinskieauto.pl'),
    title: {
        default: 'ChińskieAuto.pl - Porównywarka Aut Chińskich w Polsce',
        template: '%s | ChińskieAuto.pl',
    },
    description:
        'Porównaj specyfikacje, ceny i zasięgi chińskich aut dostępnych w Polsce. ' +
        'MG, BYD, Omoda, NIO, XPeng i więcej. Znajdź idealne auto elektryczne lub hybrydę.',
    keywords: [
        'chińskie auta',
        'auta elektryczne',
        'BYD Polska',
        'MG Polska',
        'Omoda Polska',
        'porównywarka aut',
        'samochody elektryczne',
        'hybrydy plug-in',
        'zasięg EV',
        'ceny aut chińskich',
    ],
    authors: [{ name: 'ChińskieAuto.pl' }],
    creator: 'ChińskieAuto.pl Team',
    publisher: 'ChińskieAuto.pl',
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    openGraph: {
        type: 'website',
        locale: 'pl_PL',
        url: 'https://chinskieauto.pl',
        siteName: 'ChińskieAuto.pl',
        title: 'ChińskieAuto.pl - Porównywarka Aut Chińskich',
        description:
            'Porównaj specyfikacje i ceny chińskich aut w Polsce. ' +
            'MG, BYD, Omoda, NIO i więcej marek.',
        images: [
            {
                url: '/og-image.png',
                width: 1200,
                height: 630,
                alt: 'ChińskieAuto.pl',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'ChińskieAuto.pl - Porównywarka Aut Chińskich',
        description: 'Porównaj ceny i specyfikacje chińskich aut w Polsce',
        images: ['/og-image.png'],
    },
    verification: {
        // Add Google Search Console verification in production
        google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    },
    alternates: {
        canonical: 'https://chinskieauto.pl',
        languages: {
            'pl-PL': 'https://chinskieauto.pl',
            'en-US': 'https://chinskieauto.pl/en',
            'de-DE': 'https://chinskieauto.pl/de',
            'cs-CZ': 'https://chinskieauto.pl/cs',
        },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX';

    return (
        <html lang="pl" className={`${inter.variable} dark`}>
            <body className="antialiased min-h-screen flex flex-col pt-16 md:pt-20">
                <GoogleAnalytics measurementId={measurementId} />
                <Header />
                <main className="flex-1">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
