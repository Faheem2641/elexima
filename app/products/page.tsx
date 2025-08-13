import Header from "@/components/header"
import ProductCard from "@/components/product-card"
import { products } from "@/lib/products" // Import products data

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-[#080f1a]">
      <Header />
      <main className="container mx-auto px-4 py-32 md:py-20">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 md:mb-8 text-center">Our Products</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              imageSrc={product.images[0]} // Use the first image as the card thumbnail
              title={product.name}
              originalPrice={product.originalPrice}
              salePrice={product.salePrice}
              link={`/products/${product.slug}`} // Link to the new dynamic product page
            />
          ))}
        </div>
      </main>
    </div>
  )
}
