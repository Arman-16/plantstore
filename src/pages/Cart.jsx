export default function Cart({ cartItems }) {
  const totalPrice = cartItems.reduce((sum, item) => {
    // Remove $ and convert to number
    const price = parseFloat(item.price.replace("$", ""))
    return sum + price
  }, 0)

  return (
    <section className="min-h-[60vh] py-20 bg-soft">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-green-800 mb-8">Your Cart</h2>

        {cartItems.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border p-3 flex flex-col hover:shadow-md transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="rounded-md aspect-4/5 object-cover"
                />
                <div className="mt-2 flex-1">
                  <h3 className="font-medium text-sm text-gray-800 line-clamp-2">
                    {item.name}
                  </h3>
                  <p className="text-green-700 font-semibold text-sm mt-1">
                    {item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {cartItems.length > 0 && (
          <div className="mt-8 text-right">
            <p className="text-green-800 font-semibold text-lg">
              Total: ${totalPrice.toFixed(2)}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
