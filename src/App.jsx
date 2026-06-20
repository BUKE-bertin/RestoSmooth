import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedMenu from './components/FeaturedMenu'
import Ingredients from './components/Ingredients'
import Testimonials from './components/Testimonials'
import OrderCTA from './components/OrderCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedMenu />
        <Ingredients />
        <Testimonials />
        <OrderCTA />
      </main>
      <Footer />
    </>
  )
}
