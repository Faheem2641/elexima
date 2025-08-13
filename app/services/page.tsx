import Header from "@/components/header"

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#080f1a]">
      <Header />
      <main className="container mx-auto px-4 py-12 md:py-20">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center">Our Services</h1>

        <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/10 border border-blue-500/20 rounded-xl p-6 max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold text-red-400 mb-4 pb-2 border-b-2 border-red-400 inline-block">
            Industrial Electronics Manufacturing
          </h2>
          <ul className="list-none text-gray-300 space-y-2 mt-4">
            <li>RnD, Design & Development</li>
            <li>Automation Solutions</li>
            <li>Industrial Electronics Repair</li>
            <li>Training & Consultation</li>
          </ul>
        </div>
      </main>
    </div>
  )
}
