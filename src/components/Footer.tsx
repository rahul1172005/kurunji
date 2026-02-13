import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
            <div className="max-w-[1400px] mx-auto px-6">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">

                    {/* BRAND & NEWSLETTER */}
                    <div className="lg:col-span-5">
                        <Link href="/" className="inline-block mb-6">
                            <img
                                src="/images/logok.png?v=2"
                                alt="Kurungi logo"
                                className="h-28 md:h-40 w-auto object-contain"
                                style={{ transform: "scale(1.5) translate(0px, 0px)" }}
                            />
                        </Link>
                        <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-sm">
                            Empowering the next generation of leaders with premium educational consultancy and career architecture.
                        </p>

                        <div className="p-1.5 border border-gray-200 rounded-full flex items-center max-w-md focus-within:ring-2 focus-within:ring-black/5 transition-shadow bg-gray-50/50">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 bg-transparent border-none outline-none px-4 text-sm text-[#1D1D1F] placeholder:text-gray-400"
                            />
                            <button className="bg-[#1D1D1F] text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-black transition-colors flex items-center gap-2">
                                Subscribe <ArrowRight size={14} />
                            </button>
                        </div>
                    </div>

                    {/* LINKS GRID */}
                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">

                        {/* COLUMN 1 */}
                        <div>
                            <h3 className="font-bold text-[#1D1D1F] mb-6">Services</h3>
                            <ul className="space-y-4 text-sm text-gray-500">
                                {['Engineering Admissions', 'Medical Counseling', 'Management Quota', 'Study Abroad', 'Scholarship Aid'].map((item) => (
                                    <li key={item}><Link href="#" className="hover:text-black transition-colors">{item}</Link></li>
                                ))}
                            </ul>
                        </div>

                        {/* COLUMN 2 */}
                        <div>
                            <h3 className="font-bold text-[#1D1D1F] mb-6">Company</h3>
                            <ul className="space-y-4 text-sm text-gray-500">
                                {['About Us', 'Success Stories', 'Partner Colleges', 'Careers', 'Contact'].map((item) => (
                                    <li key={item}><Link href="#" className="hover:text-black transition-colors">{item}</Link></li>
                                ))}
                            </ul>
                        </div>

                        {/* COLUMN 3 */}
                        <div>
                            <h3 className="font-bold text-[#1D1D1F] mb-6">Contact</h3>
                            <ul className="space-y-4 text-sm text-gray-500">
                                <li className="flex items-start gap-3">
                                    <MapPin className="shrink-0 text-black" size={18} />
                                    <span>123, Anna Nagar, 2nd Avenue, Chennai, TN - 600040</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone className="shrink-0 text-black" size={18} />
                                    <span>+91 98765 43210</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Mail className="shrink-0 text-black" size={18} />
                                    <span>admissions@kurungi.edu</span>
                                </li>
                            </ul>
                        </div>

                    </div>

                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                    <p>© 2026 Kurungi Education Consultancy. All Rights Reserved.</p>

                    <div className="flex gap-4 mt-4 md:mt-0 mb-4 md:mb-0">
                        {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                            <a key={i} href="#" className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all">
                                <Icon size={14} />
                            </a>
                        ))}
                    </div>

                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-black transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-black transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-black transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
