import { useState, useEffect } from 'react';
import { GraduationCap, Menu, X } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2 text-[#1E3A8A] hover:opacity-80 transition-opacity"
          >
            <GraduationCap className="h-8 w-8" />
            <span className="font-bold text-lg sm:text-xl">Ntcheu Development Centre</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-gray-700 hover:text-[#1E3A8A] transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('programs')}
              className="text-gray-700 hover:text-[#1E3A8A] transition-colors"
            >
              Programs
            </button>
            <button
              onClick={() => scrollToSection('apply')}
              className="text-gray-700 hover:text-[#1E3A8A] transition-colors"
            >
              Apply
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-[#1E3A8A] transition-colors"
            >
              Contact
            </button>
            <button
              onClick={() => scrollToSection('apply')}
              className="bg-[#F59E0B] text-white px-6 py-2 rounded-lg hover:bg-[#D97706] transition-colors"
            >
              Apply Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-[#1E3A8A]"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('home')}
                className="text-gray-700 hover:text-[#1E3A8A] transition-colors text-left"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('programs')}
                className="text-gray-700 hover:text-[#1E3A8A] transition-colors text-left"
              >
                Programs
              </button>
              <button
                onClick={() => scrollToSection('apply')}
                className="text-gray-700 hover:text-[#1E3A8A] transition-colors text-left"
              >
                Apply
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-gray-700 hover:text-[#1E3A8A] transition-colors text-left"
              >
                Contact
              </button>
              <button
                onClick={() => scrollToSection('apply')}
                className="bg-[#F59E0B] text-white px-6 py-2 rounded-lg hover:bg-[#D97706] transition-colors text-center"
              >
                Apply Now
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
