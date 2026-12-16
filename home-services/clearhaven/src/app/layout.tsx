import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { BackToTopButton } from "@/components/BackToTopButton";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Navbar } from "@/components/Navbar";
import { ThemePreviewBar } from "@/components/ThemePreviewBar";
import { SITE } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: `${SITE.brandName} | Expert Roofing Services`,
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
      data-theme="amber"
      data-mode="dark"
      suppressHydrationWarning
    >
      <body
        className={`${inter.variable} ${outfit.variable} min-h-screen antialiased`}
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
