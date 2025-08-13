import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import LogisticsSection from "@/components/logistics-section"
import DeliverySection from "@/components/delivery-section"
import IndustrySolutionsSection from "@/components/industry-solutions-section" // Import the new component
// Removed CTASection import

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#34495E]">
      <Header variant="dark" overlay />
      <HeroSection />
      <LogisticsSection />
      <IndustrySolutionsSection />
      <DeliverySection />
      {/* Removed CTASection component */}
    </div>
  )
}
