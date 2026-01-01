export default function SaleBanner() {
  return (
    <section className="relative py-32">
      {/* Background Image with subtle gradient */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/Salebannerplantimage.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-green-900/40 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
        <p className="text-sm uppercase tracking-wide text-white/80 mb-2">
          Seasonal Offer
        </p>
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
          Go Green This Spring
        </h2>
        <p className="mt-4 text-lg md:text-xl text-white/90">
          <span className="font-bold">15% Off</span> All Indoor Plants
        </p>

        {/* CTA */}
        <button className="mt-8 px-8 py-3 rounded-full bg-white text-green-900 font-medium cursor-pointer
                           hover:bg-green-50 transition">
          Shop Now
        </button>
      </div>
    </section>
  )
}
