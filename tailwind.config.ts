import type { Config } from 'tailwindcss';
import tailwindcssAnimate from 'tailwindcss-animate';
import tailwindcssTypography from '@tailwindcss/typography';

/**
 * Tailwind CSS configuration for ChińskieAuto.pl
 * 
 * Custom brand colors and design system tokens
 */
const config: Config = {
    darkMode: ['class'],
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Brand colors (from specification)
                primary: {
                    DEFAULT: '#E63946',
                    50: '#FCE8EA',
                    100: '#F9D1D5',
                    200: '#F3A3AB',
                    300: '#ED7581',
                    400: '#E74757',
                    500: '#E63946',
                    600: '#D01828',
                    700: '#9D121E',
                    800: '#6A0C14',
                    900: '#37060A',
                },
                secondary: {
                    DEFAULT: '#457B9D',
                    50: '#EBF2F6',
                    100: '#D7E5ED',
                    200: '#AFCBDB',
                    300: '#87B1C9',
                    400: '#5F97B7',
                    500: '#457B9D',
                    600: '#36627D',
                    700: '#28495E',
                    800: '#1A313E',
                    900: '#0C181F',
                },
                neutral: {
                    light: '#F1FAEE',
                    dark: '#1D3557',
                },
                // shadcn/ui compatibility
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))',
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))',
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))',
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))',
                },
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))',
                },
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)',
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' },
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' },
                },
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
            },
        },
    },
    plugins: [tailwindcssAnimate, tailwindcssTypography],
};

export default config;
