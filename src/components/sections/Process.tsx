"use client";

import { motion } from "framer-motion";

export default function FeaturedStats() {
    return (
        <section className="py-12 px-4 md:px-6 max-w-[1400px] mx-auto">
            <div className="bg-[#1D1D1F] rounded-[2.5rem] p-8 md:p-16 text-center text-white relative overflow-hidden group">

                {/* Background Texture (Teal Streak) */}
                <div className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none transition-transform duration-1000 group-hover:scale-110" style={{ backgroundImage: 'url(/images/textures/teal-streak.png)', backgroundSize: 'cover', backgroundPosition: 'center' }} />

                <div className="relative z-10 max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-6xl font-semibold mb-4 md:mb-6">Trusted by Families.</h2>
                    <p className="text-base md:text-xl text-gray-400 mb-10 md:mb-16">
                        Over a decade of excellence in guiding students to their dream careers.
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
                        {[
                            { val: "10k+", label: "Students" },
                            { val: "200+", label: "Partners" },
                            { val: "100%", label: "Satisfaction" },
                            { val: "12+", label: "Years" }
                        ].map((stat, i) => (
                            <div key={i}>
                                <div className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-600 mb-1 md:mb-2">
                                    {stat.val}
                                </div>
                                <div className="text-[10px] md:text-sm font-medium text-gray-500 uppercase tracking-widest">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
