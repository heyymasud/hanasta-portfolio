/**
 * ContactForm Organism
 * Full contact form using atomic components
 */

'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { FormField } from '@/components/molecules/FormField/FormField';
import { Button } from '@/components/atoms/Button/Button';
import { staggerContainer, staggerItem } from '@/lib/utils/animations';

export interface ContactFormProps {
    phoneNumber?: string;
}

export function ContactForm({ phoneNumber = "6282285028791" }: ContactFormProps) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        vision: ""
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const message = `*New Inquiry from Portfolio*
        
*Identity:* ${formData.name}
*Email:* ${formData.email}

*Vision:*
${formData.vision}`;

        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank");

        // Reset form after a delay
        setTimeout(() => {
            setIsSubmitting(false);
            setFormData({ name: "", email: "", vision: "" });
        }, 1000);
    };

    return (
        <motion.form
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6 md:space-y-8"
            onSubmit={handleSend}
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {/* Name Input */}
                <motion.div variants={staggerItem}>
                    <FormField
                        label="Name"
                        required
                        type="input"
                        inputProps={{
                            placeholder: "What's your name?",
                            value: formData.name,
                            onChange: (e) => setFormData({ ...formData, name: e.target.value }),
                            required: true,
                        }}
                    />
                </motion.div>

                {/* Email Input */}
                <motion.div variants={staggerItem}>
                    <FormField
                        label="Email"
                        required
                        type="input"
                        inputProps={{
                            type: "email",
                            placeholder: "What's your email?",
                            value: formData.email,
                            onChange: (e) => setFormData({ ...formData, email: e.target.value }),
                            required: true,
                        }}
                    />
                </motion.div>
            </div>

            {/* Vision Textarea */}
            <motion.div variants={staggerItem}>
                <FormField
                    label="Your Vision"
                    required
                    type="textarea"
                    textareaProps={{
                        placeholder: "Tell us about what you want to build...",
                        rows: 4,
                        value: formData.vision,
                        onChange: (e) => setFormData({ ...formData, vision: e.target.value }),
                        required: true,
                    }}
                />
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={staggerItem}>
                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={isSubmitting}
                    rightIcon={<Send className="w-4 h-4" />}
                    className="w-full"
                >
                    Send Message
                </Button>
            </motion.div>
        </motion.form>
    );
}
