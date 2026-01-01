export default function Footer() {
  return (
    <footer className="relative bg-green-900/90 text-white pt-20">
      {/* Optional subtle background pattern or image */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="/footerplantimage.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-8">
        <div className="grid gap-12 md:grid-cols-4 text-white">

          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">PlantStore</h3>
            <p className="text-sm text-white/80 leading-relaxed">
              Bringing nature closer to your home with curated indoor plants.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {["Indoor Plants","Outdoor Plants","New Arrivals","Best Sellers"].map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="hover:text-white transition">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {["About Us","Blog","Careers","Contact"].map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="hover:text-white transition">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {["FAQs","Shipping","Returns","Privacy Policy"].map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="hover:text-white transition">{link}</a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 border-t border-white/20 pt-6 text-center text-sm text-white/70">
          © {new Date().getFullYear()} PlantStore. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
