import Image from "next/image"
import Link from "next/link"

interface ProductCardProps {
  imageSrc: string
  title: string
  originalPrice: string
  salePrice: string
  link: string
}

export default function ProductCard({ imageSrc, title, originalPrice, salePrice, link }: ProductCardProps) {
  return (
    <Link href={link} className="block rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden w-full" style={{backgroundColor: '#8a8d8d'}}>
      <div className="relative w-full aspect-square flex items-center justify-center overflow-hidden">
        {/* Changed object-contain to object-cover for 100% fit */}
        <Image src={imageSrc || "/placeholder.svg"} alt={title} fill className="object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
        <div className="flex items-baseline space-x-2">
          <span className="text-gray-600 line-through">{originalPrice}</span>
          <span className="text-gray-900 font-bold text-xl">{salePrice}</span>
        </div>
      </div>
    </Link>
  )
}
