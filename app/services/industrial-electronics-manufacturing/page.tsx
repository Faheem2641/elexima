import Header from "@/components/header"
import { services } from "@/lib/services"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function IndustrialElectronicsManufacturingPage() {
  const service = services.find((s) => s.slug === "industrial-electronics-manufacturing")

  if (!service) {
    return (
      <div className="min-h-screen bg-[#080f1a] flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-12 md:py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Service Not Found</h1>
          <p className="text-gray-600 mt-4">The service you are looking for does not exist.</p>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#080f1a] flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-32 md:py-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">We Offer</h1>
          <ul className="list-disc list-inside text-gray-300 leading-relaxed text-lg mb-8 space-y-2">
            <li>On demand manufacture, and sales of Elexima-manufactured control boards, PCBs, sensors, dc drives and other electronics for industrial use</li>
            <li>Design & product realization</li>
            <li>Control Electronics housings</li>
          </ul>
          <div className="flex justify-center mb-12">
            <Image
              src={service.image || "/placeholder.svg"}
              alt={service.title}
              width={1018}
              height={174}
              className="max-w-full h-auto"
            />
          </div>
          <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/10 border border-blue-500/20 rounded-xl p-6 mt-8">
            <p className="text-gray-300 leading-relaxed text-lg mb-6 text-center">
              For further details and queries, please contact us by clicking the button below
            </p>
            <div className="text-center">
              <Link href="/contact" passHref>
                <Button className="bg-[#8B0000] hover:bg-[#6A0000] text-white px-8 py-3 text-lg rounded-lg">
                  Ask a question
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
