export default function Hero() {
  return (
    <section className="bg-soft py-20" style={{ backgroundImage: 'url(/heroplant.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>

      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        
        <div>
            <p className="mt-6 text-gray-600 max-w-lg">
               Bring new life to your space.
                </p>
          <h2 className="text-4xl md:text-5xl font-bold text-green-800 leading-tight max-w-lg">
            Find beautiful indoor plants that fit every corner of your home.
          </h2>

          

          <p className="mt-6 text-gray-600 max-w-lg">
            Carefully curated greenery to bring freshness, calm, and beauty into your living space.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-green-800 text-white px-6 py-3 rounded-xl shadow-soft cursor-pointer hover:bg-green-700 transition">
              Shop Plants
            </button>
            <button className="border px-6 py-3 rounded-xl cursor-pointer hover:bg-green-700 transition hover:text-white">
              Learn More
            </button>
          </div>
        </div>
 
      
      </div>
    </section>
  )
}
