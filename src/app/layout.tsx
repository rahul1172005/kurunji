import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kurungi Education Consultancy - Enterprise Admissions",
  description: "Seamless, trusted educational consultancy for top-tier admissions.",
  icons: {
    icon: "/images/logok.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased bg-[#F5F5F7] text-[#1D1D1F] font-sans`}>
        {children}
      </body>
    </html>
  );
}
