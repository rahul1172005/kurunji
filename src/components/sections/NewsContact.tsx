"use client";

import { motion } from "framer-motion";
import { Mail, Newspaper, ArrowRight } from "lucide-react";

export default function NewsContact() {
    return (
        <section id="support" className="py-12 md:py-20 px-4 md:px-6 max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

                {/* NEWS CENTER CARD */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative h-[500px] md:h-[600px] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden group cursor-pointer shadow-2xl border border-white/10 bg-black"
                >
                    <img
                        src="/images/textures/blue-smooth.png"
                        alt="News Center"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 opacity-90"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

                    <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 lg:p-16">
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-3 md:mb-4 tracking-tight">Newsroom.</h3>
                        <p className="text-base md:text-lg text-gray-200 mb-6 md:mb-8 max-w-sm font-medium">Latest updates on TNEA counselling, NEET scores, and college rankings.</p>
                        <div className="flex items-center gap-3 md:gap-4 group-hover:gap-6 transition-all duration-300">
                            <span className="text-white font-bold text-base md:text-lg">Read Stories</span>
                            <ArrowRight className="text-white" size={20} />
                        </div>
                    </div>
                </motion.div>

                {/* CONTACT US CARD */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative h-[500px] md:h-[600px] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden group cursor-pointer bg-black shadow-2xl border border-white/10"
                >
                    <img
                        src="/images/textures/cosmic-hands.jpg"
                        alt="Contact Us"
                        className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-1000"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

                    <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 lg:p-16">
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-3 md:mb-4 tracking-tight">Get in Touch.</h3>
                        <p className="text-base md:text-lg text-gray-300 mb-6 md:mb-8 max-w-sm font-medium">Have questions about admissions? Our experts are here to help 24/7.</p>
                        <button className="w-full md:w-auto px-8 md:px-10 py-3 md:py-4 rounded-full bg-cyan-600 text-white font-bold text-base md:text-lg hover:bg-cyan-500 transition-all shadow-lg hover:shadow-cyan-500/40 active:scale-95">
                            Contact Support
                        </button>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
