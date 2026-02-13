"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Globe, Menu } from "lucide-react";
import { useState } from "react";
import ApplyModal from "./ApplyModal";

export default function Navbar() {
    const [isApplyOpen, setIsApplyOpen] = useState(false);

    return (
        <>
            <ApplyModal isOpen={isApplyOpen} onClose={() => setIsApplyOpen(false)} />
            <nav className="w-full py-4 md:py-8 px-4 md:px-10 bg-white border-b border-gray-100">
                <div className="max-w-[1400px] mx-auto flex items-center justify-between">

                    {/* LOGO - Big and Clearly Visible */}
                    <Link href="/" className="flex items-center gap-4 group">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                        >
                            <img
                                src="/images/logok.png?v=2"
                                alt="Kurungi Education"
                                className="h-20 md:h-28 lg:h-36 w-auto object-contain drop-shadow-[0_0_15px_rgba(255,191,0,0.4)]"
                                style={{ transform: "scale(2.9) translate(0px, 0px)" }}
                            />
                        </motion.div>
                    </Link>

                    {/* CENTER MENU - Clean Typography */}
                    <div className="hidden lg:flex items-center gap-10">
                        {['Services', 'Colleges', 'Support'].map((item) => (
                            <Link
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="relative text-sm font-bold uppercase tracking-[0.2em] text-[#1D1D1F]/70 hover:text-black transition-colors group"
                            >
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-px bg-black transition-all duration-300 group-hover:w-full" />
                            </Link>
                        ))}
                    </div>

                    {/* RIGHT ACTIONS */}
                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-6 text-[#1D1D1F]/70">
                            <button className="hover:text-black transition-colors">
                                <Search size={22} />
                            </button>
                            <button className="flex items-center gap-2 hover:text-black transition-colors">
                                <Globe size={18} />
                                <span className="text-xs font-bold">EN</span>
                            </button>
                        </div>

                        <button
                            onClick={() => setIsApplyOpen(true)}
                            className="h-10 md:h-12 px-4 md:px-8 rounded-full bg-black text-white font-bold text-xs md:text-sm uppercase tracking-wider hover:bg-gray-800 transition-all shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                        >
                            <span className="flex items-center h-full">Apply</span>
                        </button>

                        {/* Mobile Toggle */}
                        <button className="lg:hidden text-black">
                            <Menu size={28} />
                        </button>
                    </div>

                </div>
            </nav>
        </>
    );
}
