import Header from "@/components/header"

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[#080f1a] relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/12 via-transparent to-blue-800/8"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/8 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/6 rounded-full blur-3xl"></div>
      
      <Header />
      <main className="container mx-auto px-4 py-32 md:py-20 relative z-10">
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 md:mb-4">Careers</h2>
          <p className="text-white text-base md:text-lg max-w-3xl mx-auto">We are a team of innovators creating a global impact.</p>
        </div>

        <div className="bg-[#0a1222] p-6 md:p-8 rounded-lg shadow-md max-w-6xl mx-auto mb-6 md:mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Left Card - Technician */}
            <div className="bg-gray-800 rounded-lg p-4 md:p-6 shadow-lg">
              <p className="text-gray-400 text-xs md:text-sm mb-2">Currently Hiring</p>
              <h3 className="text-white text-lg md:text-xl font-bold mb-3 md:mb-4">Technician (Electronics/Mechanical)</h3>
              <p className="text-gray-300 text-xs md:text-sm">Preferable Experience: &gt; 3 years</p>
            </div>

            {/* Middle Card - Let's work together */}
            <div className="bg-gray-900 rounded-lg p-4 md:p-6 shadow-lg">
              <div className="text-center">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                  Let's work <span className="text-blue-500">together</span>
                </h3>
                <p className="text-gray-400 text-xs md:text-sm mb-3 md:mb-4">Training & Consultation</p>
                <div className="bg-[#0a1222] px-3 md:px-4 py-2 rounded-lg shadow-md mt-3 md:mt-4 border border-blue-500/30 shadow-[0_0_20px_5px_rgba(59,130,246,0.15)]">
                  <h3 className="text-white text-base md:text-lg font-semibold mb-2 text-center">Send in your resumes at</h3>
                  <a
                    href="mailto:hr@elexima.com"
                    className="inline-block bg-[#8B0000] hover:bg-[#6A0000] text-white text-xs md:text-sm font-semibold px-3 md:px-4 py-2 rounded-full transition-colors duration-200"
                  >
                    hr@elexima.com
                  </a>
                </div>
              </div>
            </div>

            {/* Right Card - Mechatronics Engineer */}
            <div className="bg-gray-800 rounded-lg p-4 md:p-6 shadow-lg">
              <p className="text-gray-400 text-xs md:text-sm mb-2">Currently Hiring</p>
              <h3 className="text-white text-lg md:text-xl font-bold mb-3 md:mb-4">Mechatronics Engineer</h3>
              <p className="text-gray-300 text-xs md:text-sm">Preferable Experience: &gt; 2 years</p>
            </div>
          </div>
        </div>



      </main>
    </div>
  )
}
