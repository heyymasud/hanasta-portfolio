/**
 * Typography Design Tokens
 * Font families, sizes, weights, and line heights
 */

export const typography = {
    // Font Families
    fontFamily: {
        heading: 'var(--font-orbitron), sans-serif',
        body: 'var(--font-inter), sans-serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    },

    // Font Sizes
    fontSize: {
        xs: '0.75rem', // 12px
        sm: '0.875rem', // 14px
        base: '1rem', // 16px
        lg: '1.125rem', // 18px
        xl: '1.25rem', // 20px
        '2xl': '1.5rem', // 24px
        '3xl': '1.875rem', // 30px
        '4xl': '2.25rem', // 36px
        '5xl': '3rem', // 48px
        '6xl': '3.75rem', // 60px
        '7xl': '4.5rem', // 72px
        '8xl': '6rem', // 96px
        '9xl': '8rem', // 128px
    },

    // Font Weights
    fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
    },

    // Line Heights
    lineHeight: {
        none: '1',
        tight: '1.25',
        snug: '1.375',
        normal: '1.5',
        relaxed: '1.625',
        loose: '2',
    },

    // Letter Spacing
    letterSpacing: {
        tighter: '-0.05em',
        tight: '-0.025em',
        normal: '0em',
        wide: '0.025em',
        wider: '0.05em',
        widest: '0.1em',
        ultraWide: '0.2em',
        extreme: '0.3em',
    },
} as const;

// Semantic Typography Presets
export const textStyles = {
    // Headings
    h1: {
        fontFamily: typography.fontFamily.heading,
        fontSize: typography.fontSize['8xl'],
        fontWeight: typography.fontWeight.bold,
        lineHeight: typography.lineHeight.tight,
        letterSpacing: typography.letterSpacing.tight,
    },
    h2: {
        fontFamily: typography.fontFamily.heading,
        fontSize: typography.fontSize['5xl'],
        fontWeight: typography.fontWeight.bold,
        lineHeight: typography.lineHeight.tight,
        letterSpacing: typography.letterSpacing.normal,
    },
    h3: {
        fontFamily: typography.fontFamily.heading,
        fontSize: typography.fontSize['3xl'],
        fontWeight: typography.fontWeight.bold,
        lineHeight: typography.lineHeight.snug,
        letterSpacing: typography.letterSpacing.wide,
    },
    h4: {
        fontFamily: typography.fontFamily.heading,
        fontSize: typography.fontSize['2xl'],
        fontWeight: typography.fontWeight.semibold,
        lineHeight: typography.lineHeight.snug,
        letterSpacing: typography.letterSpacing.wide,
    },

    // Body Text
    bodyLarge: {
        fontFamily: typography.fontFamily.body,
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.normal,
        lineHeight: typography.lineHeight.relaxed,
    },
    body: {
        fontFamily: typography.fontFamily.body,
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.normal,
        lineHeight: typography.lineHeight.normal,
    },
    bodySmall: {
        fontFamily: typography.fontFamily.body,
        fontSize: typography.fontSize.sm,
        fontWeight: typography.fontWeight.normal,
        lineHeight: typography.lineHeight.normal,
    },

    // Special
    label: {
        fontFamily: typography.fontFamily.heading,
        fontSize: typography.fontSize.xs,
        fontWeight: typography.fontWeight.bold,
        lineHeight: typography.lineHeight.none,
        letterSpacing: typography.letterSpacing.ultraWide,
        textTransform: 'uppercase' as const,
    },
    code: {
        fontFamily: typography.fontFamily.mono,
        fontSize: typography.fontSize.sm,
        fontWeight: typography.fontWeight.normal,
        lineHeight: typography.lineHeight.normal,
    },
} as const;

export type TypographyToken = typeof typography;
export type TextStyleToken = typeof textStyles;
