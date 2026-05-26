import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aysha Fidha P — Full-Stack Developer & AI Engineer",
  description: "Aysha Fidha P is a passionate full-stack developer and computer science student specializing in FastAPI, React, AI-driven solutions, and RAG.",
  keywords: ["Aysha Fidha P", "Full-Stack Developer", "FastAPI", "React", "Model Engineering College", "Mistral AI", "RAG"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark scroll-smooth`}>
      <body className="antialiased font-sans bg-[#030303]">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}

