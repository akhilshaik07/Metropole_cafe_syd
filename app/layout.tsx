import type React from "react"
import type { Metadata } from "next"
import { Lora, Geist_Mono } from "next/font/google"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css"

const lora = Lora({ subsets: ["latin"], weight: ["400", "500", "600", "700"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://metropolecafe.com.au"),
  title: "Metropole Café | Premium Coffee in Sydney",
  description:
    "Experience exceptional coffee and breakfast at Metropole Café, located inside the historic Queen Victoria Building in Sydney. Premium café with a curated menu and old-world elegance.",
  keywords: ["Metropole Café", "coffee", "cafe", "Sydney", "Queen Victoria Building", "breakfast", "espresso"],
  openGraph: {
    title: "Metropole Café | Premium Coffee in Sydney",
    description:
      "Experience exceptional coffee and breakfast at Metropole Café, located inside the historic Queen Victoria Building in Sydney.",
    url: "https://metropolecafe.com.au",
    siteName: "Metropole Café",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Metropole Café interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Metropole Café | Premium Coffee in Sydney",
    description: "Premium coffee, breakfast, and lunch inside the historic QVB, Sydney.",
    images: ["/opengraph-image.jpg"],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Metropole Café",
  image: "https://metropolecafe.com.au/opengraph-image.jpg",
  url: "https://metropolecafe.com.au",
  telephone: "+61 2 9267 1122",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kiosk 56, Queen Victoria Building, 455 George St",
    addressLocality: "Sydney",
    addressRegion: "NSW",
    postalCode: "2000",
    addressCountry: "AU",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -33.8728,
    longitude: 151.2065,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "07:00",
      closes: "18:00",
    },
  ],
  servesCuisine: ["Coffee", "Breakfast", "Brunch", "Pastries"],
  priceRange: "$$",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${lora.className} antialiased bg-cafe-amber`}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
