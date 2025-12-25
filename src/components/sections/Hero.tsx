"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ParticleBackground } from "@/components/ui/particle-background";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20">
            <ParticleBackground />

            {/* Decorative Glows */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-1000" />

            <div className="container px-4 md:px-6 relative z-10 text-center">

                <motion.h1
                    className="text-5xl sm:text-6xl md:text-8xl lg:text-[12rem] font-bold font-orbitron tracking-tighter mb-6 leading-none"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, type: "spring" }}
                >
                    <span className="bg-clip-text text-transparent bg-linear-to-b from-white via-white to-gray-500">
                        HANASTA
                    </span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 1 }}
                    className="flex flex-col items-center gap-4 md:gap-6 mb-12 md:mb-16"
                >
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-light text-white tracking-[0.2em] uppercase">
                        Digitalize Your Vision
                    </h2>
                    <div className="h-px w-24 bg-linear-to-r from-transparent via-cyan-500 to-transparent" />
                    <p className="text-base md:text-lg lg:text-xl text-gray-400 font-light max-w-lg mx-auto">
                        We don&apos;t just predict the future.<br />
                        <span className="text-white">We architect it.</span>
                    </p>
                </motion.div>

            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-20 cursor-pointer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
            >
                <Link href="#about" className="flex flex-col items-center gap-4 group">
                    <span className="text-[10px] font-orbitron text-cyan-500 tracking-[0.4em] uppercase opacity-80 group-hover:opacity-100 transition-opacity">
                        Explore
                    </span>
                    <div className="w-px h-24 bg-linear-to-b from-transparent via-cyan-900 to-transparent relative overflow-hidden">
                        <motion.div
                            className="absolute top-0 left-0 w-full h-1/2 bg-linear-to-b from-transparent to-cyan-400"
                            animate={{ top: ["-100%", "100%"] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        />
                    </div>
                </Link>
            </motion.div>
        </section>
    );
}
