"use client";

import { motion } from "framer-motion";

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

const BentoCard = ({ title, subtitle, bgImage, dark = false, wide = false, delay = 0 }: { title: string, subtitle: string, bgImage: string, dark?: boolean, wide?: boolean, delay?: number }) => (
    <motion.div
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay }}
        className={`relative ${wide ? 'md:col-span-2' : ''} h-[400px] md:h-[500px] rounded-[2.5rem] overflow-hidden group cursor-pointer shadow-[0_20px_40px_-5px_rgba(0,0,0,0.1)] hover:shadow-[0_25px_50px_-10px_rgba(0,0,0,0.15)] transition-all duration-500`}
    >
        <img src={bgImage} alt={title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700" loading="lazy" />

        {/* Refined Gradient Overlay for Text Readability */}
        <div className={`absolute inset-0 bg-gradient-to-t ${dark ? 'from-black/80 via-black/20' : 'from-black/50 via-transparent'} to-transparent opacity-80 group-hover:opacity-90 transition-opacity`} />

        <div className="absolute inset-0 p-10 flex flex-col justify-between">
            <div>
                {/* Top Label (Optional) */}
            </div>

            <div>
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: delay + 0.2 }}
                >
                    <h3 className="text-3xl md:text-4xl font-semibold mb-2 text-white tracking-tight">{title}</h3>
                    <p className="text-lg text-gray-200 max-w-sm font-medium leading-relaxed">{subtitle}</p>
                </motion.div>

                <div className="mt-8 flex items-center gap-4 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    <button className="px-6 py-2.5 bg-black/60 backdrop-blur-xl border border-white/20 rounded-full text-white font-medium text-sm hover:bg-white hover:text-black transition-all">
                        Explore Courses
                    </button>
                </div>
            </div>
        </div>
    </motion.div>
);

export default function ServicesSection() {
    return (
        <section id="services" className="py-24 px-4 md:px-6 max-w-[1400px] mx-auto">

            <div className="mb-16 md:flex md:items-end md:justify-between">
                <motion.div
                    className="max-w-2xl"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-5xl font-semibold text-[#1D1D1F] mb-6 tracking-tight">Diverse Academic Pathways.</h2>
                    <p className="text-xl text-gray-500">
                        From engineering excellence to medical breakthroughs, we guide you to the institutions that define the future.
                    </p>
                </motion.div>
                <div className="hidden md:block">
                    <button className="text-[#1D1D1F] font-semibold border-b border-gray-300 pb-1 hover:border-black transition-colors">View All Services</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                <BentoCard
                    wide={true}
                    title="Engineering"
                    subtitle="Computer Science, AI, Robotics & More in Top TNEA Colleges."
                    bgImage="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000"
                    dark={true}
                    delay={0.1}
                />

                <BentoCard
                    title="Medical"
                    subtitle="MBBS, BDS & Allied Health Sciences."
                    bgImage="/images/medical-bg.png"
                    dark={true}
                    delay={0.2}
                />

                <BentoCard
                    title="Management"
                    subtitle="MBA & PGDM in Premier B-Schools."
                    bgImage="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000"
                    dark={true}
                    delay={0.3}
                />

                <BentoCard
                    wide={true}
                    title="Study Abroad"
                    subtitle="USA, UK, Canada & Australia Admissions."
                    bgImage="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=2000"
                    dark={true}
                    delay={0.4}
                />

            </div>
        </section>
    );
}
