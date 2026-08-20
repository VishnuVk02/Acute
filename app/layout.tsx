import type { Metadata } from "next";
import { Orbitron, Poppins } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "700", "900"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Vishnu Kumar — Full Stack & Creative Developer Portfolio",
  description: "Production-ready freelance developer portfolio featuring modern animated Web applications, interactive interfaces, and cloud architectures.",
  keywords: ["Vishnu Kumar", "Sathish T", "Full Stack Developer", "Next.js Portfolio", "Framer Motion", "Creative Developer"],
  authors: [{ name: "Vishnu Kumar" }],
  openGraph: {
    title: "Vishnu Kumar — Freelance Developer Portfolio",
    description: "Building modern web experiences, interactive interfaces, and scalable digital products.",
    type: "website",
  },
};

import { ThemeProvider } from "@/context/ThemeContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${poppins.variable} h-full antialiased scroll-smooth`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-main)] text-[var(--text-main)] selection:bg-[#075F5C] selection:text-[#FFF1B8] transition-colors duration-500 font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
