import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "COLOSSEUM — ETERNA | Rooted in Nature. Powered by Technology.",
  description:
    "COLOSSEUM is a next-generation college tech fest themed ETERNA — where culture, nature, and technology grow together into a sustainable, intelligent future.",
  keywords: [
    "tech fest",
    "college",
    "ETERNA",
    "COLOSSEUM",
    "sustainability",
    "technology",
    "innovation",
  ],
  openGraph: {
    title: "COLOSSEUM — ETERNA",
    description: "Rooted in Nature. Powered by Technology.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-body bg-eterna-deep text-eterna-text antialiased">
        {children}
      </body>
    </html>
  );
}
