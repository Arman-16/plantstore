import { useState } from "react"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Stats from "../components/Stats"
import Features from "../components/Features"
import Products from "../components/Products"
import Testimonials from "../components/Testimonials"
import Newsletter from "../components/Newsletter"
import Blog from "../components/Blog"
import Footer from "../components/Footer"
import Categories from "../components/Categories"
import Salebanner from "../components/Salebanner"


export default function Home() {
    const [cartCount, setCartCount] = useState(0)
  return (
    <>
      <Navbar cartCount={cartCount} />
      <Hero />
      <Stats />
      <Features />
      <Categories />
      <Products cartCount={cartCount} setCartCount={setCartCount} />
      <Salebanner />
      <Testimonials />
      <Newsletter/>
      <Blog />
      <Footer />
     
    </>
  )
}
