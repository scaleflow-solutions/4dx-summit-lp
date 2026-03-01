import type { Metadata } from "next";
import { Cormorant, Nunito_Sans, Syne } from "next/font/google";
import "@/styles/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getFooter, getNavigation, getSummit } from "@/lib/sanity/queries";
import {
  MOCK_NAVIGATION,
  MOCK_FOOTER,
  MOCK_SUMMIT,
} from "@/lib/mock/data";

// ─── Fonts (self-hosted via next/font/google) ─────────────────────────────────

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// ─── Default Metadata ─────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    default: "4DX Summit",
    template: "%s | 4DX Summit",
  },
  description:
    "The premier leadership summit. Join industry leaders, visionaries, and change-makers for an extraordinary gathering.",
  openGraph: {
    type: "website",
    siteName: "4DX Summit",
  },
  twitter: {
    card: "summary_large_image",
  },
};

// ─── Root Layout ──────────────────────────────────────────────────────────────

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Fetch layout data in parallel — fall back to mock data when Sanity not yet connected
  const [navigationRaw, footerRaw, summitRaw] = await Promise.all([
    getNavigation(),
    getFooter(),
    getSummit(),
  ]);
  const navigation = navigationRaw ?? MOCK_NAVIGATION;
  const footer = footerRaw ?? MOCK_FOOTER;
  const summit = summitRaw ?? MOCK_SUMMIT;

  return (
    <html
      lang="en"
      className={`${syne.variable} ${nunitoSans.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen bg-[var(--color-ivory)] antialiased" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[var(--z-modal)] focus:bg-[var(--color-gold)] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar navigation={navigation} summit={summit} />

        <main id="main-content" tabIndex={-1}>
          {children}
        </main>

        <Footer footer={footer} />
      </body>
    </html>
  );
}
