import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import CursorMascot from "@/components/CursorMascot";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: ["400"],
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://neba-fatima.vercel.app"),
  title: "Neba Fatima — Software Developer",
  description: "Portfolio of Neba Fatima, Computer Science & Engineering student and Software Developer specializing in robust backend architectures, Python, Java, and clean enterprise interfaces.",
  keywords: ["Neba Fatima", "Software Developer", "Backend Developer", "Python", "Java", "Spring Boot", "React", "Portfolio"],
  authors: [{ name: "Neba Fatima" }],
  creator: "Neba Fatima",
  verification: {
    google: "tZEIXbvD5UYrx3nodRLPoBvTizs8JtiI0uhBxmyLM4M",
  },
  openGraph: {
    title: "Neba Fatima — Software Developer",
    description: "Portfolio of Neba Fatima, Computer Science & Engineering student and Software Developer specializing in robust backend architectures.",
    url: "https://neba-fatima.vercel.app",
    siteName: "Neba Fatima Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Neba Fatima - Software Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Neba Fatima — Software Developer",
    description: "Portfolio of Neba Fatima, Computer Science & Engineering student and Software Developer.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${instrumentSerif.variable} antialiased selection:bg-neutral-200 selection:text-neutral-900`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans flex flex-col items-center overflow-x-hidden">
        {/* JSON-LD Structured Data for Google */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Neba Fatima",
              jobTitle: "Software Developer",
              url: "https://neba-fatima.vercel.app",
              sameAs: [
                "https://github.com/NebaFatima",
                "https://linkedin.com/in/nebafatima"
              ],
              alumniOf: "Noida Institute of Engineering and Technology",
            }),
          }}
        />
        
        <CursorMascot />
        {/* We center the main content container and give it a max-width for the editorial layout */}
        <div className="w-full max-w-5xl px-6 md:px-12 mx-auto">
          {children}
        </div>
      </body>
    </html>
  );
}
