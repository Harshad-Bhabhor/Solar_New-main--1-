import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/919876543210?text=Hi!%20I'm%20interested%20in%2520a%20solar%20rooftop%20system%20for%20my%20property%20in%20Gujarat.%20Please%20guide%20me.`;

  return (
    <>
      {/* Desktop Floating Actions */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col gap-3">
        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transform transition-all duration-300 flex items-center justify-center relative group"
          title="Chat on WhatsApp"
        >
          <MessageSquare className="h-6 w-6" />
          <span className="absolute right-full mr-3 bg-dark/90 text-white text-xs px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-md">
            WhatsApp Consult
          </span>
          <span className="absolute inset-0 rounded-full animate-ping bg-emerald-500/20 pointer-events-none"></span>
        </a>

        {/* Call Now Button */}
        <a
          href="tel:+919876543210"
          className="bg-secondary hover:bg-secondary-hover text-white p-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transform transition-all duration-300 flex items-center justify-center relative group"
          title="Call Expert"
        >
          <Phone className="h-6 w-6" />
          <span className="absolute right-full mr-3 bg-dark/90 text-white text-xs px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-md">
            Call Solar Consultant
          </span>
        </a>

        {/* Scroll To Top */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="bg-dark/80 dark:bg-light/95 dark:text-dark dark:hover:bg-white text-white p-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transform transition-all duration-300 flex items-center justify-center border border-white/10 dark:border-dark/10"
            title="Back to Top"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Mobile Sticky CTA Banner & Floating WhatsApp */}
      <div className="fixed bottom-0 left-0 w-full z-40 md:hidden">
        {/* WhatsApp Mobile Float (positioned just above the sticky bar) */}
        <div className="absolute bottom-20 right-4 flex flex-col gap-3 items-end">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center"
            aria-label="WhatsApp chat"
          >
            <MessageSquare className="h-6 w-6" />
            <span className="absolute inset-0 rounded-full animate-ping bg-emerald-500/30 pointer-events-none"></span>
          </a>
          {showScrollTop && (
            <button
              onClick={scrollToTop}
              className="bg-dark/90 dark:bg-light dark:text-dark text-white p-3 rounded-full shadow-lg border border-white/10"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Bottom CTA Bar */}
        <div className="grid grid-cols-2 bg-white dark:bg-dark-light border-t border-light-border/70 dark:border-dark-border/40 shadow-[0_-8px_30px_rgb(0,0,0,0.12)]">
          <a
            href="tel:+919876543210"
            className="flex items-center justify-center gap-2 py-4 text-dark dark:text-white hover:bg-light/50 dark:hover:bg-dark/30 border-r border-light-border/70 dark:border-dark-border/40 font-heading font-bold text-sm"
          >
            <Phone className="h-4 w-4 text-secondary" />
            <span>Call Now</span>
          </a>
          <Link
            to="/contact"
            className="bg-primary hover:bg-primary-hover text-white flex items-center justify-center gap-2 py-4 font-heading font-extrabold text-sm"
          >
            <span>Get Free Quote</span>
          </Link>
        </div>
      </div>
    </>
  );
}
