import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "KreatorLab: Local brands and creators, with results you can see",
  description:
    "Connect local businesses with local creators and see which posts bring real customers through codes, links, and passes.",
  openGraph: {
    title: "KreatorLab: Local brands and creators, with results you can see",
    description:
      "Connect local businesses with local creators and see which posts bring real customers through codes, links, and passes.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KreatorLab: Local brands and creators, with results you can see",
    description:
      "Connect local businesses with local creators and see which posts bring real customers through codes, links, and passes.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
