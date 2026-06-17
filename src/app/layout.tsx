import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ranjith B | Software Engineer",

  description:
    "Computer Science Engineering student passionate about AI, Cloud Computing, DevOps, Flutter, and Software Engineering.",

  keywords: [
    "Ranjith B",
    "Software Engineer",
    "Computer Science",
    "AI",
    "Cloud",
    "DevOps",
    "Flutter",
    "Python",
    "Portfolio",
  ],

  authors: [
    {
      name: "Ranjith B",
    },
  ],

  creator: "Ranjith B",

  openGraph: {
    title: "Ranjith B | Software Engineer",
    description:
      "Portfolio of Ranjith B focused on AI, Cloud, DevOps, Flutter, and Software Development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
