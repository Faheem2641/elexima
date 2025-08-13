import Header from "@/components/header"

export default function CeosMessagePage() {
  return (
    <div className="min-h-screen bg-[#080f1a] relative overflow-hidden">
      {/* Faded glowing line structure for page background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400 to-blue-600 shadow-[0_0_30px_3px_rgba(59,130,246,0.4)]"></div>
      <div className="absolute top-0 right-0 w-px h-32 bg-gradient-to-b from-blue-400 to-transparent shadow-[0_0_30px_3px_rgba(59,130,246,0.4)]"></div>
      <div className="absolute top-32 right-0 w-64 h-px bg-gradient-to-r from-blue-400 to-transparent transform rotate-45 origin-top-left shadow-[0_0_30px_3px_rgba(59,130,246,0.4)]"></div>
      
      {/* Left side glowing lines */}
      <div className="absolute top-0 left-0 w-px h-40 bg-gradient-to-b from-blue-400 to-transparent shadow-[0_0_25px_2px_rgba(59,130,246,0.3)]"></div>
      <div className="absolute top-40 left-0 w-48 h-px bg-gradient-to-r from-blue-400 to-transparent transform -rotate-45 origin-top-left shadow-[0_0_25px_2px_rgba(59,130,246,0.3)]"></div>
      <div className="absolute top-20 left-8 w-32 h-px bg-gradient-to-r from-transparent via-blue-300/40 to-transparent shadow-[0_0_15px_1px_rgba(59,130,246,0.2)] transform rotate-15"></div>
      <div className="absolute top-60 left-16 w-40 h-px bg-gradient-to-r from-transparent via-blue-300/30 to-transparent shadow-[0_0_12px_1px_rgba(59,130,246,0.15)] transform -rotate-20"></div>
      
      {/* Additional diagonal lines for more structure */}
      <div className="absolute top-16 left-1/4 w-96 h-px bg-gradient-to-r from-transparent via-blue-300/30 to-transparent shadow-[0_0_20px_2px_rgba(59,130,246,0.2)] transform rotate-12"></div>
      <div className="absolute top-48 left-1/3 w-80 h-px bg-gradient-to-r from-transparent via-blue-300/20 to-transparent shadow-[0_0_15px_1px_rgba(59,130,246,0.15)] transform -rotate-8"></div>
      
      {/* Lines under the tab area */}
      <div className="absolute top-96 left-1/2 w-72 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent shadow-[0_0_20px_2px_rgba(59,130,246,0.25)] transform -translate-x-1/2"></div>
      <div className="absolute top-[28rem] left-1/4 w-64 h-px bg-gradient-to-r from-transparent via-blue-300/40 to-transparent shadow-[0_0_15px_1px_rgba(59,130,246,0.2)] transform rotate-8"></div>
      <div className="absolute top-[32rem] right-1/4 w-56 h-px bg-gradient-to-r from-transparent via-blue-300/30 to-transparent shadow-[0_0_12px_1px_rgba(59,130,246,0.15)] transform -rotate-12"></div>
      <div className="absolute top-[36rem] left-1/3 w-80 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent shadow-[0_0_18px_2px_rgba(59,130,246,0.2)] transform rotate-5"></div>
      
      <Header />
      <main className="container mx-auto px-4 pt-20 pb-10 md:pt-10 md:pb-14 relative z-10">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">CEO's Message</h2>
        </div>

        <div className="bg-gradient-to-br from-[#0a1222] via-[#1a2332] to-[#0B1426] p-6 md:p-8 rounded-2xl shadow-2xl relative overflow-hidden border border-blue-500/30 shadow-[0_0_50px_15px_rgba(59,130,246,0.2)] max-w-3xl mx-auto">
          {/* Space gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-blue-800/30 to-[#0a1222]/40"></div>

          {/* Corner gradient orbs */}
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-gradient-to-br from-blue-500/30 to-blue-800/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-tr from-blue-600/30 to-[#0a1222]/30 rounded-full blur-xl"></div>

          <div className="relative z-10">
            <p className="text-white leading-relaxed mb-2 text-justify">
              I welcome all dear customers and partners who visited our homepage. Elexima introduces its technology in the
              field of automation equipment, industrial equipment manufacturing and provision of Custom solutions that
              require RnD, based on the 'Customer Satisfaction First Company'.
            </p>
            <p className="text-white leading-relaxed mb-2 text-justify">
              We are growing into a small but strong domestic company. Elexima aims to put customer values ahead of others
              and create better value for the customers through never-ending technological innovation. To this end, all
              executives and employees actively practice the core values of 'Customer Satisfaction, New Challenges, and
              Reliable Execution of customer requirements'.
            </p>
            <p className="text-white leading-relaxed mb-2 text-justify">
              We promise to do our best to develop new technology to realize customer satisfaction. We hope that our
              customers will also support Elexima's efforts to practice customer satisfaction.
            </p>
            <p className="text-white font-semibold text-right">Thank you.</p>
            <p className="text-white font-semibold text-right">Dr. Bilal Ahmed (PhD),</p>
            <p className="text-white font-semibold text-right">CEO of Elexima (Pvt.) Limited.</p>
          </div>
        </div>
      </main>
    </div>
  )
}
