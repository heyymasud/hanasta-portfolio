/**
 * Heading Atom
 * Typography component for headings (H1-H6)
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { theme } from '@/design-system';

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
    as?: HeadingLevel;
    gradient?: boolean;
    children: React.ReactNode;
}

const headingStyles: Record<HeadingLevel, string> = {
    h1: 'text-8xl md:text-9xl font-bold leading-tight tracking-tight',
    h2: 'text-5xl md:text-8xl font-bold leading-tight tracking-tighter',
    h3: 'text-3xl md:text-5xl font-bold leading-snug tracking-wide',
    h4: 'text-2xl md:text-3xl font-semibold leading-snug tracking-wide',
    h5: 'text-xl md:text-2xl font-semibold leading-normal',
    h6: 'text-lg md:text-xl font-semibold leading-normal',
};

export function Heading({
    as: Component = 'h2',
    gradient = false,
    className,
    children,
    ...props
}: HeadingProps) {
    return (
        <Component
            className={cn(
                'font-orbitron',
                headingStyles[Component],
                gradient && 'text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white',
                !gradient && 'text-white',
                className
            )}
            {...props}
        >
            {children}
        </Component>
    );
}
