/**
 * FormField Molecule
 * Combines Label, Input/Textarea, and error message
 */

'use client';

import React, { forwardRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Label } from '@/components/atoms/Text';
import { Input, type InputProps } from '@/components/atoms/Input/Input';
import { Textarea, type TextareaProps } from '@/components/atoms/Input/Textarea';

export interface FormFieldProps {
    label: string;
    error?: string;
    required?: boolean;
    type?: 'input' | 'textarea';
    inputProps?: InputProps;
    textareaProps?: TextareaProps;
}

export const FormField = forwardRef<HTMLInputElement | HTMLTextAreaElement, FormFieldProps>(
    ({ label, error, required = false, type = 'input', inputProps, textareaProps }, ref) => {
        const [isFocused, setIsFocused] = useState(false);

        return (
            <div className="space-y-2 group relative">
                <Label
                    className={cn(
                        'ml-1 transition-colors duration-300',
                        isFocused ? 'text-cyan-400' : 'text-gray-500'
                    )}
                    required={required}
                >
                    {label}
                </Label>

                {type === 'input' ? (
                    <Input
                        ref={ref as React.Ref<HTMLInputElement>}
                        error={error}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        {...inputProps}
                    />
                ) : (
                    <Textarea
                        ref={ref as React.Ref<HTMLTextAreaElement>}
                        error={error}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        {...textareaProps}
                    />
                )}

                {error && (
                    <p className="text-red-400 text-xs mt-1 ml-1">{error}</p>
                )}
            </div>
        );
    }
);

FormField.displayName = 'FormField';
