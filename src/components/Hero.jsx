export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-white/10 bg-[#07080c]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.85]"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 70% -10%, rgba(52, 211, 153, 0.35), transparent), radial-gradient(ellipse 50% 40% at 10% 40%, rgba(45, 212, 191, 0.12), transparent)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:flex lg:items-center lg:gap-12 lg:py-28 lg:px-8">
        <div className="max-w-xl flex-1 text-left">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-emerald-300">
            Yangi kolleksiya
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Texnika va aksessuarlar —{' '}
            <span className="bg-gradient-to-r from-emerald-300 to-teal-400 bg-clip-text text-transparent">
              Nexus
            </span>{' '}
            do‘konida
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-400 sm:text-lg">
            Tanlangan brendlar, tez yetkazib berish va kafolatli mahsulotlar. Zamonaviy
            texnika va aksessuarlar — bitta ishonchli manbada.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 px-6 py-3 text-sm font-semibold text-[#07080c] shadow-lg shadow-emerald-500/25 transition hover:brightness-110"
            >
              Mahsulotlarni ko‘rish
            </a>
            <a
              href="#footer"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Bog‘lanish
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-10">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                Yetkazib berish
              </dt>
              <dd className="mt-1 text-lg font-semibold text-white">24–48 soat</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                Mijozlar
              </dt>
              <dd className="mt-1 text-lg font-semibold text-white">12k+</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                Reyting
              </dt>
              <dd className="mt-1 text-lg font-semibold text-white">4.9 ★</dd>
            </div>
          </dl>
        </div>
        <div className="relative mt-12 flex flex-1 justify-center lg:mt-0">
          <div className="relative aspect-square w-full max-w-md rounded-3xl border border-white/10 bg-gradient-to-br from-[#0f1117] to-[#07080c] p-8 shadow-2xl shadow-black/50">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-emerald-400/20 blur-2xl" />
            <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-teal-500/15 blur-3xl" />
            <div className="relative flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0f1117]/80 p-6 backdrop-blur-sm">
              <div className="flex items-start justify-between">
                <span className="rounded-lg bg-emerald-500/20 px-2 py-1 text-xs font-semibold text-emerald-300">
                  Chegirmada
                </span>
                <span className="text-xs text-gray-500">SKU · NX-204</span>
              </div>
              <div className="my-6 flex flex-1 items-center justify-center rounded-xl bg-gradient-to-b from-white/5 to-transparent p-8">
                <div className="text-center">
                  <p className="text-sm text-gray-500">Asosiy mahsulot</p>
                  <p className="mt-2 text-2xl font-bold text-white">iPhone 15 Pro</p>
                  <p className="mt-1 text-emerald-400">$1,199</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Naqd / karta</span>
                <span className="font-medium text-white">0% muddatli to‘lov</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
