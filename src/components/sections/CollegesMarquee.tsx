"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { GraduationCap } from "lucide-react";

// Triple Fallback System: Local -> Remote -> Text Monogram
const colleges = [
    {
        name: "IIT Madras",
        short: "IITM",
        local: "/colleges/iitm.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/6/69/IIT_Madras_Logo.svg"
    },
    {
        name: "Anna University",
        short: "AU",
        local: "/colleges/anna.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/4/4e/Anna_University_Logo.svg"
    },
    {
        name: "NIT Trichy",
        short: "NITT",
        local: "/colleges/nitt.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/4/4e/NIT_Trichy_Logo.png"
    },
    {
        name: "VIT Vellore",
        short: "VIT",
        local: "/colleges/vit.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c5/Vellore_Institute_of_Technology_seal_2017.svg/512px-Vellore_Institute_of_Technology_seal_2017.svg.png"
    },
    {
        name: "SRM University",
        short: "SRM",
        local: "/colleges/srm.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/f/fe/Srmseal.png"
    },
    {
        name: "Amrita University",
        short: "AMRITA",
        local: "/colleges/amrita.png",
        remote: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Amrita_Vishwa_Vidyapeetham_Logo.svg/512px-Amrita_Vishwa_Vidyapeetham_Logo.svg.png"
    },
    {
        name: "PSG Tech",
        short: "PSG",
        local: "/colleges/psg.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/5/5e/PSG_College_of_Technology_logo.png"
    },
    {
        name: "SSN College",
        short: "SSN",
        local: "/colleges/ssn.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/8/87/SSN_College_of_Engineering_Logo.png"
    },
    {
        name: "SASTRA University",
        short: "SASTRA",
        local: "/colleges/sastra.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/e/e3/Shanmugha_Arts_Science_Technology_and_Research_Academy_logo.png"
    },
    {
        name: "Rajalakshmi Engineering College",
        short: "REC",
        local: "/colleges/rec.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/7/7c/Rajalakshmi_Engineering_College_logo.png"
    },
    {
        name: "Panimalar Engineering College",
        short: "PANIMALAR",
        local: "/colleges/panimalar.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/e/e5/Panimalar_Engineering_College_logo.png"
    },
    {
        name: "Saveetha Engineering College",
        short: "SAVEETHA",
        local: "/colleges/saveetha.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/3/3f/Saveetha_Engineering_College_logo.png"
    },
    {
        name: "S.A. Engineering College",
        short: "SAEC",
        local: "/colleges/saec.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/3/3c/S.A._Engineering_College_logo.png"
    },
    {
        name: "Madras Christian College",
        short: "MCC",
        local: "/colleges/mcc.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5a/Madras_Christian_College_Logo.png/512px-Madras_Christian_College_Logo.png"
    },
    {
        name: "D.G. Vaishnav College",
        short: "DGVC",
        local: "/colleges/dgvc.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/3/3e/Dwaraka_Doss_Goverdhan_Doss_Vaishnav_College_logo.png"
    },
    {
        name: "Chennai Institute of Technology",
        short: "CIT",
        local: "/colleges/cit.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/6/68/Chennai_Institute_of_Technology_logo.png"
    },
    {
        name: "Vel Tech University",
        short: "VELTECH",
        local: "/colleges/veltech.png",
        remote: "https://upload.wikimedia.org/wikipedia/en/c/ca/Vel_Tech_Dr._RR_%26_Dr._SR_University_logo.png"
    }
];

const LogoCard = ({ college }: { college: typeof colleges[0] }) => {
    const [imgSrc, setImgSrc] = useState(college.local);
    const [hasError, setHasError] = useState(false);

    const handleError = () => {
        if (imgSrc === college.local) {
            setImgSrc(college.remote);
        } else {
            setHasError(true);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center shrink-0 group w-48">
            {/* Logo Card */}
            <div className="w-36 h-36 p-8 bg-white rounded-[2.5rem] shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-gray-100/50 flex items-center justify-center transition-all duration-500 relative overflow-hidden group-hover:border-blue-100">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                {!hasError ? (
                    <motion.img
                        src={imgSrc}
                        alt={college.name}
                        className="w-full h-full object-contain relative z-10 transition-all duration-500"
                        onError={handleError}
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50/50 rounded-2xl text-gray-400 relative z-10">
                        <GraduationCap size={28} className="mb-2 opacity-30" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">{college.short}</span>
                    </div>
                )}
            </div>
            {/* Name Label */}
            <span className="text-[10px] font-bold mt-5 text-gray-400 uppercase tracking-widest group-hover:text-black transition-colors text-center w-full px-4">
                {college.name}
            </span>
        </div>
    );
};

export default function CollegesMarquee() {
    return (
        <section id="colleges" className="py-24 bg-white overflow-hidden relative border-b border-gray-100/50">

            {/* Subtle Background Accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50/30 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-amber-50/20 blur-[100px] rounded-full" />
            </div>

            {/* Gradient Fades for Smooth Edges - Hidden on Mobile */}
            <div className="hidden md:block absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-white via-white/80 to-transparent z-20 pointer-events-none" />
            <div className="hidden md:block absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-white via-white/80 to-transparent z-20 pointer-events-none" />

            {/* Header */}
            <div className="max-w-[1400px] mx-auto px-6 mb-16 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block py-2 px-5 rounded-full bg-gray-50 text-black text-[10px] font-black uppercase tracking-[0.3em] mb-6 border border-gray-100 shadow-sm">
                        Enterprise Partners
                    </span>
                    <h3 className="text-4xl md:text-5xl font-semibold text-[#1D1D1F] tracking-tight leading-tight">
                        Admission Partners <br className="hidden md:block" /> & Top Colleges.
                    </h3>
                </motion.div>
            </div>

            {/* Marquee Track */}
            <div className="flex w-full overflow-hidden select-none relative z-10">
                <motion.div
                    className="flex items-center gap-16 px-8"
                    animate={{ x: "-100%" }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                >
                    {[...colleges, ...colleges].map((college, i) => (
                        <LogoCard key={i} college={college} />
                    ))}
                </motion.div>
                <motion.div
                    className="flex items-center gap-16 px-8"
                    animate={{ x: "-100%" }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                >
                    {[...colleges, ...colleges].map((college, i) => (
                        <LogoCard key={`dup-${i}`} college={college} />
                    ))}
                </motion.div>
            </div>

        </section>
    );
}
