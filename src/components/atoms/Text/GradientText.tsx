/**
 * GradientText Atom
 * Text with gradient effect
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export type GradientDirection = 'primary' | 'cyan' | 'violet' | 'fuchsia';

export interface GradientTextProps extends React.HTMLAttributes<HTMLSpanElement> {
    gradient?: GradientDirection;
    children: React.ReactNode;
}

const gradientStyles: Record<GradientDirection, string> = {
    primary: 'bg-gradient-to-r from-cyan-400 to-violet-500',
    cyan: 'bg-gradient-to-r from-cyan-400 to-cyan-600',
    violet: 'bg-gradient-to-r from-violet-400 to-violet-600',
    fuchsia: 'bg-gradient-to-r from-fuchsia-400 to-fuchsia-600',
};

export function GradientText({
    gradient = 'primary',
    className,
    children,
    ...props
}: GradientTextProps) {
    return (
        <span
            className={cn(
                'text-transparent bg-clip-text',
                gradientStyles[gradient],
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
}
