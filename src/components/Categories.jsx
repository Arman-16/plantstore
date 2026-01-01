export default function Categories() {
  const categories = [
    {
      title: "Indoor",
      subtitle: "Effortless Greenery",
      description:
        "Low-light, air-purifying plants that are easy to care for.",
      image: "/categoryplantimage1.jpg",
    },
    {
      title: "Outdoor",
      subtitle: "Garden-Ready",
      description:
        "Sun-loving plants that thrive outdoors and elevate patios & balconies.",
      image: "/categoryplantimage2.jpg",
    },
  ]

  return (
    <section className="py-32 bg-white">
      <div className="max-w-6xl mx-auto px-8 grid gap-12 md:grid-cols-2">
        {categories.map((cat, idx) => (
          <div
            key={idx}
            className="relative rounded-3xl overflow-hidden group cursor-pointer"
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `url(${cat.image})` }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30 transition-opacity duration-500 group-hover:bg-black/20" />

            {/* Content */}
            <div className="relative z-10 p-10 flex flex-col justify-between h-full text-white">
              <div>
                <span className="inline-block mb-4 text-xs tracking-wide text-white/80 uppercase">
                  {cat.title}
                </span>
                <h3 className="text-3xl font-semibold mb-2">{cat.subtitle}</h3>
                <p className="text-sm text-white/80 max-w-xs">{cat.description}</p>
              </div>

              {/* Ghost CTA */}
              <button className="mt-6 px-6 py-2 rounded-full border border-white/50
                                 text-white text-sm hover:bg-white hover:text-green-900
                                 transition cursor-pointer">
                Explore
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
