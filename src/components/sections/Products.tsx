"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { ProjectModal } from "@/components/ui/project-modal";
import { SectionHeading } from "@/components/ui/section-heading";

interface Project {
    id: string;
    name: string;
    tagline: string;
    category: string;
    description: string;
    logo: string;
    showcaseImage: string;
    grad: string;
    stats: string[];
    features: string[];
    rev?: boolean;
}

export function Products() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const products = [
        {
            id: "usahaone",
            name: "USAHAONE",
            tagline: "Cloud-Based POS & Business Management",
            category: "Integrated Business Solution",
            description: "Solusi Point of Sales (POS) dan manajemen bisnis berbasis cloud yang dirancang untuk menyederhanakan operasional harian secara total. Kelola banyak cabang, tim, dan inventaris menu dengan mudah dari mana saja. Pantau setiap pengeluaran dan pembelian secara real-time, serta manfaatkan laporan otomatis dan grafik analitik untuk memantau kesehatan bisnis Anda secara akurat.",
            logo: "/assets/usahaone-logo.png",
            showcaseImage: "/assets/usahaOne-showcase.png",
            grad: "from-orange-500 to-amber-500",
            rev: true,
            stats: ["Cloud-based Access", "Real-time Analytics"],
            features: ["Cloud-based POS System", "Multi-branch Management", "Employee Management", "Menu & Inventory Control", "Expense & Purchase Tracking", "Automated Reports & Charts"]
        },
        {
            id: "goyub",
            name: "GOYUB",
            tagline: "Modern Housing Management System",
            category: "Smart Housing Ecosystem",
            description: "Solusi manajemen perumahan cerdas yang mendigitalisasi seluruh proses administrasi lingkungan. Mulai dari pendataan warga yang akurat, pengurusan surat izin, hingga sistem pembayaran kas yang praktis. GOYUB juga menyediakan wadah aspirasi warga melalui fitur keluhan dan saran, serta menjamin keterbukaan informasi melalui statistik warga dan laporan transparansi keuangan yang real-time.",
            logo: "/assets/goYub-logo.webp",
            showcaseImage: "/assets/goYub-showcase.png",
            grad: "from-blue-600 to-cyan-400",
            stats: ["Digital Administration", "Financial Transparency", "Real-time Analytics"],
            features: [
                "Pendataan Warga Digital",
                "Pengurusan Surat Izin",
                "Pembayaran Kas",
                "Sistem Keluhan & Saran",
                "Statistik Data Warga",
                "Transparansi Keuangan Real-time",
                "Sistem Pemberitahuan Digital"
            ]
        },
        {
            id: "ikhone",
            name: "IKH-ONE",
            tagline: "Digitalisasi Ekosistem Masjid",
            category: "Social Impact & Mosque Management",
            description: "Program CSR unggulan kami yang disediakan gratis untuk masjid-masjid. IKH-ONE mendigitalisasi manajemen masjid, mulai dari jadwal shalat otomatis, pengelolaan informasi, hingga sistem transparansi infaq yang memungkinkan jamaah memantau penggunaan dana secara real-time.",
            logo: "/assets/ikhOne-logo.png",
            showcaseImage: "/assets/ikhOne-showcase.png",
            grad: "from-emerald-500 to-teal-400",
            stats: ["Free for Mosques", "Real-time Transparency"],
            features: ["Digital Infaq Tracking", "Automated Prayer Times", "Mosque Management System", "Jamaah Information Hub", "Activity & Event Scheduling"]
        }
    ];

    return (
        <section id="products" className="py-20 md:py-32 bg-black relative overflow-hidden">
            {/* Background glow for transition */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="container px-4 md:px-6 mx-auto relative z-10">
                <SectionHeading
                    subtitle="Our Masterpieces"
                    title="Produk Unggulan"
                    description="Inovasi yang kami bangun dari nol untuk menjawab tantangan nyata industri."
                    align="center"
                    color="cyan"
                />

                <div className="space-y-20 md:space-y-32">
                    {products.map((prod) => (
                        <div key={prod.id} className={`flex flex-col ${prod.rev ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-16 group`}>

                            {/* Visual Card */}
                            {/* Visual Card (Harmonized) */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7 }}
                                className="flex-1 w-full relative group/card"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${prod.grad} opacity-20 blur-[80px] rounded-full group-hover/card:opacity-30 transition-opacity duration-700`} />

                                <div className="relative aspect-video w-full rounded-[2.5rem] overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl">
                                    {/* Showcase Background */}
                                    <Image
                                        src={prod.showcaseImage}
                                        alt={`${prod.name} Showcase`}
                                        fill
                                        className="object-cover opacity-80 group-hover/card:opacity-100 group-hover/card:scale-105 transition-all duration-700"
                                    />

                                    {/* Gradient Overlay for logo contrast */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                                    {/* Logo Overlay */}
                                    <div className="absolute bottom-6 left-6 z-10 p-4 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 flex items-center gap-4">
                                        <div className="relative w-12 h-12">
                                            <Image
                                                src={prod.logo}
                                                alt={`${prod.name} Logo`}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="hidden sm:block">
                                            <div className="text-white font-bold text-sm tracking-widest uppercase">{prod.name}</div>
                                            <div className="h-[2px] w-full bg-gradient-to-r from-cyan-500 to-transparent mt-1" />
                                        </div>
                                    </div>

                                    {/* Floating Stats (More minimal) */}
                                    <div className="absolute top-4 right-4 md:top-6 md:right-6 flex flex-col gap-2 items-end">
                                        {prod.stats.map((stat, i) => (
                                            <div key={i} className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[9px] md:text-[10px] font-bold text-white tracking-wider flex items-center gap-2 shadow-lg">
                                                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                                                {stat}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>

                            {/* Content Side */}
                            <div className="flex-1 space-y-4 md:space-y-8">
                                <div>
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: true }}
                                        className="inline-block px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-cyan-400 text-xs font-bold tracking-widest uppercase mb-4"
                                    >
                                        {prod.category}
                                    </motion.div>
                                    <motion.h3
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        className="text-4xl sm:text-5xl md:text-6xl font-bold text-white font-orbitron mb-2"
                                    >
                                        {prod.name}
                                    </motion.h3>
                                    <h4 className={`text-xl md:text-2xl font-light bg-gradient-to-r ${prod.grad} bg-clip-text text-transparent`}>
                                        {prod.tagline}
                                    </h4>
                                </div>

                                <motion.p
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    className="text-base md:text-lg text-gray-400 leading-relaxed border-l-2 border-white/10 pl-6"
                                >
                                    {prod.description}
                                </motion.p>

                                <motion.button
                                    onClick={() => setSelectedProject(prod)}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    className="group flex items-center gap-3 text-white font-bold hover:text-cyan-400 transition-colors cursor-pointer"
                                >
                                    <span>Pelajari Selengkapnya</span>
                                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </motion.button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <ProjectModal
                project={selectedProject}
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
}
