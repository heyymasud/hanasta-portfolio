/**
 * Textarea Atom
 * Multi-line text input with tech styling
 */

'use client';

import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { TechCorner } from '@/components/molecules/TechCorner/TechCorner';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    error?: string;
    showCorners?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ error, showCorners = true, className, ...props }, ref) => {
        return (
            <div className="relative group/input">
                {/* Focus glow effect */}
                <div
                    className={cn(
                        'absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-violet-500',
                        'rounded-xl opacity-0 blur transition duration-500',
                        'group-focus-within/input:opacity-50',
                        error && 'from-red-500 to-red-500 opacity-30'
                    )}
                />

                <textarea
                    ref={ref}
                    className={cn(
                        'relative w-full',
                        'bg-black border border-white/10 rounded-xl',
                        'px-4 py-4',
                        'text-white placeholder-gray-800',
                        'focus:outline-none focus:border-transparent',
                        'transition-all resize-none font-mono text-sm',
                        'z-10',
                        error && 'border-red-500/50',
                        className
                    )}
                    {...props}
                />

                {showCorners && <TechCorner />}
            </div>
        );
    }
);

Textarea.displayName = 'Textarea';
