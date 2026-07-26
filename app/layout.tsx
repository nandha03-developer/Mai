import type { Metadata } from "next";
import { Unbounded, Inter } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Find Trusted Stones & Mason in UK | My Project AI",
  description:
    "Find Local Trusted Tradespeople in Minutes. Transparent Bidding System.",
  icons: {
    icon: [{ url: "/favicon-32x32.png", type: "image/png" }],
    shortcut: ["/favicon-32x32.png"],
    apple: ["/apple-touch-icon.png"],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "MAI - Find Trusted Stones & Mason in UK | My Project AI",
    description:
      "Find Local Trusted Tradespeople in Minutes. Transparent Bidding System.",
    url: "https://myproject.ai",
    siteName: "My Project AI",
    images: [
      {
        url: "/logo.webp",
        width: 1200,
        height: 630,
        alt: "MAI - My Project AI Logo",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MAI - Find Trusted Stones & Mason in UK | My Project AI",
    description:
      "Find Local Trusted Tradespeople in Minutes. Transparent Bidding System.",
    images: ["/logo.webp"],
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
      className={`${unbounded.variable} ${inter.variable} antialiased bg-[#0a1628]`}
    >
      <body className="font-sans text-slate-900 overflow-x-hidden overscroll-behavior-y-none">
        {children}
      </body>
    </html>
  );
}
