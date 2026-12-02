import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, Noto_Sans_Tamil } from "next/font/google";
import { college } from "@/lib/config";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400"],
  style: ["normal", "italic"],
});

const notoSansTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-tamil",
  display: "swap",
  weight: ["400", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: `${college.name} - Admission Assistant`,
  description: `Ask anything about admissions, courses, eligibility, and scholarships at ${college.name}. Answered instantly by text or voice.`,
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${notoSansTamil.variable}`}
    >
      <body className="bg-[#FAF9F6] text-zinc-900 font-sans antialiased min-h-[100dvh] overflow-x-hidden selection:bg-[#0B3A6A]/10 selection:text-[#0B3A6A]">
        {children}
      </body>
    </html>
  );
}
