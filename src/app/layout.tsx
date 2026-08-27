import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/contexts/Providers";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import SparkleParticles from "@/components/SparkleParticles";
import FloatingHearts from "@/components/FloatingHearts";
import HeartCursor from "@/components/HeartCursor";
import LoveNotes from "@/components/LoveNotes";
import LoveLoadingScreen from "@/components/LoveLoadingScreen";
import WelcomeModal from "@/components/WelcomeModal";
import LoveBadge from "@/components/LoveBadge";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alu Flix | Watch Movies, TV Shows & Anime",
  description:
    "Watch movies, TV shows, and anime for free. Browse trending titles, search by genre, and stream instantly.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <ThemeProvider>
          <Providers>
            <SparkleParticles />
            <FloatingHearts />
            <HeartCursor />
            <LoveNotes />
            <LoveLoadingScreen />
            <WelcomeModal />
            <Navbar />
            <main className="flex-1 pt-16">{children}</main>
            <Footer />
            <LoveBadge />
            <ScrollToTop />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
