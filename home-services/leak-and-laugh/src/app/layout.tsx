import type { Metadata } from "next";
import { Merriweather, Open_Sans } from "next/font/google";
import "./globals.css";
import { BackToTopButton } from "@/components/BackToTopButton";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Navbar } from "@/components/Navbar";
import { ThemePreviewBar } from "@/components/ThemePreviewBar";
import { SITE } from "@/data/site";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-merriweather",
});

export const metadata: Metadata = {
  title: `${SITE.brandName} | Commercial & Residential Plumbing Services`,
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
      data-theme="crimson"
      data-mode="light"
      suppressHydrationWarning
    >
      <body
        className={`${openSans.variable} ${merriweather.variable} min-h-screen antialiased`}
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
