import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Properties', href: '#properties' },
  { label: 'About', href: '#about' },
  { label: 'EMI Calculator', href: '#emi' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-3">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-1.5">
              <div className="flex">
                <div className="w-3 h-8 rounded-sm" style={{ backgroundColor: '#6B2D8B' }} />
                <div className="w-3 h-8 rounded-sm -ml-1.5" style={{ backgroundColor: '#C0232A' }} />
                <div className="w-3 h-8 rounded-sm -ml-1.5" style={{ backgroundColor: '#E8622A' }} />
              </div>
              <span
                className="text-lg sm:text-xl font-bold tracking-wide"
                style={{ color: '#6B2D8B', fontFamily: "'Playfair Display', serif" }}
              >
                SWAGAT PROPERTIES
              </span>
            </div>
            <span
              className="text-xs italic tracking-wider"
              style={{ color: '#C9A84C' }}
            >
              Since 2003
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-sm font-medium transition-colors duration-300 hover:text-[#6B2D8B] ${
                scrolled ? 'text-[#1C1C1C]' : 'text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="px-5 py-2.5 text-sm font-semibold rounded-lg border-2 transition-all duration-300 hover:shadow-lg"
            style={{
              backgroundColor: '#6B2D8B',
              color: '#fff',
              borderColor: '#C9A84C',
            }}
          >
            List Your Property
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" style={{ color: scrolled ? '#1C1C1C' : '#fff' }} />
          ) : (
            <Menu className="w-6 h-6" style={{ color: scrolled ? '#1C1C1C' : '#fff' }} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block px-4 py-3 text-sm font-medium text-[#1C1C1C] hover:bg-[#F9F7F4] hover:text-[#6B2D8B] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="block mx-4 mt-3 px-5 py-3 text-center text-sm font-semibold rounded-lg text-white"
            style={{ backgroundColor: '#6B2D8B' }}
          >
            List Your Property
          </a>
        </div>
      </div>
    </nav>
  );
}
