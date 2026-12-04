import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  weight: ["700", "800"],
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle =
  "Barokah Regency Jatinangor — Rumah Subsidi Tipe 30/60 KPR FLPP BTN Sumedang";
const siteDescription =
  "Virtual Site Visit Barokah Regency Jatinangor, perumahan murah bersubsidi di Cinanjung Sumedang. Tipe 30/60 bebas banjir, angsuran mulai Rp 1.045.700/bln bunga flat 5% KPR FLPP BTN.";

export const metadata: Metadata = {
  metadataBase: new URL("https://barokah-regency-jatinangor.vercel.app"),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Rumah Subsidi Jatinangor",
    "Perumahan Murah Cinanjung Sumedang",
    "KPR FLPP BTN Jatinangor",
    "Barokah Regency Jatinangor",
    "Rumah Tipe 30/60 Sumedang",
    "PT Barokah Abadi Mulialand",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    locale: "id_ID",
    type: "website",
    siteName: "Barokah Regency Jatinangor",
    images: [
      {
        url: "/images/fasad-rumah.webp",
        width: 765,
        height: 1020,
        alt: "Fasad Rumah Subsidi Tipe 30/60 Barokah Regency Jatinangor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/fasad-rumah.webp"],
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-background text-on-surface font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
