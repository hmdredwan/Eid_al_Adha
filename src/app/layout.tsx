import type { Metadata } from "next";
import { Amiri, Cinzel_Decorative } from "next/font/google";
import "./globals.css";

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});

const cinzel = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cinzel",
});

export const metadata: Metadata = {
  title: "Eid ul Adha Mubarak 🌙",
  description: "Wishing you a blessed Eid ul Adha filled with peace, joy and prosperity.",
  openGraph: {
    title: "Eid ul Adha Mubarak 🌙",
    description: "Wishing you a blessed Eid ul Adha filled with peace, joy and prosperity.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${amiri.variable} ${cinzel.variable}`}>{children}</body>
    </html>
  );
}
