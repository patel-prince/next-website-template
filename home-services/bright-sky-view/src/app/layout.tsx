import type { Metadata } from "next";
import { DM_Sans, Oswald, Playfair_Display } from "next/font/google";
import "./globals.css";
import { BackToTopButton } from "@/components/BackToTopButton";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Navbar } from "@/components/Navbar";
import { ThemePreviewBar } from "@/components/ThemePreviewBar";
import { SITE } from "@/data/site";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-oswald",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: `${SITE.brandName} | Roofing & Architectural Skylights`,
  description: SITE.heroSubheadline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="terracotta"
      data-mode="light"
      suppressHydrationWarning
    >
      <body
        className={`${dmSans.variable} ${oswald.variable} ${playfair.variable} min-h-screen antialiased`}
      >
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
