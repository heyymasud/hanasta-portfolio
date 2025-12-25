/**
 * Card Molecule
 * Base card container with variants
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export type CardVariant = 'default' | 'glass' | 'bordered' | 'elevated';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: CardVariant;
    children: React.ReactNode;
}

const variantStyles: Record<CardVariant, string> = {
    default: 'bg-zinc-900/50 border border-white/10',
    glass: 'bg-zinc-900/30 backdrop-blur-xl border border-white/10',
    bordered: 'bg-transparent border-2 border-white/20',
    elevated: 'bg-zinc-900 border border-white/10 shadow-2xl',
};

export function Card({
    variant = 'default',
    className,
    children,
    ...props
}: CardProps) {
    return (
        <div
            className={cn(
                'rounded-3xl p-8 relative overflow-hidden',
                'transition-all duration-300',
                variantStyles[variant],
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({
    className,
    children,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={cn('mb-6', className)} {...props}>
            {children}
        </div>
    );
}

export function CardBody({
    className,
    children,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={cn('space-y-4', className)} {...props}>
            {children}
        </div>
    );
}

export function CardFooter({
    className,
    children,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={cn('mt-6', className)} {...props}>
            {children}
        </div>
    );
}
