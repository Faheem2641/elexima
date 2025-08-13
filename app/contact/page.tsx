"use client"

import { useState } from "react"
import { useActionState } from "react" // Import useActionState
import Header from "@/components/header"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Mail, Phone, MapPin } from 'lucide-react'
import { submitContactForm } from "./actions" // Import the Server Action

export default function ContactPage() {
  // Initialize useActionState with the server action and an initial state
  const [state, formAction, isPending] = useActionState(submitContactForm, null)

  return (
    <div className="min-h-screen bg-[#080f1a] flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-32 md:py-20">
        <div className="bg-gradient-to-br from-[#0a1222] via-[#1a2332] to-[#0B1426] p-6 md:p-8 rounded-2xl shadow-2xl max-w-6xl mx-auto border border-blue-500/30 shadow-[0_0_30px_10px_rgba(59,130,246,0.1)] relative overflow-hidden">
          {/* Background glow effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-transparent to-blue-800/5"></div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-600/10 rounded-full blur-xl"></div>
          
          <div className="relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Left Column: Get In Touch */}
              <div className="space-y-6 lg:space-y-8">
                <div className="relative">
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 md:mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">Get In Touch</h2>
                  <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-blue-500 to-blue-300 rounded-full mb-3 md:mb-4"></div>
                  <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                    We'd love to hear from you! Whether you have a question about our services, need support, or just want
                    to say hello, our team is ready to assist.
                  </p>
                </div>

              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-3 rounded-xl bg-gradient-to-r from-blue-900/20 to-blue-800/10 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 hover:shadow-[0_0_20px_5px_rgba(59,130,246,0.15)]">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#8B0000] to-[#6A0000] rounded-full flex items-center justify-center flex-shrink-0 hover:scale-110 transition-all duration-300 shadow-lg">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-base">Address</p>
                    <p className="text-gray-300 text-sm">#204-A Link Arcade (54-B), Model Town Link Road, Lahore.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-3 rounded-xl bg-gradient-to-r from-blue-900/20 to-blue-800/10 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 hover:shadow-[0_0_20px_5px_rgba(59,130,246,0.15)]">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#8B0000] to-[#6A0000] rounded-full flex items-center justify-center flex-shrink-0 hover:scale-110 transition-all duration-300 shadow-lg">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-base">Phone Number</p>
                    <p className="text-gray-300 text-sm">+92-30-700-800-787 | +92-42-3221-1605</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-3 rounded-xl bg-gradient-to-r from-blue-900/20 to-blue-800/10 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 hover:shadow-[0_0_20px_5px_rgba(59,130,246,0.15)]">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#8B0000] to-[#6A0000] rounded-full flex items-center justify-center flex-shrink-0 hover:scale-110 transition-all duration-300 shadow-lg">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-base">E-Mail</p>
                    <p className="text-gray-300 text-sm">elexima@elexima.com</p>
                  </div>
                </div>
              </div>

              <div className="p-3 md:p-4 rounded-xl border-0">
                <p className="font-semibold text-white text-base md:text-lg mb-3 md:mb-4">Follow Us:</p>
                <div className="flex space-x-3 md:space-x-4">
                    <a href="https://www.facebook.com/profile.php?id=100091050894845" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-br from-[#8B0000] to-[#6A0000] rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg cursor-pointer">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>
                    <a href="https://www.instagram.com/elexima_electronics/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-br from-[#8B0000] to-[#6A0000] rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg cursor-pointer">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </a>
                    <a href="https://www.linkedin.com/company/elexima-private-limited/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-br from-[#8B0000] to-[#6A0000] rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg cursor-pointer">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  </div>
              </div>
            </div>

            {/* Right Column: Send a Message Form */}
            <div className="bg-[#babbb6]/80 p-4 md:p-6 rounded-lg shadow-lg relative overflow-hidden">
              {/* Dark overlay to reduce brightness */}
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 md:mb-6">Send a Message</h2>
              <form action={formAction} className="space-y-4">
                <div className="relative">
                  <div className="flex items-center bg-white rounded-full shadow-md border border-gray-300 px-4 py-3">
                    <div className="w-6 h-6 mr-3 flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <Input 
                      id="name" 
                      name="name" 
                      type="text" 
                      placeholder="Full Name" 
                      className="w-full border-0 focus:ring-0 px-0 py-0 text-gray-800 placeholder-gray-400 bg-transparent" 
                      required 
                    />
                  </div>
                </div>
                <div className="relative">
                  <div className="flex items-center bg-white rounded-full shadow-md border border-gray-300 px-4 py-3">
                    <div className="w-6 h-6 mr-3 flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      placeholder="Email" 
                      className="w-full border-0 focus:ring-0 px-0 py-0 text-gray-800 placeholder-gray-400 bg-transparent" 
                      required 
                    />
                  </div>
                </div>
                <div className="relative">
                  <div className="flex items-center bg-white rounded-full shadow-md border border-gray-300 px-4 py-3">
                    <div className="w-6 h-6 mr-3 flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <Input 
                      id="subject" 
                      name="subject" 
                      type="text" 
                      placeholder="Subject" 
                      className="w-full border-0 focus:ring-0 px-0 py-0 text-gray-800 placeholder-gray-400 bg-transparent" 
                      required 
                    />
                  </div>
                </div>
                <div className="relative">
                  <div className="flex items-start bg-white rounded-full shadow-md border border-gray-300 px-4 py-3">
                    <div className="w-6 h-6 mr-3 flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <Textarea 
                      id="message" 
                      name="message" 
                      placeholder="Message" 
                      rows={4} 
                      className="w-full border-0 focus:ring-0 px-0 py-0 text-gray-800 placeholder-gray-400 bg-transparent resize-none" 
                      required 
                    />
                  </div>
                </div>
                <div className="text-sm text-gray-700 font-medium mb-6">
                  By submitting you agree to the processing of your personal data as described in the Privacy Statement
                </div>
                <div className="flex justify-end">
                  <Button
                    type="submit"
                    className="bg-[#8B0000] hover:bg-[#6A0000] text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200"
                    disabled={isPending}
                  >
                    {isPending ? 'Sending...' : 'Submit'}
                  </Button>
                </div>
                {/* Display submission feedback */}
                {state && (
                  <p className={`mt-4 text-center ${state.success ? 'text-green-600' : 'text-red-600'}`}>
                    {state.message}
                  </p>
                )}
              </form>
            </div>
          </div>
          </div>
        </div>
      </div>
      </main>
    </div>
  )
}
