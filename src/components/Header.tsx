import { useState, useEffect } from 'react';
import { Menu, X, Phone, BookMarked } from 'lucide-react';
import { navItems } from '@/data/site';
import { navigate, useRoute } from '@/lib/router';

export default function Header() {
  const route = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  const isActive = (path: string) =>
    path === '/' ? route === '/' : route.startsWith(path);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-50/95 backdrop-blur-md shadow-md shadow-navy-900/5'
          : 'bg-cream-50/80 backdrop-blur-sm'
      }`}
    >
      <div className="container-x flex items-center justify-between h-20">
        {/* Logo */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2.5 group"
          aria-label="Home"
        >
          <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-navy-800 text-gold-400 transition-transform duration-300 group-hover:scale-105">
            <BookMarked className="w-5 h-5" />
          </span>
          <span className="flex flex-col leading-none text-left">
            <span className="font-serif text-lg font-bold text-navy-900 tracking-tight">
              Quill &amp; Page
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold-600 font-medium">
              Publishing
            </span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                isActive(item.path)
                  ? 'text-gold-700'
                  : 'text-navy-700 hover:text-navy-900 hover:bg-navy-50'
              }`}
            >
              {item.label}
              {isActive(item.path) && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gold-500" />
              )}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+18005551234"
            className="hidden md:flex items-center gap-2 text-sm font-medium text-navy-700 hover:text-navy-900 transition-colors"
          >
            <Phone className="w-4 h-4 text-gold-600" />
            (800) 555-1234
          </a>
          <button
            onClick={() => navigate('/contact')}
            className="hidden sm:inline-flex btn-primary !px-5 !py-2.5 text-sm"
          >
            Get a Quote
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-navy-800 hover:bg-navy-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          mobileOpen ? 'max-h-[600px] border-t border-navy-100' : 'max-h-0'
        }`}
      >
        <nav className="container-x py-4 flex flex-col gap-1 bg-cream-50">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`px-4 py-3 text-left text-base font-medium rounded-lg transition-colors ${
                isActive(item.path)
                  ? 'bg-gold-50 text-gold-700'
                  : 'text-navy-700 hover:bg-navy-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => navigate('/contact')}
            className="btn-primary mt-3 w-full"
          >
            Get a Free Quote
          </button>
        </nav>
      </div>
    </header>
  );
}
