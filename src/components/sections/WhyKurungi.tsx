"use client";

import { motion } from "framer-motion";
import { ShieldCheck, TrendingUp, Users, Award, Zap, BookOpen } from "lucide-react";

const FeatureBlock = ({ icon, title, desc }: { icon: any, title: string, desc: string }) => (
    <div className="relative rounded-[2rem] p-10 overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-500 h-full border border-white/10">

        {/* Background Texture (Dark Mesh) */}
        <div className="absolute inset-0 bg-black">
            <div className="absolute inset-0 opacity-40 transition-transform duration-700" style={{ backgroundImage: 'url(/images/textures/dot-mesh.png)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent opacity-90" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full">
            <div className="relative w-14 h-14 rounded-2xl bg-black/60 backdrop-blur-xl flex items-center justify-center mb-6 text-white border border-white/20 shadow-inner transition-transform duration-300 overflow-hidden">
                <div className="absolute inset-0 opacity-50 transition-transform duration-1000 group-hover:rotate-45" style={{ backgroundImage: 'url(/images/textures/icon-bg.png)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div className="relative z-10">{icon}</div>
            </div>

            <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{title}</h3>
            <p className="text-gray-400 leading-relaxed text-sm font-medium">{desc}</p>
        </div>
    </div>
);

export default function WhyKurungi() {
    return (
        <section id="mentorship" className="py-24 px-4 md:px-6 max-w-[1400px] mx-auto">

            <div className="mb-20">
                <h2 className="text-5xl md:text-7xl font-semibold tracking-tight text-[#1D1D1F] mb-6">
                    Why Kurungi?
                </h2>
                <p className="text-2xl text-gray-500 max-w-2xl font-medium">
                    We don't just process admissions. We architect careers with precision, integrity, and deep industry intelligence.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {/* LARGE FEATURE - LEFT */}
                <div className="md:col-span-2 bg-black rounded-[2.5rem] p-12 text-white relative overflow-hidden flex flex-col justify-between min-h-[500px] shadow-2xl transition-shadow">

                    {/* Background Texture (Curved Abstract) */}
                    <div className="absolute inset-0">
                        <div className="absolute inset-0 opacity-60 transition-transform duration-1000" style={{ backgroundImage: 'url(/images/textures/curved-abstract.png)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
                    </div>

                    <div className="relative z-10">
                        {/* Icon with Texture */}
                        <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-xl flex items-center justify-center mb-8 border border-white/20 relative overflow-hidden shadow-inner">
                            <div className="absolute inset-0 opacity-60" style={{ backgroundImage: 'url(/images/textures/icon-bg.png)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
                            <div className="relative z-10"><ShieldCheck size={32} /></div>
                        </div>

                        <h3 className="text-4xl font-semibold mb-4">Zero Capitation. <br />100% Transparent.</h3>
                        <p className="text-gray-300 text-lg max-w-md font-medium leading-relaxed">
                            We stand against hidden fees. Our admissions are purely merit-based and quota-aligned, ensuring you pay only the official tuition fees.
                        </p>
                    </div>

                    <div className="relative z-10 mt-12">
                        <button className="px-8 py-3 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-colors shadow-lg">
                            View Fee Structures
                        </button>
                    </div>
                </div>

                {/* TALL FEATURE - RIGHT */}
                <div className="md:col-span-1 bg-black rounded-[2.5rem] p-10 text-white relative overflow-hidden flex flex-col shadow-2xl transition-shadow">

                    {/* Background Video */}
                    <div className="absolute inset-0 z-0">
                        {/* Dark Overlay for Readability */}
                        <div className="absolute inset-0 bg-black/40 z-10" />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10" />
                        <video
                            src="/images/video1.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover opacity-80"
                        />
                    </div>

                    <div className="relative z-20 flex-1">
                        <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-xl flex items-center justify-center mb-6 text-white border border-white/20 relative overflow-hidden shadow-inner transition-transform duration-300">
                            <img
                                src="/images/textures/icon-bg.png"
                                alt="Icon BG"
                                className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
                            />
                            <div className="relative z-10"><TrendingUp size={32} /></div>
                        </div>
                        <h3 className="text-3xl font-semibold mb-3">Placement <br />Focus</h3>
                        <p className="opacity-90 text-sm leading-relaxed font-medium">
                            We partner only with colleges that have a trusted placement record of 90%+. Your degree must yield a career.
                        </p>
                    </div>
                    <div className="relative z-20 mt-8 bg-black/60 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
                        <div className="text-3xl font-bold mb-1 text-white">₹42 LPA</div>
                        <div className="text-xs uppercase tracking-wider text-gray-400">Highest Package 2024</div>
                    </div>
                </div>

                {/* GRID FEATURES (Bottom Row) */}
                <FeatureBlock
                    icon={<Users size={24} />}
                    title="Personalized Mentorship"
                    desc="One-on-one counseling sessions to map your strengths to the right course and college."
                />
                <FeatureBlock
                    icon={<Award size={24} />}
                    title="Scholarship Support"
                    desc="We help identify and apply for merit-based scholarships and government aid programs."
                />
                <FeatureBlock
                    icon={<BookOpen size={24} />}
                    title="Post-Admission Care"
                    desc="Our support doesn't end at the gate. We assist with hostel booking and initial settlement."
                />

            </div>

        </section>
    );
}
