import type { Metadata } from "next"
import { Syne, Outfit, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"


// ─────────────────────────────────────────────
// FONTS
// We load 3 fonts from Google Fonts
// Syne      → headings (bold, strong)
// Outfit    → body text (clean, readable)
// JetBrains → tracking codes (monospace)
// ─────────────────────────────────────────────

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
})

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
})

// ─────────────────────────────────────────────
// METADATA
// This controls what appears in browser tabs,
// Google search results, and social media previews
// ─────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    default: "SwiftShip — Global Logistics & Shipping",
    template: "%s | SwiftShip", // e.g. "Track Package | SwiftShip"
  },
  description:
    "SwiftShip delivers with precision. Track every shipment in real-time, from pickup to doorstep — powered by our intelligent global logistics network.",
  keywords: [
    "shipping",
    "logistics",
    "package tracking",
    "freight",
    "delivery",
    "global shipping",
  ],
  authors: [{ name: "SwiftShip" }],
  creator: "SwiftShip",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://swiftship.com",
    siteName: "SwiftShip",
    title: "SwiftShip — Global Logistics & Shipping",
    description:
      "Track every shipment in real-time. Ship anything, anywhere, on time.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SwiftShip — Global Logistics & Shipping",
    description:
      "Track every shipment in real-time. Ship anything, anywhere, on time.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

// ─────────────────────────────────────────────
// ROOT LAYOUT
// Every single page on the site is wrapped
// inside this component automatically by Next.js
// Think of it as the outer shell of your app
// ─────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // #region agent log
  fetch("http://127.0.0.1:7275/ingest/e2bca949-cf6a-4594-99d3-a06eacfcdcfd", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Debug-Session-Id": "e0c9a5",
    },
    body: JSON.stringify({
      sessionId: "e0c9a5",
      runId: "pre-fix",
      hypothesisId: "H1",
      location: "src/app/layout.tsx:90",
      message: "RootLayout render includes layout children and footer",
      data: { hasChildren: Boolean(children), includesFooter: true },
      timestamp: Date.now(),
    }),
  }).catch(() => {})
  // #endregion

  return (
    <html
      lang="en"
      className={`${syne.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <body>
  <Navbar />
  <main style={{ paddingTop: "var(--nav-height)" }}>
    {children}
  </main>
  <Footer />
</body>
    </html>
  )
 }