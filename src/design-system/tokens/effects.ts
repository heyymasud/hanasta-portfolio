/**
 * Visual Effects Design Tokens
 * Borders, shadows, blur, and animations
 */

export const effects = {
    // Border Radius
    borderRadius: {
        none: '0px',
        sm: '0.25rem', // 4px
        md: '0.5rem', // 8px
        lg: '0.75rem', // 12px
        xl: '1rem', // 16px
        '2xl': '1.5rem', // 24px
        '3xl': '2rem', // 32px
        '4xl': '2.5rem', // 40px
        full: '9999px',
    },

    // Box Shadows
    shadow: {
        none: 'none',
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',

        // Glow Effects
        glowCyan: '0 0 20px rgba(6, 182, 212, 0.3)',
        glowCyanStrong: '0 0 40px rgba(6, 182, 212, 0.5)',
        glowViolet: '0 0 20px rgba(139, 92, 246, 0.3)',
        glowVioletStrong: '0 0 40px rgba(139, 92, 246, 0.5)',
        glowWhite: '0 0 20px rgba(255, 255, 255, 0.1)',
        glowWhiteStrong: '0 0 40px rgba(255, 255, 255, 0.3)',
    },

    // Blur Values
    blur: {
        none: '0',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        '3xl': '40px',
        '4xl': '64px',
        '5xl': '80px',
        '6xl': '120px',
        '7xl': '150px',
    },

    // Transitions
    transition: {
        fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
        base: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
        slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
        slower: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
        slowest: '700ms cubic-bezier(0.4, 0, 0.2, 1)',
    },

    // Animation Durations
    duration: {
        fast: '150ms',
        base: '200ms',
        slow: '300ms',
        slower: '500ms',
        slowest: '700ms',
    },

    // Easing Functions
    easing: {
        linear: 'linear',
        easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
        easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
        easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
        spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    },

    // Backdrop Filters
    backdrop: {
        blur: {
            sm: 'blur(4px)',
            md: 'blur(8px)',
            lg: 'blur(12px)',
            xl: 'blur(16px)',
        },
    },
} as const;

export type EffectsToken = typeof effects;
