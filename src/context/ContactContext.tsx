"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface ContactContextType {
    isFormOpen: boolean;
    openForm: () => void;
    closeForm: () => void;
    toggleForm: () => void;
}

const ContactContext = createContext<ContactContextType | undefined>(undefined);

export function ContactProvider({ children }: { children: ReactNode }) {
    const [isFormOpen, setIsFormOpen] = useState(false);

    const openForm = () => {
        setIsFormOpen(true);
        // Small delay to ensure state update before scroll
        setTimeout(() => {
            const contactSection = document.getElementById("contact");
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
            }
        }, 100);
    };

    const closeForm = () => setIsFormOpen(false);
    const toggleForm = () => setIsFormOpen(prev => !prev);

    return (
        <ContactContext.Provider value={{ isFormOpen, openForm, closeForm, toggleForm }}>
            {children}
        </ContactContext.Provider>
    );
}

export function useContact() {
    const context = useContext(ContactContext);
    if (context === undefined) {
        throw new Error("useContact must be used within a ContactProvider");
    }
    return context;
}
