import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getAllServices } from "@/lib/catalog";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { SiteHeader, type NavServiceItem } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingAiAssistant } from "@/components/layout/FloatingAiAssistant";
import { OrganizationSchema } from "@/components/seo/OrganizationSchema";
import { ScrollOrbit3D } from "@/components/layout/ScrollOrbit3D";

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
    default: "ALBRACHAR | Software Engineering, AI & Digital Solutions",
    template: "%s | ALBRACHAR",
  },
  description:
    "ALBRACHAR designs and builds custom software, AI-powered systems, enterprise ERP/CRM platforms, and digital growth solutions.",
  keywords: [
    "ALBRACHAR",
    "custom software development",
    "AI solutions",
    "RAG",
    "ERP development",
    "CRM development",
    "web application development",
    "Pakistan software company",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: "/brand/albrachar-favicon-32.png",
    apple: "/brand/albrachar-app-icon-512.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "ALBRACHAR",
    title: "ALBRACHAR | Software Engineering, AI & Digital Solutions",
    description:
      "Building technology. Empowering businesses. Creating the future.",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "ALBRACHAR Brand Identity",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ALBRACHAR | Software Engineering, AI & Digital Solutions",
    description:
      "Building technology. Empowering businesses. Creating the future.",
    images: ["/brand/og-image.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const services = await getAllServices();
  const navServices: NavServiceItem[] = services.map((s) => ({
    slug: s.slug,
    title: s.title,
    categoryGroup: s.categoryGroup,
    featured: s.featured,
    shortOutcome: s.shortOutcome,
    technologies: s.technologies,
  }));

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0A194E]">
        <OrganizationSchema />
        <ScrollOrbit3D />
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
