import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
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
  title: "Anh Duy — AI Engineer Portfolio",
  description:
    "Personal portfolio of Anh Duy — Junior AI Engineer specializing in Computer Vision, Deep Learning, MLOps, and Geospatial Data Analysis. FPT University Computer Science student.",
  keywords: [
    "AI Engineer",
    "Computer Vision",
    "Deep Learning",
    "MLOps",
    "Portfolio",
    "Anh Duy",
    "FPT University",
    "Machine Learning",
    "Geospatial Data",
  ],
  authors: [{ name: "Anh Duy" }],
  openGraph: {
    title: "Anh Duy — AI Engineer Portfolio",
    description:
      "Junior AI Engineer specializing in Computer Vision, Deep Learning, MLOps, and Geospatial Data Analysis.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anh Duy — AI Engineer Portfolio",
    description:
      "Junior AI Engineer specializing in Computer Vision, Deep Learning, MLOps, and Geospatial Data Analysis.",
  },
  robots: {
    index: true,
    follow: true,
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
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
