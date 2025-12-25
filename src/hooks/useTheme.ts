/**
 * useTheme Hook
 * Provides access to design tokens throughout the application
 */

import { theme } from '@/design-system/theme';

export function useTheme() {
    return theme;
}
