import React from 'react';
import { Link } from 'react-router-dom';
import { SunDim, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-darker text-gray-400 border-t border-dark-border/40 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <SunDim className="h-7 w-7 text-primary animate-spin-slow" />
              <span className="font-heading font-extrabold text-xl tracking-tight text-white">
                Solis<span className="text-primary">Energy</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              Solar Energy Solutions Gujarat (Solis Energy) is an empanelled solar rooftop installer serving residential, commercial, and agricultural sectors across Gujarat. Powering a cleaner, greener tomorrow.
            </p>
            <div className="flex gap-4">
              {[
                { 
                  icon: (
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M9 8H7v3h2v9h3v-9h3.6l.4-3H12V6c0-.5.5-1 1-1h3V2h-4c-2.5 0-5 1.5-5 4v2z"/>
                    </svg>
                  ), 
                  url: '#',
                  label: 'Facebook'
                },
                { 
                  icon: (
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M18.2 2.4h3.3L14.3 11l8.5 11.2h-6.7l-5.2-6.8-6 6.8H1.6l7.6-8.7L1.1 2.4h6.9l4.7 6.3 5.5-6.3zm-1.2 17.6h1.8L7.1 4.2H5.1l11.9 15.8z"/>
                    </svg>
                  ), 
                  url: '#',
                  label: 'Twitter'
                },
                { 
                  icon: (
                    <svg className="h-5 w-5 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                  ), 
                  url: '#',
                  label: 'Instagram'
                },
                { 
                  icon: (
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  ), 
                  url: '#',
                  label: 'LinkedIn'
                }
              ].map((social, index) => {
                return (
                  <a
                    key={index}
                    href={social.url}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-dark-light hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-300 border border-dark-border/30"
                  >
                    {social.icon}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white text-lg mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { path: '/', label: 'Home Page' },
                { path: '/services', label: 'Our Services' },
                { path: '/portfolio', label: 'Project Portfolio' },
                { path: '/about', label: 'About Us' },
                { path: '/blog', label: 'Solar Guides & Blog' },
                { path: '/contact', label: 'Contact Us' }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    className="hover:text-primary transition-colors text-sm flex items-center gap-1.5"
                  >
                    <span className="text-primary text-xs">▪</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-white text-lg mb-6 tracking-wide">Solar Solutions</h4>
            <ul className="space-y-3">
              {[
                { path: '/services', label: 'Residential Solar Rooftop' },
                { path: '/services', label: 'Commercial Solar Arrays' },
                { path: '/services', label: 'Industrial Grid-Tie Projects' },
                { path: '/services', label: 'Solar Agricultural Pumps' },
                { path: '/services', label: 'Hybrid & Battery Storage' },
                { path: '/services', label: 'Annual Maintenance (AMC)' }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    className="hover:text-primary transition-colors text-sm flex items-center gap-1.5"
                  >
                    <span className="text-primary text-xs">▪</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-heading font-bold text-white text-lg mb-6 tracking-wide">Contact Offices</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Ahmedabad HQ:</strong>
                  <p className="mt-0.5 leading-relaxed text-gray-400">
                    401, Solar House, Opp. Karnavati Club, S.G. Highway, Ahmedabad - 380054
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Vadodara Branch:</strong>
                  <p className="mt-0.5 leading-relaxed text-gray-400">
                    202, Green Earth Complex, RC Dutt Road, Alkapuri, Vadodara - 390007
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <a href="tel:+919876543210" className="hover:text-primary transition-colors">
                  +91 98765 43210
                </a>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <a href="mailto:info@solisenergygujarat.com" className="hover:text-primary transition-colors">
                  info@solisenergygujarat.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-border/20 pt-8 mt-12 text-center text-xs flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Solar Energy Solutions Gujarat (Solis Energy). All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
            <a href="#" className="hover:text-primary">GEDA Approved Installer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
