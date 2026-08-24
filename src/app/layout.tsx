import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dominick Alvarez | Software Developer & AI Researcher",
  description:
    "Software Developer & AI Researcher. Building intelligent solutions at the intersection of software engineering and artificial intelligence.",
  keywords: [
    "Dominick Alvarez",
    "Software Developer",
    "AI Researcher",
    "Computer Vision",
    "Machine Learning",
    "PUCP",
    "BBVA",
  ],
  authors: [{ name: "Dominick Alvarez" }],
  openGraph: {
    title: "Dominick Alvarez | Software Developer & AI Researcher",
    description:
      "Building intelligent solutions at the intersection of software engineering and artificial intelligence.",
    type: "website",
    locale: "en_US",
    // url: "https://dominickpatriciajs.github.io",
  },
  // twitter: {
  //   card: "summary_large_image",
  //   title: "Dominick Alvarez | Software Developer & AI Researcher",
  //   description: "Building intelligent solutions at the intersection of software engineering and AI.",
  // },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
