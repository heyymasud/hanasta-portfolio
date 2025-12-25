/**
 * Badge Atom
 * Small status/label badges
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'info' | 'cyan' | 'violet' | 'fuchsia';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: BadgeVariant;
    pulse?: boolean;
    children: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
    default: 'bg-white/10 border-white/20 text-white',
    success: 'bg-green-500/10 border-green-500/20 text-green-400',
    warning: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
    info: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    cyan: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
    violet: 'bg-violet-500/10 border-violet-500/20 text-violet-400',
    fuchsia: 'bg-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-400',
};

export function Badge({
    variant = 'default',
    pulse = false,
    className,
    children,
    ...props
}: BadgeProps) {
    return (
        <div
            className={cn(
                'inline-flex items-center gap-2',
                'px-3 py-1.5 rounded-full',
                'border backdrop-blur-md',
                'text-[10px] font-bold tracking-wider uppercase',
                'shadow-lg',
                variantStyles[variant],
                className
            )}
            {...props}
        >
            {pulse && (
                <div className={cn(
                    'w-1.5 h-1.5 rounded-full animate-pulse',
                    variant === 'cyan' && 'bg-cyan-400',
                    variant === 'violet' && 'bg-violet-400',
                    variant === 'fuchsia' && 'bg-fuchsia-400',
                    variant === 'success' && 'bg-green-400',
                    variant === 'warning' && 'bg-yellow-400',
                    variant === 'info' && 'bg-blue-400',
                    variant === 'default' && 'bg-white',
                )} />
            )}
            {children}
        </div>
    );
}
