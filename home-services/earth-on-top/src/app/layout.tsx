import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AmbientBackground } from "@/components/AmbientBackground";
import { BackToTopButton } from "@/components/BackToTopButton";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Navbar } from "@/components/Navbar";
import { ThemePreviewBar } from "@/components/ThemePreviewBar";
import { SITE } from "@/data/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: `${SITE.brandName} | Carpentry, Roofing & Copperwork`,
  description: SITE.heroDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="terracotta-coral"
      data-mode="light"
      suppressHydrationWarning
    >
      <body
        className={`${jakarta.variable} ${playfair.variable} relative min-h-screen antialiased`}
      >
        <AmbientBackground />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <MobileActionBar />
        <BackToTopButton />
        <ThemePreviewBar />
      </body>
    </html>
  );
}
