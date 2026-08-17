import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  title: "ImpactHub - Connecting People with Opportunities to Create Real Community Impact",
  description: "Find meaningful volunteer opportunities, track your community service hours, earn certificates, and make a real difference in your community with ImpactHub.",
  keywords: ["volunteer", "community service", "nonprofit", "NGO", "social impact", "opportunities"],
  authors: [{ name: "ImpactHub" }],
  openGraph: {
    title: "ImpactHub",
    description: "Connecting people with opportunities to create real community impact.",
    type: "website",
    locale: "en_US",
    siteName: "ImpactHub",
  },
  twitter: {
    card: "summary_large_image",
    title: "ImpactHub",
    description: "Connecting people with opportunities to create real community impact.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
