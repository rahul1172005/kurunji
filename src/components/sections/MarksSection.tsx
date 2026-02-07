"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function FeaturedCourses() {
    const courses = [
        {
            category: "Engineering",
            title: "Robotics & AI Masterclass",
            image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
            price: "$499"
        },
        {
            category: "Business",
            title: "Global Leadership MBA",
            image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
            price: "$899"
        },
        {
            category: "Design",
            title: "Creative Art Direction",
            image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800",
            price: "$350"
        }
    ];

    return (
        <section className="bg-amar-bg text-amar-text py-20 px-6 md:px-20 border-t border-amar-text/10">

            <div className="mb-16">
                <h2 className="text-4xl md:text-6xl font-bold uppercase leading-none tracking-tighter mb-4">
                    Curated <span className="text-amar-teal">Courses</span>
                </h2>
                <div className="w-full h-px bg-amar-text/20 mt-8" />
            </div>

            <div className="flex flex-col gap-12">
                {courses.map((course, idx) => (
                    <div key={idx} className="group relative flex flex-col md:flex-row items-center gap-8 md:gap-16 pb-12 border-b border-amar-text/10 last:border-0 cursor-pointer">

                        {/* Index Number */}
                        <span className="text-xs font-bold tracking-widest text-amar-muted/50 hidden md:block">
                            0{idx + 1}
                        </span>

                        {/* Image Reveal on Hover */}
                        <div className="w-full md:w-64 h-40 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-500">
                            <img src={course.image} alt={course.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-amar-teal/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 text-center md:text-left">
                            <span className="text-xs font-bold uppercase tracking-widest text-amar-accent block mb-2">{course.category}</span>
                            <h3 className="text-3xl md:text-4xl font-bold uppercase leading-none group-hover:text-amar-teal transition-colors">
                                {course.title}
                            </h3>
                        </div>

                        {/* Action */}
                        <div className="flex items-center gap-4">
                            <span className="text-xl font-serif italic text-amar-muted">{course.price}</span>
                            <div className="w-12 h-12 border border-amar-text/30 rounded-full flex items-center justify-center group-hover:bg-amar-text group-hover:text-amar-bg transition-all duration-300">
                                <ArrowUpRight size={20} />
                            </div>
                        </div>

                    </div>
                ))}
            </div>

            <div className="mt-16 text-center">
                <button className="border-b border-amar-text/50 pb-1 text-sm uppercase tracking-widest hover:text-amar-accent hover:border-amar-accent transition-colors">
                    View All Programs
                </button>
            </div>

        </section>
    );
}
