import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import FeaturedItems from "@/components/featured-items"
import About from "@/components/about"
import Reviews from "@/components/reviews"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <FeaturedItems />
      <About />
      <Reviews />
      <Contact />
      <Footer />
    </>
  )
}
