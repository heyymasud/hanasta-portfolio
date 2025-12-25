/**
 * Spacing Design Tokens
 * Based on 4px base unit with consistent scale
 */

const baseUnit = 4;

export const spacing = {
    0: '0px',
    1: `${baseUnit * 1}px`, // 4px
    2: `${baseUnit * 2}px`, // 8px
    3: `${baseUnit * 3}px`, // 12px
    4: `${baseUnit * 4}px`, // 16px
    5: `${baseUnit * 5}px`, // 20px
    6: `${baseUnit * 6}px`, // 24px
    8: `${baseUnit * 8}px`, // 32px
    10: `${baseUnit * 10}px`, // 40px
    12: `${baseUnit * 12}px`, // 48px
    16: `${baseUnit * 16}px`, // 64px
    20: `${baseUnit * 20}px`, // 80px
    24: `${baseUnit * 24}px`, // 96px
    32: `${baseUnit * 32}px`, // 128px
    40: `${baseUnit * 40}px`, // 160px
    48: `${baseUnit * 48}px`, // 192px
    64: `${baseUnit * 64}px`, // 256px
} as const;

// Semantic spacing for common use cases
export const semanticSpacing = {
    section: {
        paddingY: spacing[32], // 128px vertical padding for sections
        paddingX: spacing[6], // 24px horizontal padding
        gap: spacing[12], // 48px gap between section elements
    },
    container: {
        maxWidth: '1280px',
        padding: spacing[6], // 24px
    },
    card: {
        padding: spacing[6], // 24px
        gap: spacing[4], // 16px
    },
    input: {
        padding: spacing[4], // 16px
        gap: spacing[2], // 8px
    },
    button: {
        paddingX: {
            sm: spacing[3], // 12px
            md: spacing[4], // 16px
            lg: spacing[6], // 24px
        },
        paddingY: {
            sm: spacing[2], // 8px
            md: spacing[3], // 12px
            lg: spacing[4], // 16px
        },
    },
} as const;

export type SpacingToken = typeof spacing;
export type SemanticSpacingToken = typeof semanticSpacing;
