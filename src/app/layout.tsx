import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { prisma } from "@/lib/prisma";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { SiteHeader, type NavServiceItem } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingAiAssistant } from "@/components/layout/FloatingAiAssistant";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://albrachar.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ALBRACHAR.DEV | Software Engineering, AI & Digital Solutions",
    template: "%s | ALBRACHAR.DEV",
  },
  description:
    "ALBRACHAR.DEV designs and builds custom software, AI-powered systems, enterprise ERP/CRM platforms, and digital growth solutions.",
  icons: {
    icon: "/brand/albrachar-favicon-32.png",
    apple: "/brand/albrachar-app-icon-512.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "ALBRACHAR.DEV",
    title: "ALBRACHAR.DEV | Software Engineering, AI & Digital Solutions",
    description:
      "Building technology. Empowering businesses. Creating the future.",
    images: [
      {
        url: "/brand/albrachar-brand-sheet-4k.png",
        width: 3840,
        height: 2160,
        alt: "ALBRACHAR.DEV Brand Identity",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ALBRACHAR.DEV | Software Engineering, AI & Digital Solutions",
    description:
      "Building technology. Empowering businesses. Creating the future.",
    images: ["/brand/albrachar-brand-sheet-4k.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let navServices: NavServiceItem[] = [];
  try {
    navServices = await prisma.service.findMany({
      select: {
        slug: true,
        title: true,
        categoryGroup: true,
        featured: true,
      },
      orderBy: { sortOrder: "asc" },
    });
  } catch {
    navServices = [];
  }

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#101827]">
        <LenisProvider>
          <SiteHeader services={navServices} />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <FloatingAiAssistant />
        </LenisProvider>
      </body>
    </html>
  );
}
