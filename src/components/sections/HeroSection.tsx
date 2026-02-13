"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Smartphone, Globe, Shield } from "lucide-react";
import { useState } from "react";
import ApplyModal from "../ApplyModal";

export default function HeroSection() {
    const [isApplyOpen, setIsApplyOpen] = useState(false);

    return (
        <>
            <ApplyModal isOpen={isApplyOpen} onClose={() => setIsApplyOpen(false)} />
            <section className="px-4 md:px-6 py-6 max-w-[1400px] mx-auto relative z-10">

                {/* MAIN HERO CARD - Apple/Bento Style */}
                <div className="relative w-full h-[80vh] min-h-[600px] max-h-[850px] rounded-[3rem] overflow-hidden shadow-2xl group border border-white/40">

                    {/* Background Video/GIF - Dynamic, Cinematic */}
                    <img
                        src="/video2.gif"
                        alt="Education Reimagined"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    {/* Overlay - Apple-like gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    {/* Content Container - Centered Bottom */}
                    <div className="absolute inset-0 px-8 md:px-16 pb-16 md:pb-20 flex flex-col justify-end items-center text-center">

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="max-w-3xl relative z-10"
                        >
                            <h1 className="text-4xl md:text-6xl lg:text-8xl font-semibold text-white tracking-tight mb-4 md:mb-6">
                                Education. <br />
                                <span className="text-gray-300">Reimagined.</span>
                            </h1>

                            <p className="text-base md:text-xl lg:text-2xl text-gray-200 max-w-2xl mx-auto leading-relaxed mb-8 md:mb-10 font-medium px-4">
                                Premier admission consultancy for engineering and medical aspirants in Tamil Nadu.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 px-4">
                                <button
                                    onClick={() => setIsApplyOpen(true)}
                                    className="w-full sm:w-auto h-12 md:h-14 px-6 md:px-8 rounded-full bg-white text-black font-semibold text-base md:text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2"
                                >
                                    Book Consultation <ArrowRight size={20} />
                                </button>
                                <button className="w-full sm:w-auto h-12 md:h-14 px-6 md:px-8 rounded-full bg-black/30 backdrop-blur-md text-white font-medium text-base md:text-lg border border-white/20 hover:bg-black/40 transition-colors">
                                    View Colleges
                                </button>
                            </div>
                        </motion.div>

                    </div>

                </div>
            </section>
        </>
    );
}
