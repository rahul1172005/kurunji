"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

export default function Register() {
    return (
        <section className="py-20 bg-owly-primary relative overflow-hidden">
            {/* Background Patterns */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
                    <div className="max-w-xl">
                        <h2 className="text-4xl font-bold text-white mb-4">Register Now and Get a <span className="text-owly-secondary">50% Discount</span></h2>
                        <p className="text-gray-300 text-lg">Get 100 Online Courses for Free. This offer expires soon.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="pl-12 pr-6 py-4 rounded-full w-full sm:w-80 bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-owly-secondary transition-colors"
                            />
                        </div>
                        <button className="bg-owly-secondary text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-owly-primary transition-colors duration-300 shadow-lg shadow-owly-secondary/30 w-full sm:w-auto">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
