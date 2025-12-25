"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Laptop, Layout, Code2, Cpu, ArrowUpRight } from "lucide-react";
import { MouseEvent } from "react";

const services = [
    {
        title: "High-Impact Landing Pages",
        subtitle: "Konversi Maksimal",
        desc: "Bukan sekadar halaman web. Kami merancang mesin konversi visual yang memukau audiens Anda dalam 3 detik pertama.",
        icon: Layout,
        color: "from-cyan-500 to-blue-500"
    },
    {
        title: "Premium Corporate Identity",
        subtitle: "Kredibilitas Digital",
        desc: "Representasi digital kelas dunia untuk brand Anda. Desain elegan, performa cepat, dan narasi yang kuat.",
        icon: Laptop,
        color: "from-violet-500 to-fuchsia-500"
    },
    {
        title: "Complex Web Architectures",
        subtitle: "Custom Development",
        desc: "Solusi B2B/B2C yang dibangun spesifik untuk proses bisnis Anda. Scalable, secure, dan high-performance.",
        icon: Code2,
        color: "from-emerald-400 to-cyan-500"
    }
];

import { useContact } from "@/context/ContactContext";
import { SectionHeading } from "@/components/ui/section-heading";

function SpotlightCard({ svc, index }: { svc: any, index: number }) {
    const { openForm } = useContact();
    let mouseX = useMotionValue(0);
    let mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
        let { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            onMouseMove={handleMouseMove}
            className="group relative rounded-[2.5rem] bg-white/[0.02] border border-white/10 overflow-hidden hover:border-white/10 transition-colors duration-500"
        >
            {/* Spotlight Gradient */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                          650px circle at ${mouseX}px ${mouseY}px,
                          rgba(6, 182, 212, 0.15),
                          transparent 80%
                        )
                    `,
                }}
            />
            {/* Spotlight Border */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                          650px circle at ${mouseX}px ${mouseY}px,
                          rgba(6, 182, 212, 0.4),
                          transparent 80%
                        )
                    `,
                }}
            />

            <div className="relative h-full p-6 md:p-10 flex flex-col z-10">
                <div className="mb-8 relative">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white text-xl border border-white/10 group-hover:scale-110 transition-transform duration-500">
                        <svc.icon className="w-8 h-8 text-cyan-400" />
                    </div>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 font-orbitron">{svc.title}</h3>
                <span className={`text-sm font-bold bg-gradient-to-r ${svc.color} bg-clip-text text-transparent uppercase tracking-wider mb-6 block w-max`}>{svc.subtitle}</span>

                <p className="text-gray-400 leading-relaxed mb-auto">
                    {svc.desc}
                </p>

                <button
                    onClick={openForm}
                    className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between group/btn cursor-pointer w-full text-left"
                >
                    <span className="text-white font-medium group-hover/btn:text-cyan-400 transition-colors">Start Project</span>
                    <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover/btn:text-cyan-400 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-all" />
                </button>
            </div>
        </motion.div>
    );
}

export function Services() {
    return (
        <section id="services" className="py-20 md:py-32 relative overflow-hidden bg-black border-t border-white/10">
            {/* Background Gradients */}
            <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-cyan-950/[0.05] blur-[150px] rounded-full pointer-events-none" />

            <div className="container px-4 md:px-6 mx-auto relative z-10">
                <SectionHeading
                    subtitle="Tailored Solutions"
                    title="Custom Excellence"
                    description="Ketika template tidak lagi cukup. Kami membangun solusi yang pas untuk ambisi Anda."
                    align="center"
                    color="violet"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {services.map((svc, i) => (
                        <SpotlightCard key={i} svc={svc} index={i} />
                    ))}
                </div>

                <div className="mt-20 md:mt-32 p-8 md:p-12 rounded-[3rem] bg-gradient-to-r from-cyan-950/10 to-violet-950/10 border border-white/5 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
                    <Cpu className="w-32 h-32 text-white/[0.02] absolute -bottom-8 -right-8 rotate-12" />

                    <blockquote className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light text-white max-w-4xl mx-auto italic leading-normal font-inter">
                        <span className="text-cyan-500">“</span>
                        Kami menerjemahkan <span className="text-white font-semibold">visi Anda</span> ke dalam <span className="text-white font-semibold">solusi digital</span> yang <span className="text-cyan-400 font-bold">relevan hari ini</span>, dan <span className="text-cyan-400 font-bold">siap berkembang esok hari</span>.
                        <span className="text-cyan-500">”</span>
                    </blockquote>
                </div>
            </div>
        </section>
    );
}
