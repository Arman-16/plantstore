export default function Blog() {
    const blogs = [
  {
    id: 1,
    title: "5 Easy Plants for Beginners",
    category: "Plant Care",
    image: "/blogplantimage.jpg",
    excerpt:
      "Discover low-maintenance plants that thrive indoors with minimal care."
  },
  {
    id: 2,
    title: "How Plants Improve Mental Health",
    category: "Lifestyle",
    image: "/philodendranplant.jpg",
    excerpt:
      "Learn how greenery can boost mood, productivity, and overall well-being."
  },
  {
    id: 3,
    title: "Best Indoor Plants for Small Apartments",
    category: "Interior",
    image: "/snakeplant.jpg",
    excerpt:
      "Short on space? These plants are perfect for compact living areas."
  }
]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
       <div className="text-center max-w-2xl mx-auto">
  <h2 className="text-3xl md:text-4xl font-bold text-green-800">
    From Our Blog
  </h2>
  
  <p className="mt-4 text-gray-600">
    Tips, trends, and inspiration for plant lovers.
  </p>
  <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
  {blogs.map((blog) => (
    <article
      key={blog.id}
      className="bg-white rounded-2xl shadow-soft overflow-hidden drop-shadow-lg"
    >
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-48 object-cover"
        loading="lazy"
      />

      <div className="p-6">
        <span className="text-xs text-primary font-semibold uppercase">
          {blog.category}
        </span>

        <h3 className="mt-2 font-semibold text-lg text-dark">
          {blog.title}
        </h3>

        <p className="mt-2 text-sm text-gray-600">
          {blog.excerpt}
        </p>

        <a
          href="#"
          className="inline-block mt-4 text-primary font-medium text-sm"
        >
          Read More →
        </a>
      </div>
    </article>
  ))}
</div>


</div>

      </div>
    </section>
  )
}
