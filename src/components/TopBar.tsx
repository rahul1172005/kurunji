"use client";

import { Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function TopBar() {
    return (
        <div className="bg-owly-primary text-gray-300 py-3 text-xs border-b border-white/10 hidden md:block">
            <div className="container mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                        <Phone size={14} className="text-owly-secondary" />
                        <span>(00) 123 456 789</span>
                    </div>
                    <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                        <Mail size={14} className="text-owly-secondary" />
                        <span>hello@owlytutor.com</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-4 border-r border-white/10 pr-4">
                        <a href="#" className="hover:text-owly-secondary transition-colors"><Facebook size={14} /></a>
                        <a href="#" className="hover:text-owly-secondary transition-colors"><Twitter size={14} /></a>
                        <a href="#" className="hover:text-owly-secondary transition-colors"><Instagram size={14} /></a>
                        <a href="#" className="hover:text-owly-secondary transition-colors"><Linkedin size={14} /></a>
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="#" className="hover:text-white transition-colors">Login</a>
                        <a href="#" className="hover:text-white transition-colors">Register</a>
                    </div>
                </div>
            </div>
        </div>
    );
}
