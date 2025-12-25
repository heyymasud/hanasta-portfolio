/**
 * PageSection Template
 * Reusable section wrapper with consistent spacing
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { theme } from '@/design-system';

export type SectionBackground = 'black' | 'gradient' | 'transparent';

export interface PageSectionProps extends React.HTMLAttributes<HTMLElement> {
    background?: SectionBackground;
    children: React.ReactNode;
}

const backgroundStyles: Record<SectionBackground, string> = {
    black: 'bg-black',
    gradient: 'bg-gradient-to-b from-black via-zinc-900/50 to-black',
    transparent: 'bg-transparent',
};

export function PageSection({
    background = 'black',
    className,
    children,
    id,
    ...props
}: PageSectionProps) {
    return (
        <section
            id={id}
            className={cn(
                'relative overflow-hidden',
                'py-32', // Using semantic spacing
                backgroundStyles[background],
                className
            )}
            {...props}
        >
            <div className="container px-6 mx-auto relative z-10">
                {children}
            </div>
        </section>
    );
}
