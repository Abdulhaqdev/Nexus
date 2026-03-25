import { products } from '../data/products.js'
import ProductCard from './ProductCard.jsx'

export default function ProductGrid() {
  return (
    <section id="products" className="border-b border-white/10 bg-[#07080c] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400/90">
            Katalog
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Mashhur mahsulotlar
          </h2>
          <p className="mt-3 text-gray-400">
            Eng ko‘p tanlangan modellar — smartfon, noutbuk, audio va boshqa qurilmalar.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
