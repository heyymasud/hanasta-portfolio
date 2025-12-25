/**
 * Color Design Tokens
 * Central source of truth for all color values in the application
 */

export const colors = {
    // Brand Colors
    brand: {
        cyan: {
            50: '#ecfeff',
            100: '#cffafe',
            200: '#a5f3fc',
            300: '#67e8f9',
            400: '#22d3ee',
            500: '#06b6d4', // Primary cyan
            600: '#0891b2',
            700: '#0e7490',
            800: '#155e75',
            900: '#164e63',
        },
        violet: {
            50: '#f5f3ff',
            100: '#ede9fe',
            200: '#ddd6fe',
            300: '#c4b5fd',
            400: '#a78bfa',
            500: '#8b5cf6', // Primary violet
            600: '#7c3aed',
            700: '#6d28d9',
            800: '#5b21b6',
            900: '#4c1d95',
        },
        fuchsia: {
            50: '#fdf4ff',
            100: '#fae8ff',
            200: '#f5d0fe',
            300: '#f0abfc',
            400: '#e879f9',
            500: '#d946ef', // Primary fuchsia
            600: '#c026d3',
            700: '#a21caf',
            800: '#86198f',
            900: '#701a75',
        },
    },

    // Neutral Colors
    neutral: {
        white: '#ffffff',
        black: '#000000',
        gray: {
            50: '#fafafa',
            100: '#f5f5f5',
            200: '#e5e5e5',
            300: '#d4d4d4',
            400: '#a3a3a3',
            500: '#737373',
            600: '#525252',
            700: '#404040',
            800: '#262626',
            900: '#171717',
            950: '#0a0a0a',
        },
    },

    // Semantic Colors
    semantic: {
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6',
    },

    // Alpha Variants (for overlays and backgrounds)
    alpha: {
        white: {
            5: 'rgba(255, 255, 255, 0.05)',
            10: 'rgba(255, 255, 255, 0.1)',
            20: 'rgba(255, 255, 255, 0.2)',
            30: 'rgba(255, 255, 255, 0.3)',
            40: 'rgba(255, 255, 255, 0.4)',
            50: 'rgba(255, 255, 255, 0.5)',
        },
        black: {
            5: 'rgba(0, 0, 0, 0.05)',
            10: 'rgba(0, 0, 0, 0.1)',
            20: 'rgba(0, 0, 0, 0.2)',
            30: 'rgba(0, 0, 0, 0.3)',
            40: 'rgba(0, 0, 0, 0.4)',
            50: 'rgba(0, 0, 0, 0.5)',
            60: 'rgba(0, 0, 0, 0.6)',
            80: 'rgba(0, 0, 0, 0.8)',
        },
        cyan: {
            10: 'rgba(6, 182, 212, 0.1)',
            20: 'rgba(6, 182, 212, 0.2)',
            30: 'rgba(6, 182, 212, 0.3)',
            50: 'rgba(6, 182, 212, 0.5)',
        },
        violet: {
            10: 'rgba(139, 92, 246, 0.1)',
            20: 'rgba(139, 92, 246, 0.2)',
            30: 'rgba(139, 92, 246, 0.3)',
            50: 'rgba(139, 92, 246, 0.5)',
        },
        fuchsia: {
            10: 'rgba(217, 70, 239, 0.1)',
            20: 'rgba(217, 70, 239, 0.2)',
            30: 'rgba(217, 70, 239, 0.3)',
            50: 'rgba(217, 70, 239, 0.5)',
        },
    },
} as const;

// Gradient Presets
export const gradients = {
    primary: 'linear-gradient(to right, #06b6d4, #8b5cf6)',
    primarySubtle: 'linear-gradient(to right, rgba(6, 182, 212, 0.1), rgba(139, 92, 246, 0.1))',
    cyan: 'linear-gradient(to right, #06b6d4, #22d3ee)',
    violet: 'linear-gradient(to right, #8b5cf6, #a78bfa)',
    fuchsia: 'linear-gradient(to right, #d946ef, #e879f9)',
    radialGlow: 'radial-gradient(circle, rgba(6, 182, 212, 0.2), transparent)',
} as const;

export type ColorToken = typeof colors;
export type GradientToken = typeof gradients;
