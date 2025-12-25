"use client";

import Image from "next/image";
import { Mail, MapPin, ArrowUpRight, Instagram, Linkedin, Twitter, X } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useContact } from "@/context/ContactContext";
import { cn } from "@/lib/utils";
import { ContactForm } from "@/components/organisms/ContactForm/ContactForm";
import { Heading } from "@/components/atoms/Text";
import { Divider } from "@/components/atoms/Divider/Divider";


export function Footer() {
    const { isFormOpen, closeForm, openForm } = useContact();

    return (
        <footer id="contact" className="bg-black pt-20 md:pt-32 pb-8 border-t border-white/10 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-gradient-to-b from-cyan-900/10 to-transparent blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-violet-900/10 blur-[150px] pointer-events-none" />

            <div className="container px-4 md:px-6 mx-auto relative z-10">

                {/* Massive CTA Section */}
                <div className="flex flex-col md:flex-row items-end justify-between gap-8 md:gap-12 mb-20 md:mb-32 border-b border-white/10 pb-12">
                    <div className="max-w-3xl w-full">
                        <span className="text-cyan-500 font-bold tracking-[0.3em] uppercase text-sm mb-6 block">The Next Step</span>
                        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-orbitron font-bold text-white mb-6 leading-[0.9] tracking-tighter">
                            LET'S ARCHITECT <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white">YOUR<br />FUTURE.</span>
                        </h2>
                    </div>

                    <div className="w-full md:max-w-md shrink-0 relative">
                        <AnimatePresence mode="wait">
                            {!isFormOpen ? (
                                <motion.button
                                    key="cta-button"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    onClick={openForm}
                                    className="group relative px-8 py-8 md:px-10 md:py-10 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500 w-full md:w-auto text-left"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full blur-xl" />
                                    <span className="relative z-10 flex items-center justify-between gap-4 text-white text-lg md:text-xl font-bold font-orbitron">
                                        START PROJECT <ArrowUpRight className="w-8 h-8 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300" />
                                    </span>
                                </motion.button>
                            ) : (
                                <motion.div
                                    key="contact-form"
                                    initial={{ opacity: 0, height: 0, y: 20 }}
                                    animate={{ opacity: 1, height: "auto", y: 0 }}
                                    exit={{ opacity: 0, height: 0, y: 20 }}
                                    className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 relative overflow-hidden"
                                >
                                    {/* Close Button */}
                                    <button
                                        onClick={closeForm}
                                        className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>

                                    <h3 className="text-white font-orbitron font-bold text-lg md:text-xl mb-6">Tell us about your vision</h3>

                                    <ContactForm />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="grid md:grid-cols-12 gap-8 md:gap-12 pt-12 md:pt-16 relative">

                    {/* Vertical Divider for Desktop */}
                    <div className="hidden md:block absolute top-16 bottom-0 left-[41%] w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

                    {/* Brand Column */}
                    <div className="md:col-span-5 flex flex-col justify-between h-full pr-0 md:pr-8">
                        <div>
                            <div className="flex items-center gap-4 mb-8">
                                <div className="relative w-12 h-12">
                                    <Image
                                        src="/assets/hanasta-logo.png"
                                        alt="Hanasta Logo"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                                <h3 className="text-3xl md:text-4xl font-orbitron font-bold text-white tracking-widest">HANASTA</h3>
                            </div>
                            <p className="text-base md:text-lg text-gray-400 leading-relaxed max-w-sm border-l-2 border-cyan-500/30 pl-6 font-light">
                                <span className="text-white font-medium">Strategize. Architect. Dominate.</span><br />
                                Translating abstract visions into tangible digital dominance.
                            </p>
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 pl-0 md:pl-4">

                        {/* Sitemap */}
                        <div className="group/col">
                            <div className="mb-8">
                                <h4 className="font-bold text-white tracking-[0.2em] uppercase text-sm font-orbitron">Sitemap</h4>
                                <div className="h-0.5 w-8 bg-gradient-to-r from-cyan-500 to-transparent mt-2 group-hover/col:w-16 transition-all duration-500" />
                            </div>
                            <ul className="space-y-4">
                                {["Products", "Services", "Philosophy", "Careers"].map((item) => (
                                    <li key={item}>
                                        <Link href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-cyan-400 transition-all flex items-center gap-2 group/link text-sm uppercase tracking-wider font-medium hover:translate-x-2">
                                            <span className="w-1.5 h-1.5 bg-cyan-500/50 rounded-full group-hover/link:bg-cyan-400 group-hover/link:shadow-[0_0_8px_rgba(6,182,212,0.8)] transition-all" />
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Socials */}
                        <div className="group/col">
                            <div className="mb-8">
                                <h4 className="font-bold text-white tracking-[0.2em] uppercase text-sm font-orbitron">Connect</h4>
                                <div className="h-0.5 w-8 bg-gradient-to-r from-violet-500 to-transparent mt-2 group-hover/col:w-16 transition-all duration-500" />
                            </div>
                            <ul className="space-y-4">
                                {[
                                    { name: "Instagram", icon: Instagram },
                                    { name: "LinkedIn", icon: Linkedin },
                                    { name: "Twitter", icon: Twitter }
                                ].map((item) => (
                                    <li key={item.name}>
                                        <Link href="#" className="text-gray-400 hover:text-violet-400 transition-all flex items-center gap-2 group/link text-sm uppercase tracking-wider font-medium hover:translate-x-2">
                                            <span className="p-1 rounded bg-white/5 border border-white/10 group-hover/link:border-violet-500/50 group-hover/link:bg-violet-500/10 transition-colors">
                                                <item.icon className="w-3.5 h-3.5" />
                                            </span>
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="group/col">
                            <div className="mb-8">
                                <h4 className="font-bold text-white tracking-[0.2em] uppercase text-sm font-orbitron">Office</h4>
                                <div className="h-0.5 w-8 bg-gradient-to-r from-fuchsia-500 to-transparent mt-2 group-hover/col:w-16 transition-all duration-500" />
                            </div>
                            <ul className="space-y-6 text-gray-400 text-sm">
                                <li className="flex items-start gap-4 group/link">
                                    <div className="mt-1 p-1.5 rounded bg-fuchsia-500/10 border border-fuchsia-500/20 group-hover/link:border-fuchsia-500/50 transition-colors">
                                        <Mail className="w-4 h-4 text-fuchsia-400" />
                                    </div>
                                    <span className="font-mono hover:text-white transition-colors">hanastadigital@gmail.com</span>
                                </li>
                                <li className="flex items-start gap-4 group/link">
                                    <div className="mt-1 p-1.5 rounded bg-fuchsia-500/10 border border-fuchsia-500/20 group-hover/link:border-fuchsia-500/50 transition-colors">
                                        <MapPin className="w-4 h-4 text-fuchsia-400" />
                                    </div>
                                    <span className="font-mono hover:text-white transition-colors">Batam,<br />Indonesia</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-20 md:mt-32 pt-6 md:pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-gray-600 text-sm">
                    <p>© {new Date().getFullYear()} Hanasta Digital Indonesia. All rights reserved.</p>
                    <p className="font-orbitron tracking-widest opacity-30 mt-4 md:mt-0">DESIGNED FOR THE FUTURE</p>
                </div>
            </div>

            {/* Massive Background Watermark */}
            <div className="hidden md:block absolute -bottom-20 -left-20 text-[20rem] font-bold font-orbitron text-white/[0.01] pointer-events-none select-none leading-none">
                HANASTA
            </div>
        </footer>
    );
}
