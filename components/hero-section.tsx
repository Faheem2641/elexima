"use client"

export default function HeroSection() {
  return (
    <section className="bg-[#080F1A] min-h-[105vh] flex flex-col items-center justify-center relative overflow-hidden isolate">
      {/* Top gradient background */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 z-0 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            background:
              "linear-gradient(to top right, oklch(0.6 0.15 240), oklch(0.5 0.2 260))",
          }}
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] opacity-30 sm:left-[calc(50%-20rem)] sm:w-[60rem] md:left-[calc(50%-25rem)] md:w-[70rem]"
        />
      </div>

      {/* Bottom gradient background */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[calc(100%-13rem)] z-0 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
      >
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            background:
              "linear-gradient(to top right, oklch(0.6 0.15 240), oklch(0.5 0.2 260))",
          }}
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 opacity-30 sm:left-[calc(50%+15rem)] sm:w-[60rem] md:left-[calc(50%+20rem)] md:w-[70rem]"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="grid lg:grid-cols-1 gap-12 items-center">
          <div className="space-y-8 text-center">
            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-7xl lg:text-8xl xl:text-9xl font-black leading-tight">
                <div className="text-white">FAST.</div>
                <div className="text-white">RELIABLE.</div>
                <div className="text-[#8B0000]">Elexima.</div>
              </h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
