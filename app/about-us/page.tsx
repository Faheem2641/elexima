import Header from "@/components/header"

export default function AboutUsPage() {
return (
    <div className="min-h-screen bg-[#080f1a]">
    <Header />
    <main className="container mx-auto px-4 pt-20 pb-12 md:pt-20 md:pb-24">
        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Left column: Large heading - constrained to timeline height */}
          <div className="w-full md:w-1/2 md:h-[40rem] relative">
            <div className="md:sticky md:top-[6rem]">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">About Us</h2>
              <p className="text-white/80 text-base md:text-lg mt-4 md:mt-6 leading-relaxed">
                At Elexima, we strive to ensure customer satisfaction. Our motto is to provide our customers with the best
                product and solution possible, that is reliable, economical, beneficial and safe.
              </p>
            </div>
          </div>

          {/* Right column: Timeline tabs */}
          <div className="w-full md:w-1/2 relative md:h-[55rem]">
            {/* Mobile Timeline - Stack format */}
            <div className="md:hidden space-y-6">
              <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/10 border border-blue-500/20 rounded-xl p-4">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#1a2332] border border-blue-500/30 text-white text-sm font-bold flex items-center justify-center mr-3">1</div>
                  <h3 className="text-white font-bold text-lg">Manufacture of Industrial Equipment</h3>
                </div>
                <p className="text-white/70 text-sm">From design through fabrication, erection & commissioning - we deliver complete electrical solutions for industrial projects.</p>
              </div>
              
              <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/10 border border-blue-500/20 rounded-xl p-4">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#1a2332] border border-blue-500/30 text-white text-sm font-bold flex items-center justify-center mr-3">2</div>
                  <h3 className="text-white font-bold text-lg">Medical Equipment Design and Manufacture</h3>
                </div>
                <p className="text-white/70 text-sm">Advanced medical equipment design and manufacturing and solutions.</p>
              </div>
              
              <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/10 border border-blue-500/20 rounded-xl p-4">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#1a2332] border border-blue-500/30 text-white text-sm font-bold flex items-center justify-center mr-3">3</div>
                  <h3 className="text-white font-bold text-lg">Lighting Solution Design and Manufacture</h3>
                </div>
                <p className="text-white/70 text-sm">Providing optic solution design and manufacture for advanced optical systems.</p>
              </div>
              
              <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/10 border border-blue-500/20 rounded-xl p-4">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#1a2332] border border-blue-500/30 text-white text-sm font-bold flex items-center justify-center mr-3">4</div>
                  <h3 className="text-white font-bold text-lg">Electronic Product Design and Manufacture</h3>
                </div>
                <p className="text-white/70 text-sm">Optimize your products on-demand to secure essential certifications.</p>
              </div>
              
              <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/10 border border-blue-500/20 rounded-xl p-4">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#1a2332] border border-blue-500/30 text-white text-sm font-bold flex items-center justify-center mr-3">5</div>
                  <h3 className="text-white font-bold text-lg">Solutions for Holography</h3>
                </div>
                <p className="text-white/70 text-sm">We provide graphics, photo-realistic rendering and computational photography services for diverse visual needs.</p>
              </div>
            </div>

            {/* Desktop Timeline - Original format */}
            <div className="hidden md:block">
            {/* Vertical line inspired by the reference image */}
            <div className="absolute left-1/2 top-4 bottom-4 w-px bg-blue-900/30 transform -translate-x-1/2" aria-hidden="true"></div>
            {/* Glowing numbered dots - evenly spaced */}
            <div className="hidden md:block absolute left-1/2 top-8 w-12 h-12 rounded-full text-white text-sm font-bold border border-blue-500/30 shadow-[0_0_50px_15px_rgba(59,130,246,0.3)] transform -translate-x-1/2" aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a2332' }}>1</div>
            <div className="hidden md:block absolute left-1/2 top-[10rem] w-12 h-12 rounded-full text-white text-sm font-bold border border-blue-500/30 shadow-[0_0_50px_15px_rgba(59,130,246,0.3)] transform -translate-x-1/2" aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a2332' }}>2</div>
            <div className="hidden md:block absolute left-1/2 top-[20rem] w-12 h-12 rounded-full text-white text-sm font-bold border border-blue-500/30 shadow-[0_0_50px_15px_rgba(59,130,246,0.3)] transform -translate-x-1/2" aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a2332' }}>3</div>
            <div className="hidden md:block absolute left-1/2 top-[30rem] w-12 h-12 rounded-full text-white text-sm font-bold border border-blue-500/30 shadow-[0_0_50px_15px_rgba(59,130,246,0.3)] transform -translate-x-1/2" aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a2332' }}>4</div>
            <div className="hidden md:block absolute left-1/2 top-[40rem] w-12 h-12 rounded-full text-white text-sm font-bold border border-blue-500/30 shadow-[0_0_50px_15px_rgba(59,130,246,0.3)] transform -translate-x-1/2" aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a2332' }}>5</div>
            
            {/* Step 1: Text on right side */}
            <div className="hidden md:block absolute left-[calc(50%+3rem)] top-4 w-[200px]">
              <h3 className="text-white font-bold text-lg mb-2">Manufacture of Industrial Equipment</h3>
              <p className="text-white/70 text-sm">From design through fabrication, erection & commissioning - we deliver complete electrical solutions for industrial projects.</p>
            </div>
            
            {/* Step 2: Text on left side */}
            <div className="hidden md:block absolute right-[calc(50%+3rem)] top-[9rem] w-[200px] text-right">
              <h3 className="text-white font-bold text-lg mb-2">Medical Equipment Design and Manufacture</h3>
              <p className="text-white/70 text-sm">Advanced medical equipment design and manufacturing and solutions.</p>
            </div>
            
            {/* Step 3: Text on right side */}
            <div className="hidden md:block absolute left-[calc(50%+3rem)] top-[19rem] w-[200px]">
              <h3 className="text-white font-bold text-lg mb-2">Lighting Solution Design and Manufacture</h3>
              <p className="text-white/70 text-sm">Providing optic solution design and manufacture for advanced optical systems.</p>
            </div>
            
            {/* Step 4: Text on left side */}
            <div className="hidden md:block absolute right-[calc(50%+3rem)] top-[29rem] w-[200px] text-right">
              <h3 className="text-white font-bold text-lg mb-2">Electronic Product Design and Manufacture</h3>
              <p className="text-white/70 text-sm">Optimize your products on-demand to secure essential certifications.</p>
            </div>
            
            {/* Step 5: Text on right side */}
            <div className="absolute left-[calc(50%+3rem)] top-[39rem] w-[200px]">
              <h3 className="text-white font-bold text-lg mb-2">Solutions for Holography</h3>
              <p className="text-white/70 text-sm">We provide graphics, photo-realistic rendering and computational photography services for diverse visual needs.</p>
            </div>
            </div>
          </div>
        </div>

        {/* Company Details Card */}
        <div className="mt-8 md:mt-10 bg-gradient-to-br from-[#0a1222] via-[#080f1a] to-[#0B1426] p-6 md:p-8 rounded-2xl shadow-2xl relative overflow-hidden border border-blue-500/30 shadow-[0_0_50px_15px_rgba(59,130,246,0.2)]">
          {/* Space gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-blue-800/30 to-[#0a1222]/40"></div>

          {/* Corner gradient orbs only */}
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-gradient-to-br from-blue-500/30 to-blue-800/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-tr from-blue-600/30 to-[#0a1222]/30 rounded-full blur-xl"></div>

          <div className="relative z-10">
          <h3 className="text-xl md:text-2xl font-semibold text-white mb-4 md:mb-6">Company Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 text-white">
          <div>
              <p className="font-medium">• Registered Name:</p>
            <p>Elexima (PVT.) Limited.</p>
          </div>
          <div>
              <p className="font-medium">• Registered with:</p>
            <p>SECP, FBR</p>
          </div>
          <div>
              <p className="font-medium">• Area of Business:</p>
            <p>
              Industrial Electronics Manufacturing, RnD - Design & Development, Industrial Electronics Repair,
              Training & Consultation, Automation Solutions
            </p>
          </div>
          <div>
              <p className="font-medium">• Address:</p>
            <p>#204-A Link Arcade (54-B), Model Town Link Road, Lahore.</p>
          </div>
          <div>
              <p className="font-medium">• CEO:</p>
            <p>Bilal Ahmed</p>
          </div>
          <div>
              <p className="font-medium">• Email:</p>
            <p>elexima@elexima.com</p>
          </div>
          <div>
              <p className="font-medium">• Tel:</p>
            <p>+92-42-3221-1605</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
)
}
