import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LiquidCursorComponent from "@/components/LiquidCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "Pixelloop | Looping the Future",
  description: "Pixelloop is a premium digital agency providing branding, social media, and high-performance websites for local businesses in Peyankuzhi, Vettuvilai, and beyond.",
  keywords: ["Digital marketing Peyankuzhi", "Graphic designer near me", "Website design Kanyakumari", "Pixelloop", "digital agency", "web design"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark scroll-smooth`}>
      <body className="bg-[#0B0B0D] text-[#E1E1E6] min-h-screen flex flex-col font-sans antialiased overflow-x-hidden selection:bg-[#7B3FE4] selection:text-white">
        <CustomCursor />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
