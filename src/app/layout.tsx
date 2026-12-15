import type { Metadata, Viewport } from "next";
import { Sora, Manrope, Newsreader, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { generateOrganizationSchema } from "@/lib/seo";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  weight: "variable",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://piidigitalmedia.com"),
  title: {
    default: "Pii Digital Media | Digital Marketing for Schools & Colleges",
    template: "%s | Pii Digital Media"
  },
  description: "Pii Digital Media manages digital marketing for schools and colleges: social media, creatives, reels, admission campaigns, ads, website content, and SEO.",
  keywords: [
    "digital marketing agency for schools",
    "digital marketing agency for colleges",
    "school admission marketing",
    "college admission marketing",
    "school social media management",
    "digital marketing for schools and colleges"
  ],
  authors: [{ name: "Pii Digital Media" }],
  creator: "Pii Digital Media",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://piidigitalmedia.com",
    siteName: "Pii Digital Media",
    title: "Pii Digital Media — Great Schools Deserve to Be Seen",
    description: "Social media, creatives, reels, admission campaigns, ads, website content, and SEO for schools.",
    images: [{ url: "/logo.webp" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Pii Digital Media — Great Schools Deserve to Be Seen",
    description: "Digital marketing for schools.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgSchema = generateOrganizationSchema();

  return (
    <html lang="en-IN" className={`${sora.variable} ${manrope.variable} ${newsreader.variable} ${jetbrainsMono.variable} scroll-smooth antialiased h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#000000] text-[#ffffff] font-sans selection:bg-white selection:text-black">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
