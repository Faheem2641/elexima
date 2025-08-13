import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Footer from "@/components/footer" // Import the new Footer component

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Movro - Logistics Solutions",
  description: "Fast, Reliable, Thought Through Logistics.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Footer /> {/* Add the Footer component here */}
      </body>
    </html>
  )
}
