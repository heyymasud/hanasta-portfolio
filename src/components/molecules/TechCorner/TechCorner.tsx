/**
 * TechCorner Molecule
 * Decorative corner accents for inputs and cards
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export type CornerPosition = 'tl' | 'tr' | 'bl' | 'br' | 'all';

export interface TechCornerProps {
    position?: CornerPosition;
    className?: string;
}

export function TechCorner({ position = 'all', className }: TechCornerProps) {
    const showTL = position === 'all' || position === 'tl';
    const showTR = position === 'all' || position === 'tr';
    const showBL = position === 'all' || position === 'bl';
    const showBR = position === 'all' || position === 'br';

    return (
        <>
            {showTL && (
                <div
                    className={cn(
                        'absolute top-0 left-0 w-2 h-2',
                        'border-t border-l border-white/20',
                        'rounded-tl-xl pointer-events-none',
                        className
                    )}
                />
            )}
            {showTR && (
                <div
                    className={cn(
                        'absolute top-0 right-0 w-2 h-2',
                        'border-t border-r border-white/20',
                        'rounded-tr-xl pointer-events-none',
                        className
                    )}
                />
            )}
            {showBL && (
                <div
                    className={cn(
                        'absolute bottom-0 left-0 w-2 h-2',
                        'border-b border-l border-white/20',
                        'rounded-bl-xl pointer-events-none',
                        className
                    )}
                />
            )}
            {showBR && (
                <div
                    className={cn(
                        'absolute bottom-0 right-0 w-2 h-2',
                        'border-b border-r border-white/20',
                        'rounded-br-xl pointer-events-none',
                        className
                    )}
                />
            )}
        </>
    );
}
