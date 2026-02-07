"use client";

import { Star } from "lucide-react";

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 px-6 md:px-6 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-phoenix-dark mb-6">Student Success Stories</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="relative rounded-3xl overflow-hidden h-[400px] border-4 border-white shadow-card group">
                        <img src={`https://images.unsplash.com/photo-1544963227-303986a7791e?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-phoenix-dark/90 via-phoenix-dark/40 to-transparent p-8 flex flex-col justify-end">
                            <div className="flex text-phoenix-accent mb-2">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-white text-lg font-medium leading-relaxed mb-4">"Phoenix Education guided me flawlessly. I got my seat in Top Engineering College without donation."</p>
                            <div>
                                <h4 className="text-white font-bold text-lg">Ananya S.</h4>
                                <p className="text-gray-300 text-sm">BIT College, Trichy</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
