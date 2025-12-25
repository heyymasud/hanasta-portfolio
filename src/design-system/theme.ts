/**
 * Design System Theme
 * Aggregates all design tokens into a single theme object
 */

import { colors, gradients } from './tokens/colors';
import { spacing, semanticSpacing } from './tokens/spacing';
import { typography, textStyles } from './tokens/typography';
import { effects } from './tokens/effects';
import { breakpoints, mediaQueries } from './tokens/breakpoints';

export const theme = {
    colors,
    gradients,
    spacing,
    semanticSpacing,
    typography,
    textStyles,
    effects,
    breakpoints,
    mediaQueries,
} as const;

export type Theme = typeof theme;

// Export individual tokens for convenience
export { colors, gradients, spacing, semanticSpacing, typography, textStyles, effects, breakpoints, mediaQueries };
