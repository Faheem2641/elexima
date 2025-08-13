import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function IndustrySolutionsSection() {
  return (
    <section className="bg-[#0a1222] py-10">
      <div className="container mx-auto px-4">
        {/* Heading remains centered */}
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 text-center">Innovation in Action</h2>
        <div className="max-w-4xl mx-auto text-gray-300 leading-relaxed text-lg">
          {/* Main paragraph is now justified */}
          <p className="mb-4 text-justify">
            Pioneering the electronics manufacturing business. We have worked on a wide range of exciting projects for
            customers in a variety of markets — from healthcare and industrial to automotive and IoT. As well as experience,
            we also bring innovative ideas to the table. We like to keep our finger on the pulse of the electronics and
            automation industry and are always adapting to the ever-changing market and customer demand with new
            services, additional resources, increased capacity and the latest technology and processes. Yet, there is one
            thing that never changes: our uncompromising dedication to quality and reliability that ensures customer
            satisfaction. From initial contact to the final product and beyond, customer satisfaction is our number one priority.
            And we always strive to exceed our customer's expectations — creating a solid reputation that is backed by
            industry-recognized accreditations.
          </p>
          {/* Question and button remain centered */}
          <p className="font-semibold mb-6 text-center">Wonder what we have been doing?</p>
          <div className="text-center"> {/* Wrapper div to center the button */}
            <Button asChild className="bg-[#8B0000] hover:bg-[#6A0000] text-white px-8 py-6 text-lg rounded-lg">
              <Link href="/portfolio">Have a look at our portfolio</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
