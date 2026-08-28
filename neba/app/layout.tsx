import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: ["400"],
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Neba Fatima — Software Developer",
  description: "Portfolio of Neba Fatima, Software Developer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${instrumentSerif.variable} antialiased selection:bg-neutral-200 selection:text-neutral-900`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans flex flex-col items-center">
        {/* We center the main content container and give it a max-width for the editorial layout */}
        <div className="w-full max-w-5xl px-6 md:px-12 mx-auto">
          {children}
        </div>
      </body>
    </html>
  );
}
