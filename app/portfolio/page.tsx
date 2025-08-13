import Header from "@/components/header"

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#080f1a]">
      <Header />
      <main className="container mx-auto px-4 py-32 md:py-12">
        <section className="bg-[#8a8d8d] p-4 md:p-6 rounded-lg shadow-md max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">RnD, Design & Development</h2>
          <p className="text-white leading-relaxed mb-4">
            Elexima has served clients in the field of RnD, Design & Development in several areas. We provide a one-stop
            solution for all your RnD needs.
          </p>

          <div className="mb-4">
            <img
              src="/images/rnd-prt1-ALp08-VZ353-TM6xo1.png"
              alt="Electronic Circuit & PCB design, Manufacture and Automated Testing"
              className="rounded-md w-full h-auto opacity-80 brightness-90"
            />
          </div>

          {/* Removed old bullet points as requested */}
        </section>

        {/* Delivered control and automatic inspection software */}
        <section className="bg-[#8a8d8d] p-4 md:p-6 rounded-lg shadow-md max-w-5xl mx-auto mt-4 md:mt-6">
          <p className="text-white leading-relaxed mb-3">
            We have delivered control and automatic inspection (vision/sensor based) software to our clients worldwide.
          </p>
          <img
            src="/images/rnd-prt2-me-POye-D15zsk9-Nr-K.png"
            alt="Control and automatic inspection (vision/sensor based) software"
            className="rounded-md w-full h-auto opacity-80 brightness-90"
          />
        </section>

        {/* Medical industry solutions */}
        <section className="bg-[#8a8d8d] p-4 md:p-6 rounded-lg shadow-md max-w-5xl mx-auto mt-4 md:mt-6">
          <p className="text-white leading-relaxed mb-3">
            We have designed and delivered solutions to the medical industry.
          </p>
          <img
            src="/images/rnd-prt3-A1aoey8z-Vju4-Xp0n.png"
            alt="Medical industry solutions designs"
            className="rounded-md w-full h-auto opacity-80 brightness-90"
          />
        </section>

        {/* Special lighting products */}
        <section className="bg-[#8a8d8d] p-4 md:p-6 rounded-lg shadow-md max-w-5xl mx-auto mt-4 md:mt-6">
          <p className="text-white leading-relaxed mb-3">
            We have designed specially designed lighting products for special purposes. This includes light source, body
            and optics for the luminaire.
          </p>
          <img
            src="/images/rnd-prt4-YD0yr-OKkjr-CROGp-X.png"
            alt="Specially designed lighting products"
            className="rounded-md w-full h-auto opacity-80 brightness-90"
          />
        </section>

        {/* AOI vision systems section with CTA (added under lighting products) */}
        <section className="bg-[#8a8d8d] p-4 md:p-6 rounded-lg shadow-md max-w-5xl mx-auto mt-4 md:mt-6">
          <p className="text-white leading-relaxed mb-3">
            We have designed and delivered automatic optical imaging (AOI) based vision systems to the manufacturing
            industry.
          </p>
          <img
            src="/images/rnd-prt5-Yg2-O7-GDODr-FWDx4-G.png"
            alt="AOI based vision systems"
            className="rounded-md w-full h-auto mb-4 opacity-80 brightness-90"
          />
          <div className="text-center">
            <a href="/services/rnd-design-development" className="inline-block bg-[#8B0000] hover:bg-[#6A0000] text-white px-4 md:px-6 py-2 md:py-3 text-sm md:text-base rounded-md">
              click here to see more
            </a>
          </div>
        </section>

        {/* Industrial Electronics Manufacturing */}
        <section className="bg-[#8a8d8d] p-4 md:p-6 rounded-lg shadow-md max-w-5xl mx-auto mt-4 md:mt-6">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-2">Industrial Electronics Manufacturing</h2>
          <p className="text-white leading-relaxed mb-4">
            Elexima has successfully provided its clients* with their accurate demands. We manufacture parts, products
            exactly according to the client's specifications.
          </p>
          <img
            src="/images/iem-prt1-mv0k-L3-Gl-RRtol3o8.png"
            alt="Industrial Electronics Manufacturing"
            className="rounded-md w-full h-auto opacity-80 brightness-90"
          />
          <div className="text-center mt-4">
            <a href="/services/industrial-electronics-repair" className="inline-block bg-[#8B0000] hover:bg-[#6A0000] text-white px-4 md:px-6 py-2 md:py-3 text-sm md:text-base rounded-md">
              click here to see more
            </a>
          </div>
        </section>

        {/* Automation Solutions */}
        <section className="bg-[#8a8d8d] p-4 md:p-6 rounded-lg shadow-md max-w-5xl mx-auto mt-4 md:mt-6">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-2">Automation Solutions</h2>
          <p className="text-white leading-relaxed mb-4">
            Elexima provides one stop solution for all your automation needs. We have served our clients worldwide*,
            starting from a concept to fully realized solution.
          </p>
          <img
            src="/images/aut-prt1-YZ9-WMPe-ZWw-Cx7jo-D.png"
            alt="Automation Solutions"
            className="rounded-md w-full h-auto opacity-80 brightness-90"
          />
          <div className="text-center mt-4">
            <a href="/services/automation-solutions" className="inline-block bg-[#8B0000] hover:bg-[#6A0000] text-white px-4 md:px-6 py-2 md:py-3 text-sm md:text-base rounded-md">
              click here to see more
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}
