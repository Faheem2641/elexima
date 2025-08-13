"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function LogisticsSection() {
  return (
    <section className="bg-[#0B1426] py-16 relative">
      {/* Dot pattern background */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.3) 2px, transparent 2px)`,
          backgroundSize: '25px 25px'
        }}></div>
      </div>
      {/* Gradient overlay to blend with hero section */}
      <div className="absolute inset-x-0 -top-20 h-20 bg-gradient-to-b from-transparent to-[#0B1426]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">Our Mission</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-4 text-justify">
            To be the best-in-class electronics manufacturing services partner for OEMs and product innovators. We
            strive to do this by continuously improving production techniques, logistics and engineering to provide
            superior value and service to our customers.
          </p>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-4">
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto text-justify">
            Want to discover more about our turnkey electronics manufacturing services and how we can help with your next
            project?
          </p>
          <Button asChild className="bg-[#8B0000] hover:bg-[#6A0000] text-white px-8 py-6 text-lg rounded-lg">
            <Link href="/contact">Get in touch today</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
