'use client';

import Script from 'next/script';

/**
 * Google Analytics Component
 * 
 * Implements GA4 tracking with pageviews and custom events
 * Set GA_MEASUREMENT_ID in .env.local
 */

interface GoogleAnalyticsProps {
    measurementId: string;
}

export default function GoogleAnalytics({ measurementId }: GoogleAnalyticsProps) {
    if (!measurementId || measurementId === 'G-XXXXXXXXXX') {
        // Don't load GA in development or if not configured
        return null;
    }

    return (
        <>
            <Script
                strategy="afterInteractive"
                src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
            />
            <Script
                id="google-analytics"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', '${measurementId}', {
                            page_path: window.location.pathname,
                        });
                    `,
                }}
            />
        </>
    );
}

/**
 * Custom event tracking functions
 */

export const trackEvent = (eventName: string, eventParams?: Record<string, any>) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', eventName, eventParams);
    }
};

export const trackCarView = (carBrand: string, carModel: string, price: number) => {
    trackEvent('view_item', {
        item_name: `${carBrand} ${carModel}`,
        item_brand: carBrand,
        item_category: 'Cars',
        price: price,
        currency: 'PLN',
    });
};

export const trackCarCompare = (carSlugs: string[]) => {
    trackEvent('compare_cars', {
        car_count: carSlugs.length,
        car_slugs: carSlugs.join(','),
    });
};

export const trackDealerClick = (carBrand: string, carModel: string, dealerUrl: string) => {
    trackEvent('dealer_click', {
        item_name: `${carBrand} ${carModel}`,
        destination_url: dealerUrl,
        event_category: 'engagement',
        event_label: 'dealer_link',
    });
};

export const trackSearch = (searchTerm: string, resultsCount: number) => {
    trackEvent('search', {
        search_term: searchTerm,
        results_count: resultsCount,
    });
};

export const trackFilterApply = (filterType: string, filterValue: string) => {
    trackEvent('filter_apply', {
        filter_type: filterType,
        filter_value: filterValue,
    });
};
