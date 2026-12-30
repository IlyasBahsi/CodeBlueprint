import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { siteUrl } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  alternates: {
    canonical: "/",
  },
  title: {
    default: "CodeBlueprint — Comprendre les Design Patterns",
    template: "%s | CodeBlueprint",
  },
  description:
    "Découvrez les Design Patterns en français : explications claires, exemples TypeScript et conseils pratiques pour mieux concevoir vos applications.",
  applicationName: "CodeBlueprint",
  keywords: [
    "Design Patterns",
    "TypeScript",
    "développement logiciel",
    "architecture logicielle",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "CodeBlueprint",
    title: "CodeBlueprint — Comprendre les Design Patterns",
    description:
      "Apprenez les Design Patterns avec des explications et des exemples TypeScript en français.",
    url: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <MotionConfig reducedMotion="user">
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
