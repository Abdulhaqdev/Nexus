const STAR = '★'

function formatPrice(n) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: n % 1 ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(n)
}

export default function ProductCard({ product }) {
  const hasDiscount = product.discount > 0

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0f1117] transition hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5">
      <div className="relative aspect-[400/252] overflow-hidden bg-[#161922]">
        <img
          src={product.image}
          alt=""
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {product.isNew && (
            <span className="rounded-md bg-emerald-500 px-2 py-0.5 text-xs font-bold text-[#07080c]">
              Yangi
            </span>
          )}
          {hasDiscount && (
            <span className="rounded-md bg-rose-500/90 px-2 py-0.5 text-xs font-bold text-white">
              -{product.discount}%
            </span>
          )}
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/55">
            <span className="rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
              Tugagan
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 text-left">
        <p className="text-xs font-medium uppercase tracking-wide text-emerald-400/90">
          {product.category}
        </p>
        <h3 className="mt-1 text-lg font-semibold leading-snug text-white">
          {product.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-gray-400">
          {product.description}
        </p>
        <div className="mt-3 flex items-center gap-1 text-sm text-amber-400">
          <span aria-hidden>{STAR}</span>
          <span className="font-medium text-white">{product.rating}</span>
          <span className="text-gray-500">({product.reviews})</span>
        </div>
        <div className="mt-4 flex flex-wrap items-baseline gap-2">
          <span className="text-xl font-bold text-white">
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-gray-500 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
        <button
          type="button"
          disabled={!product.inStock}
          className={`mt-4 w-full rounded-xl bg-gradient-to-r py-2.5 text-sm font-semibold text-[#07080c] shadow-lg transition enabled:cursor-pointer enabled:hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 ${product.inStock ? 'from-emerald-400 to-teal-500 shadow-emerald-500/25' : 'from-gray-600 to-gray-700 shadow-none'}`}
        >
          {product.inStock ? 'Savatchaga' : 'Mavjud emas'}
        </button>
      </div>
    </article>
  )
}
