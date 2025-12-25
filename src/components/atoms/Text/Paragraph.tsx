/**
 * Paragraph Atom
 * Typography component for body text
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export type ParagraphSize = 'sm' | 'base' | 'lg';

export interface ParagraphProps extends React.HTMLAttributes<HTMLParagraphElement> {
    size?: ParagraphSize;
    children: React.ReactNode;
}

const sizeStyles: Record<ParagraphSize, string> = {
    sm: 'text-sm leading-normal',
    base: 'text-base md:text-lg leading-normal md:leading-relaxed',
    lg: 'text-lg md:text-xl leading-relaxed',
};

export function Paragraph({
    size = 'base',
    className,
    children,
    ...props
}: ParagraphProps) {
    return (
        <p
            className={cn(
                'font-inter text-gray-400',
                sizeStyles[size],
                className
            )}
            {...props}
        >
            {children}
        </p>
    );
}
