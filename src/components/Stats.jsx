export default function Stats() {
  const stats = [
    { value: "1,900+", label: "Happy Customers" },
    { value: "8,000+", label: "Plants Delivered" },
    { value: "520+", label: "Plant Varieties" },
    { value: "4.9★", label: "Customer Rating" },
  ]

  return (
    <section className="-mt-16 relative z-10">
      <div className="max-w-6xl mx-auto bg-white shadow-soft rounded-2xl drop-shadow-md grid grid-cols-2 md:grid-cols-4">
        {stats.map((item, i) => (
          <div key={i} className="p-6 text-center">
            <h3 className="text-2xl font-bold text-green-800">
              {item.value}
            </h3>
            <p className="text-gray-500 text-sm">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
