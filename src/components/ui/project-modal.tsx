"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ArrowRight } from "lucide-react";
import Image from "next/image";

interface ProjectDetail {
    id: string;
    name: string;
    tagline: string;
    description: string;
    category: string;
    features: string[];
    techStack?: string[];
    stats?: string[];
    showcaseImage?: string;
}

interface ProjectModalProps {
    project: ProjectDetail | null;
    isOpen: boolean;
    onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
    if (!project) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    >
                        {/* Modal Content */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-zinc-950 border border-white/10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl relative shadow-2xl shadow-cyan-900/20"
                        >
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 z-10 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-md transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            {/* Header Image Area */}
                            <div className="aspect-video w-full bg-zinc-900 relative overflow-hidden flex items-center justify-center">
                                {project.showcaseImage ? (
                                    <Image
                                        src={project.showcaseImage}
                                        alt={project.name}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-cyan-900/20 to-violet-900/20 relative">
                                        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
                                        <div className="flex items-center justify-center h-full">
                                            <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-white/10 tracking-widest uppercase select-none">
                                                {project.name}
                                            </h2>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="p-8 md:p-12">
                                <div className="flex flex-col md:flex-row gap-12">
                                    {/* Main Content */}
                                    <div className="flex-1">
                                        <div className="mb-8">
                                            <span className="text-cyan-400 font-bold tracking-widest text-xs uppercase mb-2 block">{project.category}</span>
                                            <h3 className="text-4xl font-bold text-white font-orbitron mb-4">{project.name}</h3>
                                            <p className="text-xl text-gray-300 font-light">{project.tagline}</p>
                                        </div>

                                        <div className="prose prose-invert max-w-none mb-12">
                                            <p className="text-gray-400 leading-relaxed text-lg">
                                                {project.description}
                                            </p>
                                        </div>

                                        <div className="mb-12">
                                            <h4 className="text-white font-bold mb-6 flex items-center gap-3">
                                                <span className="w-8 h-px bg-cyan-500" /> Key Features
                                            </h4>
                                            <ul className="grid md:grid-cols-2 gap-4">
                                                {project.features?.map((feature, idx) => (
                                                    <li key={idx} className="flex items-start gap-3 text-gray-400">
                                                        <ArrowRight className="w-5 h-5 text-cyan-500 mt-0.5 shrink-0" />
                                                        <span>{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Sidebar Stats */}
                                    <div className="w-full md:w-72 shrink-0 space-y-8">
                                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Impact Stats</h4>
                                            <div className="space-y-4">
                                                {project.stats?.map((stat, i) => (
                                                    <div key={i} className="pb-4 border-b border-white/5 last:border-0 last:pb-0">
                                                        <span className="text-cyan-400 font-mono text-lg block">{stat}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* <button className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-cyan-50 transition-colors flex items-center justify-center gap-2">
                                            Visit Live Site <ExternalLink className="w-4 h-4" />
                                        </button> */}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
