"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const navLinks = [
    { name: "About", href: "#about" },
    { name: "Philosophy", href: "#philosophy" },
    { name: "Products", href: "#products" },
    { name: "Services", href: "#services" },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex justify-center",
                scrolled ? "py-4" : "py-6"
            )}
        >
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1, width: scrolled ? "auto" : "100%" }}
                transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
                className={cn(
                    "transition-all duration-500 ease-in-out flex items-center justify-between",
                    scrolled
                        ? "bg-black/60 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 shadow-[0_0_20px_rgba(0,0,0,0.5)] gap-12"
                        : "container mx-auto px-6 bg-transparent"
                )}
                style={{
                    maxWidth: scrolled ? "fit-content" : "none" // Constraint width when scrolled
                }}
            >
                {/* Logo */}
                <Link href="/" className="relative z-50">
                    <motion.div
                        className="flex items-center gap-3 group cursor-pointer"
                        whileHover="hover"
                        initial="initial"
                    >
                        <motion.div
                            variants={{
                                initial: { rotate: 0, scale: 1, filter: "drop-shadow(0 0 0px rgba(6,182,212,0))" },
                                hover: { rotate: 180, scale: 1.1, filter: "drop-shadow(0 0 8px rgba(6,182,212,0.5))" }
                            }}
                            transition={{ duration: 0.5, type: "spring" }}
                            className="relative"
                        >
                            <Image src="/assets/hanasta-logo.png" alt="Logo" width={40} height={40} className="w-8 h-8 md:w-10 md:h-10" />
                        </motion.div>

                        <div className="flex flex-col">
                            <motion.span
                                className={cn(
                                    "font-bold font-orbitron tracking-widest leading-none",
                                    scrolled ? "text-lg" : "text-xl"
                                )}
                                variants={{
                                    initial: { color: "#ffffff", x: 0 },
                                    hover: { color: "#22d3ee", x: 2 }
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                HANASTA
                            </motion.span>
                            <motion.div
                                className="h-[2px] bg-gradient-to-r from-cyan-500 to-violet-500"
                                variants={{
                                    initial: { width: 0, opacity: 0 },
                                    hover: { width: "100%", opacity: 1 }
                                }}
                                transition={{ duration: 0.3 }}
                            />
                        </div>
                    </motion.div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-2">

                    {/* Menu Items with Spotlight Background */}
                    <div className="flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/5 backdrop-blur-sm">
                        {navLinks.map((link, idx) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onMouseEnter={() => setHoveredIndex(idx)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                className="relative px-5 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors rounded-full"
                            >
                                {hoveredIndex === idx && (
                                    <motion.span
                                        layoutId="nav-hover"
                                        className="absolute inset-0 bg-white/10 rounded-full"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10">{link.name}</span>
                            </Link>
                        ))}
                    </div>

                    <Link
                        href="#contact"
                        className={cn(
                            "ml-4 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                            "bg-gradient-to-r from-cyan-600 to-violet-600 text-white shadow-lg",
                            "hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:scale-105"
                        )}
                    >
                        Contact
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white p-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-16 md:top-20 left-2 right-2 md:left-4 md:right-4 md:hidden bg-black/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 flex flex-col gap-4 shadow-2xl"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-base md:text-lg font-medium text-gray-300 hover:text-cyan-400 p-2"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="mt-4 text-center px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 text-white font-bold"
                        >
                            Contact Us
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
