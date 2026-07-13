import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X, Phone, SunDim } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <nav
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? 'glass-nav py-3 shadow-md' : 'bg-transparent py-5 text-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="group flex items-center gap-2">
            <div className="relative">
              <SunDim className="h-8 w-8 animate-spin-slow text-primary group-hover:text-primary-hover" />
              <div className="absolute inset-0 scale-110 rounded-full bg-primary/20 blur-sm" />
            </div>
            <span className={`font-heading text-2xl font-extrabold tracking-tight ${isScrolled ? 'text-dark dark:text-white' : 'text-white'}`}>
              Solis<span className="text-primary">Energy</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {[
              { path: '/', label: 'Home' },
              { path: '#products', label: 'Products' },
              { path: '/services', label: 'Services' },
              { path: '/portfolio', label: 'Projects' },
              { path: '/about', label: 'About' },
              { path: '/contact', label: 'Contact' },
            ].map((link) =>
              link.path.startsWith('#') ? (
                <a
                  key={link.path}
                  href={link.path}
                  className={`relative py-1 font-heading text-sm font-medium tracking-wide transition-colors duration-200 hover:text-primary ${isScrolled ? 'text-dark-light dark:text-gray-300' : 'text-white/90'}`}
                >
                  {link.label}
                </a>
              ) : (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `relative py-1 font-heading text-sm font-medium tracking-wide transition-colors duration-200 hover:text-primary ${
                      isActive ? 'text-primary' : isScrolled ? 'text-dark-light dark:text-gray-300' : 'text-white/90'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-primary" />}
                    </>
                  )}
                </NavLink>
              )
            )}
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`rounded-full border p-2 transition-all duration-200 ${
                isScrolled ? 'border-light-border text-dark hover:bg-light dark:border-dark-border dark:text-white dark:hover:bg-dark-light' : 'border-white/20 text-white hover:bg-white/10'
              }`}
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <a
              href="tel:+919876543210"
              className={`flex items-center gap-2 font-heading text-sm font-semibold transition-all duration-200 ${isScrolled ? 'text-secondary hover:text-secondary-hover' : 'text-white hover:text-primary'}`}
            >
              <Phone className="h-4 w-4" />
              <span>+91 98765 43210</span>
            </a>

            <Link to="/contact" className="rounded-full bg-primary px-5 py-2.5 font-heading text-sm font-bold text-white shadow-md transition hover:bg-primary-hover hover:shadow-lg">
              Get Free Quote
            </Link>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`rounded-full border p-2 transition-all duration-200 ${isScrolled ? 'border-light-border text-dark dark:border-dark-border dark:text-white' : 'border-white/20 text-white'}`}
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`rounded-lg p-2 transition-colors ${isScrolled ? 'text-dark dark:text-white' : 'text-white'}`}>
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute left-0 top-full w-full border-b border-light-border/50 bg-white shadow-xl transition-all duration-300 dark:border-dark-border/40 dark:bg-dark-light md:hidden">
          <div className="flex flex-col space-y-3 px-4 pb-6 pt-3">
            {[
              { path: '/', label: 'Home' },
              { path: '#products', label: 'Products' },
              { path: '/services', label: 'Services' },
              { path: '/portfolio', label: 'Projects' },
              { path: '/about', label: 'About' },
              { path: '/contact', label: 'Contact' },
            ].map((link) =>
              link.path.startsWith('#') ? (
                <a key={link.path} href={link.path} className="rounded-xl px-3 py-2.5 font-heading text-base font-semibold text-dark transition-colors hover:bg-light/50 dark:text-gray-300 dark:hover:bg-dark/40">
                  {link.label}
                </a>
              ) : (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2.5 font-heading text-base font-semibold transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'text-dark hover:bg-light/50 dark:text-gray-300 dark:hover:bg-dark/40'}`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}

            <div className="flex flex-col gap-4 border-t border-light-border px-3 pt-4 dark:border-dark-border/50">
              <a href="tel:+919876543210" className="flex items-center justify-center gap-2 rounded-xl border border-secondary py-3 font-heading font-bold text-secondary dark:border-emerald-400/50 dark:text-emerald-400">
                <Phone className="h-5 w-5" />
                <span>Call +91 98765 43210</span>
              </a>
              <Link to="/contact" className="rounded-xl bg-primary py-3 text-center font-heading font-bold text-white shadow-md">
                Get Free Site Survey
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
