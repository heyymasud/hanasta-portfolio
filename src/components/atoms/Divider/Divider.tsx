/**
 * Divider Atom
 * Horizontal/vertical separators
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export type DividerOrientation = 'horizontal' | 'vertical';
export type DividerVariant = 'solid' | 'gradient' | 'dashed';

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
    orientation?: DividerOrientation;
    variant?: DividerVariant;
}

export function Divider({
    orientation = 'horizontal',
    variant = 'solid',
    className,
    ...props
}: DividerProps) {
    const isHorizontal = orientation === 'horizontal';

    return (
        <div
            className={cn(
                isHorizontal ? 'w-full h-px' : 'h-full w-px',
                variant === 'solid' && 'bg-white/10',
                variant === 'gradient' && isHorizontal && 'bg-gradient-to-r from-transparent via-white/10 to-transparent',
                variant === 'gradient' && !isHorizontal && 'bg-gradient-to-b from-transparent via-white/10 to-transparent',
                variant === 'dashed' && 'border-dashed border-white/10',
                variant === 'dashed' && isHorizontal && 'border-t',
                variant === 'dashed' && !isHorizontal && 'border-l',
                className
            )}
            {...props}
        />
    );
}
