import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import WhyUs from './components/WhyUs';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <main className="font-inter overflow-x-hidden text-brand-stone bg-white">
      <Navbar />
      <section id="home">
        <Hero />
      </section>
      <Products />
      <WhyUs />
      <Gallery />
      <Location />
      <Contact />
      <Footer />
    </main>
  );
}
