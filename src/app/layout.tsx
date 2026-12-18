
import type { Metadata } from "next";

import {
  Space_Grotesk,
  Inter,
  Space_Mono,
  Roboto,
} from "next/font/google";

import "./globals.css";
import Preloader from "@/components/layout/Preloader";

// Roboto - Navigation font
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

// Space Grotesk - Heading font
const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

// Inter - Body font
const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

// Space Mono - Technical text
const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

// SEO Metadata
export const metadata: Metadata = {
  title: "Dhananjaya Sampath | AI/ML Engineer",
  description:
    "Personal portfolio of Dhananjaya Sampath, an aspiring AI/ML Engineer interested in machine learning, deep learning and computer vision.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.variable} ${spaceGrotesk.variable} ${inter.variable} ${spaceMono.variable}`}
      >
        <Preloader />
        {children}
      </body>
    </html>
  );
}
