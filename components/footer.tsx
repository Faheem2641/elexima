"use client"
import Image from "next/image"

export default function Footer() {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="bg-[#0a1222] text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        {/* Logo section */}
        <div className="flex justify-center mb-6">
          <Image 
            src="/images/wmremove-transformed-removebg-preview.png" 
            alt="Elexima Logo" 
            width={180} 
            height={50} 
          />
        </div>
        
        {/* Company information */}
        <div className="text-center space-y-2 mb-4">
          <p className="font-semibold text-white">Elexima (PVT.) Limited.</p>
          <p className="text-sm text-gray-100">#204-A Link Arcade (54-B), Model Town Link Road, Lahore</p>
          <p className="text-sm text-gray-100">Tel: +92-30-700-800-787 | +92-42-3221-1605</p>
          <p className="text-sm text-gray-100">Email: elexima@elexima.com</p>
        </div>
        
        {/* Copyright */}
        <p className="text-sm pt-4 border-t border-gray-300 text-center text-gray-100">© {currentYear} Elexima. All rights reserved.</p>
      </div>
    </footer>
  )
}
