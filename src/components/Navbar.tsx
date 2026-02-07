"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Globe, Menu } from "lucide-react";

export default function Navbar() {
    return (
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
                            src="/logo.png"
                            alt="Phoenix Education"
                            className="h-16 md:h-20 lg:h-28 w-auto object-contain drop-shadow-[0_0_15px_rgba(255,191,0,0.4)]"
                        />
                    </motion.div>
                </Link>

                {/* CENTER MENU - Clean Typography */}
                <div className="hidden lg:flex items-center gap-10">
                    {['Services', 'Colleges', 'Training', 'Support'].map((item) => (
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

                    <Link
                        href="#apply"
                        className="h-10 md:h-12 px-4 md:px-8 rounded-full bg-black text-white font-bold text-xs md:text-sm uppercase tracking-wider hover:bg-gray-800 transition-all shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                    >
                        <span className="flex items-center h-full">Apply</span>
                    </Link>

                    {/* Mobile Toggle */}
                    <button className="lg:hidden text-black">
                        <Menu size={28} />
                    </button>
                </div>

            </div>
        </nav>
    );
}
