import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "@/index.css";
import ClientProvider from "@/components/ClientProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Luxury Architectural Studio",
  description: "Premium architectural design and visualization services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="antialiased bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-50 selection:bg-stone-800 selection:text-white">
        <ClientProvider>
          <Navbar />
          {children}
          <Footer />
          <FloatingWhatsApp />
        </ClientProvider>
      </body>
    </html>
  );
}
