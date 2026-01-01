export default function Newsletter() {
  return (
    <section className="py-20 bg-soft" style={{ backgroundImage: 'url(/newsletterplantimage.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-soft p-10 text-center">
  {/* text + form */}
  <h2 className="text-3xl md:text-4xl font-bold text-dark">
  Join Our Green Community
</h2>

<p className="mt-4 text-gray-600">
  Subscribe to receive plant care tips, exclusive offers, and new arrivals.
</p>

<form className="mt-8 flex flex-col sm:flex-row gap-4">
  <input
    type="email"
    placeholder="Enter your email"
    className="flex-1 px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary"
  />

  <button
    type="submit"
    className="bg-green-800 text-white px-6 py-3 rounded-xl cursor-pointer hover:bg-green-700 transition"
  >
    Subscribe
  </button>
</form>


</div>

      </div>
    </section>
  )
}
