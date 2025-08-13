import Header from "@/components/header"
import { services } from "@/lib/services"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug)

  if (!service) {
    return (
      <div className="min-h-screen bg-[#E8E9EA] flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-12 md:py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Service Not Found</h1>
          <p className="text-gray-600 mt-4">The service you are looking for does not exist.</p>
        </main>
      </div>
    )
  }

  // Define an array of slugs that should NOT have the white background container
  const servicesWithoutWhiteBackground = [
    "industrial-electronics-manufacturing",
    "rnd-design-development",
    "industrial-electronics-repair",
    "training-consultation",
    "automation-solutions",
  ];

  const renderContent = () => {
    switch (service.slug) {
      case "industrial-electronics-manufacturing":
        return (
          <>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">We Offer</h1>
            <ul className="list-disc list-inside text-gray-700 leading-relaxed text-lg mb-8 space-y-2">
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
          </>
        );
      case "rnd-design-development":
        return (
          <>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">We Offer</h1>
            <p className="text-gray-300 leading-relaxed text-lg mb-4">
              On demand research, development and design of equipment, solutions, software and complete systems in the following areas:
            </p>
            <ul className="list-disc list-inside text-gray-300 leading-relaxed text-lg mb-8 space-y-2">
              <li>Equipment design, manufacture, fabrication, erection & commissioning</li>
              <li>Medical equipment</li>
              <li>Lighting solutions</li>
              <li>Optic solutions</li>
              <li>Electronic product design</li>
              <li>On-demand optimization for certifications</li>
              <li>Machine Vision</li>
              <li>Solutions for holography, graphics, photo-realistic rendering, computational photography</li>
            </ul>
            <p className="text-gray-300 leading-relaxed text-lg mb-8">
              The usual steps involved in an RnD project are as follows:
            </p>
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
          </>
        );
      case "industrial-electronics-repair":
        return (
          <>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">We Offer</h1>
            <ul className="list-disc list-inside text-gray-300 leading-relaxed text-lg mb-8 space-y-2">
              <li>On-site & off-site repair of industrial electronics and electrical equipment</li>
            </ul>
            <p className="text-gray-300 leading-relaxed text-lg mb-8">
              The usual steps involved in a repair contract are as follows:
            </p>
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
                  <Button className="bg-[#8B0000] hover:bg-[#6A0000] text-white px-8 py-3 text-lg">
                    Ask a question
                  </Button>
                </Link>
              </div>
            </div>
          </>
        );
      case "training-consultation":
        return (
          <>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">We Offer</h1>
            <ul className="list-disc list-inside text-gray-300 leading-relaxed text-lg mb-8 space-y-2">
              <li>Training programs for people who want to learn</li>
              <ul className="list-circle list-inside ml-6 space-y-1">
                <li>Electronics design and development</li>
                <li>Electronics Repair</li>
                <li>Control systems design</li>
              </ul>
            </ul>
            <p className="text-gray-300 leading-relaxed text-lg mb-8">
              Also, if you are not sure where to begin and how to end your project, we also offer consultation services.
            </p>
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
                  <Button className="bg-[#8B0000] hover:bg-[#6A0000] text-white px-8 py-3 text-lg">
                    Ask a question
                  </Button>
                </Link>
              </div>
            </div>
          </>
        );
      case "automation-solutions":
        return (
          <>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">We Offer</h1>
            <p className="text-gray-300 leading-relaxed text-lg mb-8">
              On demand custom manufacture and/or design of automation solutions as required by the customer.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg mb-8">
              The usual steps involved in an automation project are as follows:-
            </p>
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
                  <Button className="bg-[#8B0000] hover:bg-[#6A0000] text-white px-8 py-3 text-lg">
                    Ask a question
                  </Button>
                </Link>
              </div>
            </div>
          </>
        );
      default:
        return (
          <>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">{service.title}</h1>
            <div className="relative w-full h-64 md:h-80 rounded-lg overflow-hidden mb-8">
              <Image src={service.image || "/placeholder.svg"} alt={service.title} fill className="object-cover" />
            </div>
            <p className="text-gray-300 leading-relaxed text-lg mb-8">
              {service.description}
            </p>
            <div className="text-center">
              <Link href="/contact" passHref>
                <Button className="bg-[#8B0000] hover:bg-[#6A0000] text-white px-8 py-3 text-lg">
                  Ask a question
                </Button>
              </Link>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#080f1a] flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-32 md:py-20">
        {servicesWithoutWhiteBackground.includes(service.slug) ? (
          renderContent()
        ) : (
          <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
            {renderContent()}
          </div>
        )}
      </main>
    </div>
  )
}
