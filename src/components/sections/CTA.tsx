"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import ApplyModal from "../ApplyModal";

export default function CTA() {
    const [isApplyOpen, setIsApplyOpen] = useState(false);

    return (
        <>
            <ApplyModal isOpen={isApplyOpen} onClose={() => setIsApplyOpen(false)} />
            <section className="py-20 px-6 max-w-7xl mx-auto">
                <div className="bg-kurungi-dark rounded-[2.5rem] p-12 md:p-24 relative overflow-hidden text-center">

                    {/* Background Gradients */}
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-kurungi-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
                            Start Your College Journey With Confidence.
                        </h2>
                        <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
                            Get expert counseling, college shortlisting, and admission support completely free of charge.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => setIsApplyOpen(true)}
                                className="h-14 px-10 rounded-full bg-kurungi-gradient text-white font-bold hover:shadow-glow hover:scale-105 transition-all flex items-center justify-center gap-2"
                            >
                                Book Free Session <ArrowRight size={20} />
                            </button>
                            <button
                                onClick={() => setIsApplyOpen(true)}
                                className="h-14 px-10 rounded-full bg-white/10 text-white font-bold hover:bg-white hover:text-kurungi-dark transition-all backdrop-blur-sm"
                            >
                                Talk to an Expert
                            </button>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
}
