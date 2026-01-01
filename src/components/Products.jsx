import { useState } from "react"

export default function Products({ cartCount, setCartCount }) {
  const [activeCategory, setActiveCategory] = useState("all")
  const [addedItems, setAddedItems] = useState([])

  const products = [
    { id: 1, name: "Philodendron", price: "$29.99", image: "/philodendranplant.jpg", category: "easy" },
    { id: 2, name: "Peace Lily", price: "$24.99", image: "/peacelilyplant.jpg", category: "easy" },
    { id: 3, name: "Calathea", price: "$34.99", image: "/calatheaplant.jpg", category: "new" },
    { id: 4, name: "ZZ Plant", price: "$19.99", image: "/zzplant.jpg", category: "new" },
    { id: 5, name: "Snake Plant", price: "$27.99", image: "/snakeplant.jpg", category: "easy" },
    { id: 6, name: "Anthurium", price: "$31.99", image: "/anthuriumplant.jpg", category: "easy" },
    { id: 7, name: "Pothos", price: "$21.99", image: "/pothosplant.jpg", category: "sale" },
    { id: 8, name: "Rubber Plant", price: "$36.99", image: "/ruberplant.jpg", category: "sale" },
  ]

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter(p => p.category === activeCategory)

  const categories = [
    { label: "All Plants", value: "all" },
    { label: "New Arrivals", value: "new" },
    { label: "Sales", value: "sale" },
    { label: "Easy Care", value: "easy" },
  ]

  return (
    <section className="py-32 bg-white">
      <div className="max-w-6xl mx-auto px-8 text-center">
        <h2 className="text-4xl font-semibold text-green-900">Our Favorite Plants</h2>
        <p className="mt-4 text-green-900/70 max-w-2xl mx-auto">
          Handpicked indoor plants loved by our customers.
        </p>

        {/* Category Filters */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {categories.map(cat => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2 rounded-full border text-sm transition cursor-pointer
                ${
                  activeCategory === cat.value
                    ? "bg-green-900 text-white border-green-900"
                    : "border-green-200 text-green-900 hover:bg-green-50"
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-1 md:grid-cols-4 lg:grid-cols-4">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="relative bg-white rounded-2xl overflow-hidden border border-green-900/10
                         shadow-sm hover:shadow-lg transition-transform hover:-translate-y-1"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[280px] object-cover rounded-t-2xl"
                loading="lazy"
              />

              <div className="p-6 flex flex-col gap-3">
                <h3 className="text-green-900 font-medium text-lg line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-green-800 font-semibold">{product.price}</p>

                <button
                  disabled={addedItems.includes(product.id)}
                  onClick={() => {
                    setCartCount(cartCount + 1)
                    setAddedItems([...addedItems, product.id])
                  }}
                  className={`mt-4 py-2 text-sm rounded-full w-full transition cursor-pointer
                    ${
                      addedItems.includes(product.id)
                        ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                        : "bg-green-900 text-white hover:bg-green-800"
                    }`}
                >
                  {addedItems.includes(product.id) ? "Added ✓" : "Add to Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
