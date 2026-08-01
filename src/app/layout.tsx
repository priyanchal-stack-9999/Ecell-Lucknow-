import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Cursor } from "@/components/Cursor";

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "E-CELL | Chandigarh University",
  description:
    "E-Cell Chandigarh University — building India's next generation of founders through incubation, mentorship, and community.",
  openGraph: {
    title: "E-CELL | Chandigarh University",
    description: "Where innovation meets entrepreneurship.",
    images: ["/ecell-logo.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${space.variable} h-full antialiased`}>
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-[var(--field)] text-[var(--chalk)]">
        <style>{`:root { --font-clash: 'Clash Display', var(--font-space), sans-serif; }`}</style>
        <SmoothScroll>
          <Cursor />
          <div className="draft-grid" aria-hidden />
          <div className="noise-overlay" aria-hidden />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
