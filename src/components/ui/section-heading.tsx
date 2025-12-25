"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    subtitle: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    align?: "left" | "center" | "right";
    color?: "cyan" | "violet";
    className?: string;
}

export function SectionHeading({
    subtitle,
    title,
    description,
    align = "center",
    color = "cyan",
    className
}: SectionHeadingProps) {
    const isCenter = align === "center";
    const colorClass = color === "cyan" ? "bg-cyan-500 text-cyan-400" : "bg-violet-500 text-violet-400";
    const bgClass = color === "cyan" ? "bg-cyan-500" : "bg-violet-500";
    const textClass = color === "cyan" ? "text-cyan-400" : "text-violet-400";

    return (
        <div className={cn("mb-32 relative z-10", isCenter ? "text-center" : "text-left", className)}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={cn("flex items-center gap-4 mb-6", isCenter ? "justify-center" : "")}
            >
                {(isCenter || align === "right") && <div className={cn("h-px w-12", bgClass)} />}
                {align === "left" && <div className={cn("h-[2px] w-12 bg-gradient-to-r to-transparent", color === "cyan" ? "from-cyan-500" : "from-violet-500")} />}

                <span className={cn("font-bold tracking-[0.3em] uppercase text-sm", textClass)}>{subtitle}</span>

                {isCenter && <div className={cn("h-px w-12", bgClass)} />}
            </motion.div>

            <motion.h2
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-5xl md:text-7xl font-orbitron font-bold text-white mb-6 leading-tight"
            >
                {title}
            </motion.h2>

            {description && (
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className={cn("text-xl text-gray-400 leading-relaxed", isCenter ? "max-w-2xl mx-auto" : "max-w-2xl")}
                >
                    {description}
                </motion.p>
            )}
        </div>
    );
}
