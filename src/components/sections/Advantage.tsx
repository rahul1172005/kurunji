"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Advantage() {
    return (
        <section className="py-24 bg-kurungi-dark relative border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="bg-gradient-to-r from-white/5 to-transparent rounded-3xl p-8 md:p-16 border border-white/10 relative overflow-hidden">

                    {/* Abstract background element */}
                    <div className="absolute -right-20 -top-20 w-96 h-96 bg-kurungi-accent/20 rounded-full blur-[100px]" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="md:w-1/2">
                            <motion.h2
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="text-3xl md:text-5xl font-bold text-white mb-6"
                            >
                                Smart Admissions. <br />
                                <span className="text-kurungi-accent">Lower Capitation.</span>
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-gray-400 text-lg mb-8"
                            >
                                We leverage our long-standing relationships with top management tailored to reduce your financial burden. Why pay more when you can get the same seat for less through ethical negotiation?
                            </motion.p>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-white text-kurungi-dark px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors"
                            >
                                Check Fee Structure
                            </motion.button>
                        </div>

                        <div className="md:w-1/2 space-y-4 w-full">
                            {[
                                "Negotiated Management Quota Fees",
                                "Direct Admission to Top Colleges",
                                "100% Receipt for All Payments",
                                "No Hidden Processing Charges",
                                "Verified Seat Availability"
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center gap-4 bg-black/40 p-4 rounded-xl border border-white/5"
                                >
                                    <CheckCircle2 className="text-kurungi-accent shrink-0" />
                                    <span className="text-white font-medium">{item}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
