"use client"

import Header from "@/components/header"
import Image from "next/image"
import { useMemo, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { products } from "@/lib/products"
import { Button } from "@/components/ui/button"

function CartContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const slug = searchParams.get("slug") || ""
  const qty = Math.max(1, Number(searchParams.get("qty") || 1))

  const product = products.find((p) => p.slug === slug)

  const subtotal = useMemo(() => {
    if (!product) return 0
    const price = Number(String(product.salePrice).replace(/[^0-9.]/g, "")) || 0
    return price * qty
  }, [product, qty])

  const shipping = product ? 199 : 0
  const total = subtotal + shipping

  return (
    <div className="min-h-screen bg-[#080f1a]">
      <Header />
      <main className="container mx-auto px-4 py-32 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 max-w-6xl mx-auto">
          {/* Summary */}
          <div className="bg-[#8a8d8d] p-4 md:p-6 rounded-lg shadow-md">
            <h1 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4 text-white">Pay ELEXIMA STORE</h1>
            <p className="text-2xl md:text-3xl font-bold text-white">Rs {total.toFixed(2)}</p>
            {product && (
              <div className="mt-4 md:mt-6 flex items-start gap-3 md:gap-4">
                <div className="relative w-20 h-20 md:w-24 md:h-24 rounded overflow-hidden bg-gray-100 flex-shrink-0">
                  <Image src={product.images[0] || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                </div>
                <div className="flex-grow">
                  <p className="font-medium text-white text-sm md:text-base">{product.name}</p>
                  <p className="text-xs md:text-sm text-gray-300">Qty: {qty}</p>
                </div>
              </div>
            )}
            <div className="mt-6 border-t border-white pt-4 space-y-2 text-sm text-white">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>Rs {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Rs {shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold pt-2 border-t border-white">
                <span>Total due</span>
                <span>Rs {total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Shipping info (static placeholder to match screenshot layout) */}
          <div className="bg-[#8a8d8d] p-4 md:p-6 rounded-lg shadow-md">
            <h2 className="text-base md:text-lg font-semibold mb-3 md:mb-4 text-white">Shipping information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Shipping destination</label>
                <select className="w-full border border-gray-300 rounded-md p-3 bg-white text-gray-900">
                  <option className="bg-white text-gray-900">Pakistan</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Method</label>
                <div className="flex items-center justify-between border border-gray-400 rounded-md p-3 bg-white">
                  <span className="text-gray-900">Regular</span>
                  <span className="text-gray-900">Rs 199.00</span>
                </div>
              </div>
              <Button className="w-full bg-[#8B0000] hover:bg-[#6A0000] text-white" onClick={() => router.push("/checkout")}>Continue</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function CartPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080f1a] flex items-center justify-center"><div className="text-white">Loading...</div></div>}>
      <CartContent />
    </Suspense>
  )
}


