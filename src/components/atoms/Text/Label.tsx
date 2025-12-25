/**
 * Label Atom
 * Typography component for form labels and small text
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
    required?: boolean;
    children: React.ReactNode;
}

export function Label({
    required = false,
    className,
    children,
    ...props
}: LabelProps) {
    return (
        <label
            className={cn(
                'text-[10px] font-bold uppercase tracking-[0.2em]',
                'font-orbitron text-gray-500',
                'transition-colors duration-300',
                className
            )}
            {...props}
        >
            {children}
            {required && <span className="text-red-500 ml-1">*</span>}
        </label>
    );
}
