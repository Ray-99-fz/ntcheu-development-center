import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { About } from './components/About';
import { Programs } from './components/Programs';
import { Fees } from './components/Fees';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ApplicationForm } from './components/ApplicationForm';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  useEffect(() => {
    // Enable smooth scrolling for the entire page
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16 sm:pt-20">
        <HeroCarousel />
        <About />
        <Programs />
        <Fees />
        <WhyChooseUs />
        <ApplicationForm />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
