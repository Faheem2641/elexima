"use client"

import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export default function CheckoutConfirmPage() {
  const router = useRouter()
  return (
    <div className="min-h-screen bg-[#E8E9EA]">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="bg-white p-6 rounded-lg shadow-md max-w-3xl mx-auto">
          <h2 className="text-xl font-semibold mb-6">Contact information</h2>

          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input className="w-full p-3 border rounded-md bg-gray-50" placeholder="Email" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full name</label>
              <input className="w-full p-3 border rounded-md bg-gray-50" placeholder="Your full name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
              <select className="w-full p-3 border rounded-md bg-gray-50">
                <option>Pakistan</option>
              </select>
              <p className="text-xs text-gray-500 mt-2">Change shipping destination in the previous step if you want the country or state to be changed</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              <input className="w-full p-3 border rounded-md bg-gray-50" placeholder="Your address" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                <input className="w-full p-3 border rounded-md bg-gray-50" placeholder="Your city" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Postal code</label>
                <input className="w-full p-3 border rounded-md bg-gray-50" placeholder="Your postal code" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone number</label>
              <input className="w-full p-3 border rounded-md bg-gray-50" placeholder="Your phone number" />
            </div>
            <Button type="button" className="w-full bg-[#8B0000] hover:bg-[#6A0000] text-white" onClick={() => router.push("/checkout/success")}>Place order</Button>
          </form>
        </div>
      </main>
    </div>
  )
}


