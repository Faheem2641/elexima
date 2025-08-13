"use client"

import Header from "@/components/header"
import Link from "next/link"

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-[#080f1a]">
      <Header />
      <main className="container mx-auto px-4 py-32 md:py-12">
        <div className="bg-[#8a8d8d] p-8 rounded-lg shadow-md max-w-xl mx-auto text-center shadow-2xl shadow-blue-500/20 ring-1 ring-blue-500/30">
          <h1 className="text-2xl font-semibold mb-2 text-white">Thank you for your order!</h1>
          <p className="text-white mb-6">We have received your details. Our team will reach out shortly to confirm shipping and payment.</p>
          <div className="flex items-center justify-center gap-3">
            <Link href="/products" className="bg-[#8B0000] hover:bg-[#6A0000] text-white px-6 py-3 rounded-md">
              Continue shopping
            </Link>
            <Link href="/" className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-md">
              Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}


