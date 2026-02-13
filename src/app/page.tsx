import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/sections/HeroSection";
import CollegesMarquee from "@/components/sections/CollegesMarquee"; // NEW: Infinite Scroll
import WhatWeDo from "@/components/sections/WhatWeDo"; // Services (Bento)
import WhyKurungi from "@/components/sections/WhyKurungi"; // NEW: Expanded Content
import FeaturedStats from "@/components/sections/Process"; // Stats (Dark Panel)
import NewsContact from "@/components/sections/NewsContact"; // Bottom Grid

export default function Home() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      <HeroSection />
      <CollegesMarquee />
      <WhatWeDo />
      <WhyKurungi />
      <FeaturedStats />
      <NewsContact />
      <Footer />
    </main>
  );
}
