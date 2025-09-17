import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "World Promus Gabon - 30 ans au service du développement durable",
  description:
    "ONG gabonaise créée en 1995, World Promus Gabon œuvre pour un développement durable dans l'agriculture, la pêche artisanale, l'environnement, le tourisme et le secteur minier.",
  keywords: "World Promus Gabon, ONG, développement durable, agriculture, pêche artisanale, environnement, Gabon",
  authors: [{ name: "DJYEMBI Hulas" }],
  openGraph: {
    title: "World Promus Gabon - Développement Durable",
    description: "30 ans d'expertise au service des communautés gabonaises",
    type: "website",
    locale: "fr_FR",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head />
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
          disableTransitionOnChange={false}
          storageKey="world-promus-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
