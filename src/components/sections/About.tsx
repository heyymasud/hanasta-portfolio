"use client";

import { motion } from "framer-motion";
import { Target, Zap, Fingerprint } from "lucide-react";
import { MolecularScene } from "../ui/molecular-scene";
import { SectionHeading } from "@/components/ui/section-heading";

const philosophies = [
    {
        icon: Target,
        title: "Unrelenting Mastery",
        subtitle: "Dominasi Tanpa Kompromi",
        desc: "Mediokritas adalah musuh kami. Kami mengasah setiap piksel dan baris kode hingga mencapai presisi mutlak, memastikan bisnis Anda tidak sekadar hadir, tapi memimpin.",
        color: "from-cyan-500/20 to-blue-500/20"
    },
    {
        icon: Fingerprint,
        title: "Digital Empathy",
        subtitle: "Teknologi yang 'Bernyawa'",
        desc: "Algoritma itu dingin. Kami meniupkan 'jiwa' ke dalamnya, menciptakan interaksi digital yang tak hanya canggih, tapi juga memahami detak jantung pelanggan Anda.",
        color: "from-violet-500/20 to-purple-500/20"
    },
    {
        icon: Zap,
        title: "Exponential Evolution",
        subtitle: "Ledakan Pertumbuhan",
        desc: "Kami tidak mendesain untuk hari ini. Kami membangun fondasi yang siap menampung ambisi Anda sepuluh tahun ke depan. Scalable. Unstoppable.",
        color: "from-fuchsia-500/20 to-pink-500/20"
    }
];

export function About() {
    return (
        <section id="about" className="py-20 md:py-32 relative bg-black">
            <div className="container px-4 md:px-6 mx-auto">

                <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center mb-20 md:mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <SectionHeading
                            subtitle="The Hanasta DNA"
                            title={
                                <>
                                    We Don't Just Build Apps.<br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">We Build with Purpose</span>
                                </>
                            }
                            description={
                                <>
                                    Setiap keputusan kami berangkat dari visi Anda. <br />
                                    Kami membangun produk yang bekerja untuk tujuan bisnis Anda, hari ini dan ke depan. <br />
                                    Kami terlibat secara menyeluruh, berpikir jangka panjang, dan terus menyempurnakan sampai hasilnya bukan hanya terlihat bagus, tapi harus tepat.
                                </>
                            }
                            align="left"
                            color="cyan"
                            className="mb-8"
                        />

                        <div className="flex flex-col gap-4 border-l-2 border-white/10 pl-6">
                            <p className="text-lg text-gray-300 italic">
                                "Your vision is our blueprint. Your success is our obsession."
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="aspect-square rounded-[3rem] bg-black/50 border border-white/10 p-8 md:p-12 flex flex-col justify-end relative overflow-hidden group hover:border-cyan-500/30 transition-colors duration-500">

                            {/* Radial Glow Background */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan-900/10 blur-[80px] rounded-full" />

                            {/* 3D Scene Background */}
                            <MolecularScene />

                            {/* Stronger Bottom Gradient for Text Readability */}
                            <div className="absolute bottom-0 left-0 w-full h-3/4 bg-gradient-to-t from-black via-black/90 to-transparent z-10 pointer-events-none" />

                            <div className="relative z-20 pointer-events-none mb-2">
                                <span className="text-[5rem] font-orbitron font-bold text-white/[0.03] absolute -top-24 -left-6 select-none leading-none tracking-tighter">VISION</span>
                                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 relative drop-shadow-lg">The Blueprint</h3>
                                <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-violet-500 mb-6" />
                                <p className="text-gray-200 text-base md:text-lg leading-relaxed drop-shadow-md">
                                    Menciptakan ekosistem di mana batas antara <span className="text-cyan-400 font-bold">imajinasi bisnis</span> dan <span className="text-violet-400 font-bold">realitas digital</span> tidak lagi ada.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Philosophy Cards */}
                <div id="philosophy">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <h3 className="text-3xl sm:text-4xl md:text-5xl font-orbitron font-bold text-white mb-6">Our Core Philosophy</h3>
                        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
                            Tiga pilar tak tergoyahkan yang menjadi ruh di setiap baris kode kami.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                        {philosophies.map((item, idx) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15, duration: 0.6 }}
                                className={`group relative p-6 md:p-10 rounded-[2.5rem] bg-gradient-to-b ${item.color} border border-white/5 overflow-hidden hover:border-white/20 transition-all duration-500`}
                            >
                                {/* Hover glow effect */}
                                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative z-10">
                                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-8 text-white group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-lg">
                                        <item.icon className="w-6 h-6 md:w-8 md:h-8" />
                                    </div>

                                    <h4 className="text-xl md:text-2xl font-bold text-white mb-2">{item.title}</h4>
                                    <div className="h-[1px] w-12 bg-white/20 my-4 group-hover:w-full group-hover:bg-cyan-500/50 transition-all duration-500" />
                                    <span className="text-sm font-bold text-cyan-300 tracking-wider uppercase mb-6 block">{item.subtitle}</span>

                                    <p className="text-sm md:text-base text-gray-300 leading-relaxed font-light">
                                        {item.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
