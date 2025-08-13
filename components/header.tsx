"use client"

import Link from "next/link"
import Image from "next/image"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { ChevronDown, Menu } from 'lucide-react'
import { services } from "@/lib/services" // Import services data
import { useState } from "react"

type HeaderProps = {
  variant?: "light" | "dark"
  overlay?: boolean
}

export default function Header({ variant = "dark", overlay = false }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isAboutOpen, setIsAboutOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isContactOpen, setIsContactOpen] = useState(false)
  const headerTextClass = variant === "dark" ? "text-white/90" : "text-gray-900"
  const linkClass = variant === "dark" ? "text-gray-200 hover:text-white" : "text-gray-700 hover:text-gray-900"
  const headerPositionClass = overlay ? "fixed top-0 left-0 right-0 z-50" : ""
      return (
      <header className={`bg-transparent ${headerTextClass} ${headerPositionClass} z-50 fixed top-0 left-0 right-0 md:relative`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 md:-ml-24">
            <Image src="/images/wmremove-transformed-removebg-preview.png" alt="Elexima Logo" width={180} height={50} />
          </Link>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-md hover:bg-gray-800/20"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <nav className="hidden md:flex items-center space-x-6 ml-auto -mr-32 relative z-10">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className={`${linkClass} font-medium flex items-center gap-1 bg-transparent border-none cursor-pointer`}>
                  About <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#babbb6] border border-[#babbb6] !bg-[#babbb6]" style={{ backgroundColor: '#babbb6', borderColor: '#babbb6' }}>
                <DropdownMenuItem asChild className="hover:text-orange-500">
                  <Link href="/about-us">About Us</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="hover:text-orange-500">
                  <Link href="/ceos-message">CEO's Message</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className={`${linkClass} font-medium flex items-center gap-1 bg-transparent border-none cursor-pointer hover:text-white transition-colors`}>
                  Services <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#babbb6] border border-[#babbb6] !bg-[#babbb6] z-50" style={{ backgroundColor: '#babbb6', borderColor: '#babbb6' }}>
                {services.map((service) => (
                  <DropdownMenuItem key={service.slug} asChild className="hover:text-orange-500 cursor-pointer">
                    <Link href={`/services/${service.slug}`} className="block w-full">
                      {service.title}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link href="/portfolio" className={`${linkClass} font-medium`}>
              Portfolio
            </Link>
            <Link href="/products" className={`${linkClass} font-medium`}>
              Products
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="bg-[#0a1222] hover:bg-[#080f1a] text-white px-6 py-3 rounded-full shadow-lg font-medium transition-all duration-200 flex items-center gap-2 border border-blue-500/30 hover:border-blue-400/50 hover:shadow-blue-500/25 cursor-pointer">
                  Contact <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#babbb6] border border-[#babbb6] !bg-[#babbb6]" style={{ backgroundColor: '#babbb6', borderColor: '#babbb6' }}>
                <DropdownMenuItem asChild className="hover:text-orange-500">
                  <Link href="/contact">Contact Us</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="hover:text-orange-500">
                  <Link href="/careers">Careers</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
          
          {/* Mobile Dropdown Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-[#0a1222] border-t border-gray-700 shadow-lg z-50">
              <div className="px-4 py-6 space-y-4 text-left">
                {/* About Section */}
                <div className="space-y-2">
                  <button 
                    onClick={() => setIsAboutOpen(!isAboutOpen)}
                    className="flex items-center justify-between w-full text-white font-semibold text-lg py-2 hover:bg-gray-800/20 rounded px-2"
                  >
                    About
                    <ChevronDown className={`h-4 w-4 transition-transform ${isAboutOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isAboutOpen && (
                    <div className="pl-4 space-y-2 border-l-2 border-gray-600 ml-2">
                      <Link href="/about-us" className="block text-gray-300 hover:text-white py-1">About Us</Link>
                      <Link href="/ceos-message" className="block text-gray-300 hover:text-white py-1">CEO's Message</Link>
                    </div>
                  )}
                </div>
                
                {/* Services Section */}
                <div className="space-y-2">
                  <button 
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    className="flex items-center justify-between w-full text-white font-semibold text-lg py-2 hover:bg-gray-800/20 rounded px-2"
                  >
                    Services
                    <ChevronDown className={`h-4 w-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isServicesOpen && (
                    <div className="pl-4 space-y-2 border-l-2 border-gray-600 ml-2">
                      {services.map((service) => (
                        <Link 
                          key={service.slug} 
                          href={`/services/${service.slug}`} 
                          className="block text-gray-300 hover:text-white py-1"
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Other Links */}
                <div className="space-y-2">
                  <Link href="/portfolio" className="block text-white font-semibold text-lg py-2 px-2 text-left">Portfolio</Link>
                  <Link href="/products" className="block text-white font-semibold text-lg py-2 px-2 text-left">Products</Link>
                </div>
                
                {/* Contact Section */}
                <div className="space-y-2">
                  <button 
                    onClick={() => setIsContactOpen(!isContactOpen)}
                    className="flex items-center justify-between w-full text-white font-semibold text-lg py-2 hover:bg-gray-800/20 rounded px-2"
                  >
                    Contact
                    <ChevronDown className={`h-4 w-4 transition-transform ${isContactOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isContactOpen && (
                    <div className="pl-4 space-y-2 border-l-2 border-gray-600 ml-2">
                      <Link href="/contact" className="block text-gray-300 hover:text-white py-1">Contact Us</Link>
                      <Link href="/careers" className="block text-gray-300 hover:text-white py-1">Careers</Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
