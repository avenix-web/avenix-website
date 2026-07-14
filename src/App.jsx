import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useTheme } from './hooks/useTheme';

import Loader from './components/layout/Loader';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingButtons from './components/layout/FloatingButtons';
import CursorGlow from './components/layout/CursorGlow';

import Hero from './sections/Hero';
import TrustedBy from './sections/TrustedBy';
import About from './sections/About';
import Services from './sections/Services';
import WhyChooseUs from './sections/WhyChooseUs';
import Process from './sections/Process';
import Portfolio from './sections/Portfolio';
import Technologies from './sections/Technologies';
import Stats from './sections/Stats';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <CursorGlow />
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      <main className="relative overflow-hidden">
        <Hero />
        <TrustedBy />
        <About />
        <Services />
        <WhyChooseUs />
        <Process />
        <Portfolio />
        <Technologies />
        <Stats />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <FloatingButtons />
    </>
  );
}
