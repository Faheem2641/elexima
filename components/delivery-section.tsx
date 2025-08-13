import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { services } from "@/lib/services"
import { Plus, ArrowRight } from "lucide-react"

export default function DeliverySection() {
  return (
    <section className="bg-[#0B1426] py-16 relative">
      {/* Dot pattern background */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.3) 2px, transparent 2px)`,
          backgroundSize: '25px 25px'
        }}></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">
            ELEXIMA INDUSTRIAL SOLUTIONS
          </h2>
        </div>

        {/* Card Grid Layout */}
        <div className="max-w-6xl mx-auto">
          {/* Top Row */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Top-Left Card - EXPERIENCE */}
            <div className="bg-[#8a8d8d] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <div className="flex-grow">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{services[0].title}</h3>
                </div>
                <div className="space-y-3">
                  <div className="text-center">
                    <span className="text-sm font-medium text-gray-800">Comprehensive manufacturing solutions</span>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <Link href={`/services/${services[0].slug}`}>
                  <Button className="w-full bg-[#8B0000] hover:bg-[#6A0000] text-white rounded-lg">
                    Explore More
                  </Button>
                </Link>
              </div>
            </div>

            {/* Top-Right Card - EDUCATION */}
            <div className="bg-[#8a8d8d] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <div className="flex-grow">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{services[1].title}</h3>
                </div>
                <div className="space-y-3">
                  <div className="text-center">
                    <span className="text-sm font-medium text-gray-800">Cutting-edge design and development</span>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <Link href={`/services/${services[1].slug}`}>
                  <Button className="w-full bg-[#8B0000] hover:bg-[#6A0000] text-white rounded-lg">
                    Explore More
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Bottom-Left Card - STAY WITH ME */}
            <div className="bg-[#8a8d8d] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <div className="flex-grow">
                <div className="mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{services[2].title}</h3>
                    <p className="text-sm text-gray-600">Expert repair services</p>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <Link href={`/services/${services[2].slug}`}>
                  <Button className="w-full bg-[#8B0000] hover:bg-[#6A0000] text-white rounded-lg">
                    Explore More
                  </Button>
                </Link>
              </div>
            </div>

            {/* Bottom-Middle Card - Let's work together */}
            <div className="bg-[#8a8d8d] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <div className="flex-grow">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {services[3].title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">Empower your team</p>
                </div>
              </div>

              <div className="mt-4">
                <Link href={`/services/${services[3].slug}`}>
                  <Button className="w-full bg-[#8B0000] hover:bg-[#6A0000] text-white rounded-lg">
                    Explore More
                  </Button>
                </Link>
              </div>
            </div>

            {/* Bottom-Right Card - MORE ABOUT ME */}
            <div className="bg-[#8a8d8d] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <div className="flex-grow">
                <div className="mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{services[4].title}</h3>
                    <p className="text-sm text-gray-600">Custom automation solutions</p>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <Link href={`/services/${services[4].slug}`}>
                  <Button className="w-full bg-[#8B0000] hover:bg-[#6A0000] text-white rounded-lg">
                    Explore More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
