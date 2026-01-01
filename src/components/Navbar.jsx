import { useState } from "react"
import {TreePalm, Menu, X, ShoppingCart } from "lucide-react"

const links = ["Shop", "Plants", "About", "Contact"]

export default function Navbar({ cartCount }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/70 backdrop-blur-xl shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Brand */}
        <div className="text-lg font-medium tracking-tight text-green-900">
          <TreePalm size={28} className="inline mr-2 font-bold" /> PLANTSTORE
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10 text-sm text-green-900/80">
          {links.map(link => (
            <a
              key={link}
              href="#"
              className="hover:text-green-900 transition"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <button className="relative text-green-900/80 hover:text-green-900 transition cursor-pointer">
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full
                               bg-green-900 text-white text-[10px]
                               flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Soft CTA */}
          <button className="hidden md:block text-sm text-green-900 border cursor-pointer
                             border-green-900/20 px-5 py-2 rounded-full
                             hover:border-green-900 transition">
            Shop plants
          </button>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-green-900"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden
        ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav className="px-6 pb-6 flex flex-col gap-6 text-sm text-green-900/80 bg-white">
          {links.map(link => (
            <a key={link} href="#" onClick={() => setOpen(false)}>
              {link}
            </a>
          ))}

          <button className="mt-2 text-sm border border-green-900/20 px-5 py-2 rounded-full ">
            Shop plants
          </button>
        </nav>
      </div>
    </header>
  )
}
