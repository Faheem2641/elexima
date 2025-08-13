"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import { products } from "@/lib/products"

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const router = useRouter()
  const product = products.find((p) => p.slug === slug)

  const mainImage = product?.images[0] || ""
  const [quantity, setQuantity] = useState(1)
  const originalPrice = product?.originalPrice || 0
  const salePrice = product?.salePrice || 0

  if (!product) {
    return (
      <div className="min-h-screen bg-[#080f1a] flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-12 md:py-20 text-center">
          <h1 className="text-3xl font-bold text-white">Product Not Found</h1>
          <p className="text-white mt-4">The product you are looking for does not exist.</p>
        </main>
      </div>
    )
  }

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, prev + delta))
  }

  return (
    <div className="min-h-screen bg-[#080f1a] flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-32 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 bg-[#8a8d8d] p-6 rounded-lg shadow-md">
          {/* Left Column: Image Display */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-[600px] aspect-square rounded-lg overflow-hidden mb-4 flex items-center justify-center">
              <Image src={mainImage || "/placeholder.svg"} alt={product.name} fill className="object-contain" />
            </div>
          </div>

          {/* Right Column: Product Details */}
          <div className="space-y-4">
            <h1 className="text-3xl font-bold text-white">{product.name}</h1>
            <p className="text-xl text-white">{product.subtitle}</p>
                        <div className="flex items-baseline space-x-2">
              <span className="text-white line-through text-lg">{originalPrice}</span>
              <span className="text-white font-bold text-3xl">{salePrice}</span>
            </div>

            {/* Battery type dropdown for rechargeable cells */}
            {product.batteryTypes && product.batteryTypes.length > 0 && (
              <div>
                <label htmlFor="battery-type" className="block text-sm font-medium text-white mb-2">
                  Battery type
                </label>
                <select 
                  id="battery-type" 
                  className="w-full p-2 border border-gray-300 rounded-md bg-white text-gray-900"
                  defaultValue={product.batteryTypes[0]}
                >
                  {product.batteryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            )}

                          <div className="flex items-center space-x-4">
                <div className="flex items-center border border-gray-300 rounded-md">
                  <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(-1)}>
                    -
                  </Button>
                  <span className="px-4 py-2 text-lg font-medium">{quantity}</span>
                  <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(1)}>
                    +
                  </Button>
                </div>
              </div>

            {/* Formatted new details text */}
            {product.slug === "lfp-battery" && (
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-white">Details</h3>
                <p className="text-white leading-relaxed">
                  Download user's manual <a
                    href="/POWERCEDE%20ESS%20PD-ESS-LFP512-105%20User%20Manual%20(1).pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B0000] hover:underline"
                  >
                    here
                  </a>.
                </p>
                <p className="text-white leading-relaxed">
                  The 'ELEXIMA POWERCEDE PD-ESS-LFP512-105' ESS (Energy Storage System) module provides an energy
                  storage solution, with a nominal energy storage of 5376Wh. These modules have a nominal voltage of
                  52.8V and can be used in standalone or paralleled modes to suit your exact needs.
                </p>
              </div>
            )}

            <Button
              className="w-full bg-[#8B0000] hover:bg-[#6A0000] text-white py-6 text-lg"
              onClick={() => router.push(`/cart?slug=${encodeURIComponent(String(slug))}&qty=${quantity}`)}
            >
              Add to bag
            </Button>

            {/* Daraz link for rechargeable cells */}
            {product.darazLink && (
              <p className="text-sm text-white text-center">
                Alternatively buy at DARAZ by clicking{" "}
                <a
                  href={product.darazLink}
                  className="text-[#8B0000] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  here
                </a>.
              </p>
            )}

            {/* Features list for rechargeable cells */}
            {product.features && product.features.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-white mb-3">Features</h3>
                <ul className="list-disc list-inside text-white space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {product.slug === "lfp-battery" && (
          <div className="mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              {/* Left column */}
              <div className="w-full">
                <Image
                  src="/images/c.png"
                  alt="POWERCEEDE 51.2V 105Ah LFP Battery - infographic C"
                  width={1200}
                  height={800}
                  className="rounded-md w-full h-250 opacity-85 brightness-95"
                />
              </div>
              {/* Right column: stack a and b with equal width */}
              <div className="w-full flex flex-col gap-4">
                <Image
                  src="/images/a.png"
                  alt="POWERCEEDE 51.2V 105Ah LFP Battery - infographic A"
                  width={600}
                  height={200}
                  className="rounded-md w-full h-110 opacity-85 brightness-95"
                />
                <Image
                  src="/images/b.png"
                  alt="POWERCEEDE 51.2V 105Ah LFP Battery - infographic B"
                  width={600}
                  height={300}
                  className="rounded-md w-full h-135 opacity-85 brightness-95"
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
