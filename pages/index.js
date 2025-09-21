import Hero from '../components/Hero'
import Carousel from '../components/Carousel'
import Stats from '../components/Stats'
import Features from '../components/Features'
import Testimonials from '../components/Testimonials' // ✅ new import

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <Hero />

      {/* Image Carousel */}
      <Carousel />

      {/* Stats Section */}
      <Stats />

      {/* Features Section */}
      <Features />

      {/* Testimonials Section */}
      <Testimonials />
    </main>
  )
}
