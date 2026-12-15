import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maneesh Kumar Gupta | Vice Chairman, UP Vyapari Kalyan Board",
  description:
    "Official portfolio of Maneesh Kumar Gupta — उपाध्यक्ष, उत्तर प्रदेश व्यापारी कल्याण बोर्ड (दर्जा प्राप्त मंत्री), Lucknow, Uttar Pradesh.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${playfair.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF8F5] text-slate-900 font-sans selection:bg-amber-200 selection:text-slate-900">
        {children}
      </body>
    </html>
  );
}
