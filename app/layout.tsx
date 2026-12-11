import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Cairo } from "next/font/google";
import { profile } from "@/data/links";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-cairo",
});

const metadataBase = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : undefined;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase,
  title: profile.siteTitle,
  description: profile.siteDescription,
  icons: profile.avatarUrl
    ? {
        icon: profile.avatarUrl,
        apple: profile.avatarUrl,
      }
    : undefined,
  openGraph: {
    type: "website",
    locale: "ar",
    title: profile.siteTitle,
    description: profile.siteDescription,
    images: profile.avatarUrl
      ? [{ url: profile.avatarUrl, width: 170, height: 170, alt: profile.name }]
      : undefined,
  },
  twitter: {
    card: "summary",
    title: profile.siteTitle,
    description: profile.siteDescription,
    images: profile.avatarUrl ? [profile.avatarUrl] : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
