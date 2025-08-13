"use client"

import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function CheckoutPage() {
  const router = useRouter()
  const [form, setForm] = useState({ email: "", name: "", country: "Pakistan", address: "", city: "", postal: "", phone: "" })
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({})

  const handleChange = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = () => {
    const next: Partial<Record<keyof typeof form, string>> = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.email)) next.email = "Enter a valid email"
    if (!form.name.trim()) next.name = "Enter a full name"
    if (!form.address.trim()) next.address = "Enter an address"
    if (!form.city.trim()) next.city = "Enter a city"
    if (!form.postal.trim()) next.postal = "Enter a postal code"
    if (!form.phone.trim()) next.phone = "Enter a phone number"
    setErrors(next)
    return Object.keys(next).length === 0
  }
  return (
    <div className="min-h-screen bg-[#080f1a]">
      <Header />
      <main className="container mx-auto px-4 py-32 md:py-12">
        <div className="bg-[#8a8d8d] p-4 md:p-6 rounded-lg shadow-md max-w-3xl mx-auto">
          <h2 className="text-lg md:text-xl font-semibold mb-4 md:mb-6 text-white">Contact information</h2>

          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault()
              if (validate()) router.push("/checkout/confirm")
            }}
          >
            <div>
              <label className="block text-sm font-medium text-white mb-2">Email</label>
              <input className="w-full p-3 border rounded-md bg-white text-gray-900" placeholder="Email" value={form.email} onChange={handleChange("email")} />
              {errors.email && <p className="text-sm text-[#8B0000] mt-2">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">Full name</label>
              <input className="w-full p-3 border rounded-md bg-white text-gray-900" placeholder="Your full name" value={form.name} onChange={handleChange("name")} />
              {errors.name && <p className="text-sm text-[#8B0000] mt-2">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">Country</label>
              <select className="w-full p-3 border rounded-md bg-white text-gray-900" value={form.country} onChange={handleChange("country")}>
                <option value="Pakistan">Pakistan</option>
              </select>
              <p className="text-xs text-white mt-2">Change shipping destination in the previous step if you want the country or state to be changed</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">Address</label>
              <input className="w-full p-3 border rounded-md bg-white text-gray-900" placeholder="Your address" value={form.address} onChange={handleChange("address")} />
              {errors.address && <p className="text-sm text-[#8B0000] mt-2">{errors.address}</p>}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">City</label>
                <input className="w-full p-3 border rounded-md bg-white text-gray-900" placeholder="Your city" value={form.city} onChange={handleChange("city")} />
                {errors.city && <p className="text-sm text-[#8B0000] mt-2">{errors.city}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Postal code</label>
                <input className="w-full p-3 border rounded-md bg-white text-gray-900" placeholder="Your postal code" value={form.postal} onChange={handleChange("postal")} />
                {errors.postal && <p className="text-sm text-[#8B0000] mt-2">{errors.postal}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">Phone number</label>
              <input className="w-full p-3 border rounded-md bg-white text-gray-900" placeholder="Your phone number" value={form.phone} onChange={handleChange("phone")} />
              {errors.phone && <p className="text-sm text-[#8B0000] mt-2">{errors.phone}</p>}
            </div>
            <Button type="submit" className="w-full bg-[#8B0000] hover:bg-[#6A0000] text-white">Continue</Button>
          </form>
        </div>
      </main>
    </div>
  )
}


