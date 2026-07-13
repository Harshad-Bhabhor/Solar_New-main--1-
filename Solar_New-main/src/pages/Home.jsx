import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { subsidyData } from '../config/subsidyData';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BatteryCharging,
  Building2,
  CheckCircle2,
  Factory,
  Home as HomeIcon,
  MessageSquare,
  Phone,
  PlayCircle,
  Shield,
  Sparkles,
  Star,
  Sun,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';

const stats = [
  { value: '750+', label: 'Installations' },
  { value: '18k+', label: 'MWh Generated' },
  { value: '99.2%', label: 'Happy Clients' },
  { value: '25 Yrs', label: 'Panel Warranty' },
];

const productCategories = [
  {
    title: 'Solar Panels',
    description: 'High-efficiency modules for homes, offices, and rooftops.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
    icon: Sun,
    price: 'From ₹18,000',
  },
  {
    title: 'Solar Inverters',
    description: 'Smart inverters for reliable, grid-tied performance.',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80',
    icon: Zap,
    price: 'From ₹45,000',
  },
  {
    title: 'Solar Batteries',
    description: 'Store more power and stay protected during outages.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80',
    icon: BatteryCharging,
    price: 'From ₹62,000',
  },
  {
    title: 'Complete Systems',
    description: 'Turnkey rooftop packages with premium design and support.',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80',
    icon: HomeIcon,
    price: 'From ₹1.2 Lakh',
  },
  {
    title: 'Commercial Solutions',
    description: 'Scalable systems for factories, offices, and campuses.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
    icon: Building2,
    price: 'Custom Quote',
  },
  {
    title: 'Residential Solutions',
    description: 'Elegant installations that lower bills and raise comfort.',
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80',
    icon: HomeIcon,
    price: 'From ₹1.5 Lakh',
  },
];

const featuredProducts = [
  {
    name: 'Mono PERC 550W Panel',
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=900&q=80',
    price: '₹18,000',
    efficiency: '22.5%',
    warranty: '25 Years',
    capacity: '550W',
    badge: 'Best Seller',
  },
  {
    name: 'Hybrid Inverter 5kW',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80',
    price: '₹88,000',
    efficiency: '98.2%',
    warranty: '10 Years',
    capacity: '5kW',
    badge: 'New',
  },
  {
    name: 'Lithium Battery 10kWh',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    price: '₹1.2 Lakh',
    efficiency: '95%',
    warranty: '7 Years',
    capacity: '10kWh',
    badge: 'Premium',
  },
];

const benefits = [
  { icon: Zap, title: 'High Efficiency', description: 'Premium panels with strong output even in peak heat.' },
  { icon: Shield, title: '25-Year Warranty', description: 'Long-term performance protection for your investment.' },
  { icon: Award, title: 'Certified Experts', description: 'Engineered installations with clean, compliant execution.' },
  { icon: BadgeCheck, title: 'Government Support', description: 'Subsidy guidance and documentation handled end to end.' },
];

const whyChooseUs = [
  { icon: Sparkles, title: 'Premium Components', text: 'Trusted modules, inverters, and batteries made for Indian conditions.' },
  { icon: HomeIcon, title: 'Fast Installation', text: 'Most rooftop systems are completed within a few days.' },
  { icon: Building2, title: 'On-Time Support', text: 'Dedicated engineers and after-sales assistance whenever needed.' },
  { icon: Factory, title: 'Tailored Design', text: 'Residential, commercial, and industrial layouts built around your roof.' },
];

const projects = [
  {
    title: 'Luxury Villa, Ahmedabad',
    type: 'Residential',
    size: '6.5 kW',
    savings: '₹1.2 Lakh/Year',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Office Complex, Vadodara',
    type: 'Commercial',
    size: '42 kW',
    savings: '₹6.8 Lakh/Year',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Factory Roof, Surat',
    type: 'Industrial',
    size: '85 kW',
    savings: '₹11.4 Lakh/Year',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  },
];

const testimonials = [
  {
    name: 'Harish Bhai Patel',
    city: 'Bopal, Ahmedabad',
    rating: 5,
    review: 'The installation was quick, neat, and the savings appeared almost immediately.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  },
  {
    name: 'Sonal Shah',
    city: 'Alkapuri, Vadodara',
    rating: 5,
    review: 'Everything from planning to subsidy guidance felt effortless and transparent.',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
  },
  {
    name: 'Ketan Savaliya',
    city: 'Katargam, Surat',
    rating: 5,
    review: 'Our factory now runs with better efficiency and a much lower power bill.',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
  },
];

function AnimatedCounter({ value, label, suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const numericValue = Number(String(value).replace(/[^\d.]/g, ''));
    if (Number.isNaN(numericValue)) return;

    let startTime = null;
    const duration = 1000;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setDisplayValue(Math.round(numericValue * progress));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [value]);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur">
      <div className="font-heading text-2xl font-black text-white">
        {displayValue}
        {suffix}
      </div>
      <div className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-gray-300">{label}</div>
    </div>
  );
}

export default function Home() {
  const [bill, setBill] = useState(3000);
  const [city, setCity] = useState('Ahmedabad');
  const [sector, setSector] = useState('residential');
  const [calcResults, setCalcResults] = useState(null);

  useEffect(() => {
    const calc = subsidyData.calculator;
    let kw = 0;
    let subsidy = 0;
    let totalCost = 0;
    let savings = 0;
    let payback = 0;
    let co2 = 0;

    if (sector === 'residential') {
      kw = Math.round((bill / 1500) * 10) / 10;
      if (kw < 1) kw = 1;
      if (kw > 10) kw = 10;

      if (kw >= 3) {
        subsidy = 78000;
      } else if (kw >= 2) {
        subsidy = 60000;
      } else {
        subsidy = 30000;
      }

      totalCost = kw * calc.avgCostPerKw;
      savings = Math.round(kw * calc.avgUnitsGenPerKwPerMonth * 12 * calc.avgTariffPerUnit);
      payback = Math.round(((totalCost - subsidy) / savings) * 10) / 10;
      co2 = Math.round(kw * calc.co2OffsetPerKwPerYear * 10) / 10;
    } else {
      kw = Math.round((bill / 2200) * 10) / 10;
      if (kw < 5) kw = 5;
      if (kw > 100) kw = 100;

      subsidy = 0;
      totalCost = kw * 55000;
      savings = Math.round(kw * calc.avgUnitsGenPerKwPerMonth * 12 * 9.25);
      payback = Math.round((totalCost / savings) * 10) / 10;
      co2 = Math.round(kw * calc.co2OffsetPerKwPerYear * 10) / 10;
    }

    setCalcResults({
      kw,
      subsidy,
      totalCost,
      netCost: totalCost - subsidy,
      savings,
      payback,
      co2,
    });
  }, [bill, sector]);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#f59e0b', '#059669', '#ffffff'],
    });
  };

  return (
    <div className="overflow-hidden bg-light text-dark dark:bg-darker dark:text-light">
      <section className="relative isolate overflow-hidden">
        <img
          src="/assets/images/hero.png"
          alt="Solar rooftop installation"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-darker/95 via-darker/70 to-darker/40" />
        <div className="relative mx-auto flex min-h-[92vh] max-w-7xl items-center px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              <Sun className="h-4 w-4" />
              GEDA Empanelled · MNRE Approved
            </div>
            <h1 className="mt-6 font-heading text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Premium solar that cuts bills and boosts comfort.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-gray-300 sm:text-lg">
              Discover rooftop systems, batteries, and commercial solar solutions designed for Gujarat homes and businesses.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 font-heading font-bold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-hover"
              >
                Get Free Quote
              </Link>
              <a
                href="#products"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-3.5 font-heading font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                Explore Products
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-gray-200">
              {['10+ Years Experience', 'Certified Products', 'Fast Installation', 'Warranty Support'].map((item) => (
                <span key={item} className="rounded-full border border-white/15 bg-white/10 px-3 py-2">
                  <CheckCircle2 className="mr-2 inline h-4 w-4 text-primary" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 rounded-3xl bg-secondary p-6 text-white shadow-2xl md:grid-cols-4 md:p-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading text-3xl font-black sm:text-4xl">{stat.value}</div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-100">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Product Categories</p>
            <h2 className="mt-2 font-heading text-3xl font-black text-darker dark:text-white sm:text-4xl">
              Products first. Information second.
            </h2>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            Request a tailored recommendation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {productCategories.map((product, index) => {
            const Icon = product.icon;
            return (
              <motion.article
                key={product.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group overflow-hidden rounded-[28px] border border-light-border bg-white shadow-sm transition-all dark:border-dark-border/30 dark:bg-dark-light"
              >
                <img src={product.image} alt={product.title} className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-semibold text-secondary">{product.price}</span>
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-darker dark:text-white">{product.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">{product.description}</p>
                  <div className="mt-6 flex gap-3">
                    <Link to="/services" className="rounded-full border border-light-border px-4 py-2 text-sm font-semibold text-darker transition hover:border-primary hover:text-primary dark:border-dark-border/30 dark:text-light">
                      View Details
                    </Link>
                    <Link to="/contact" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-hover">
                      Get Quote
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-light-border bg-white p-8 shadow-sm dark:border-dark-border/30 dark:bg-dark-light lg:p-10">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">Featured Products</p>
              <h2 className="mt-2 font-heading text-3xl font-black text-darker dark:text-white sm:text-4xl">
                Premium systems with proven performance.
              </h2>
            </div>
            <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary">
              See recent projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <motion.article
                key={product.name}
                whileHover={{ y: -6, scale: 1.01 }}
                className="overflow-hidden rounded-[24px] border border-light-border bg-light/70 shadow-sm dark:border-dark-border/25 dark:bg-darker/60"
              >
                <div className="relative">
                  <img src={product.image} alt={product.name} className="h-56 w-full object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    {product.badge}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-heading text-xl font-bold text-darker dark:text-white">{product.name}</h3>
                    <span className="text-lg font-black text-primary">{product.price}</span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3 text-sm text-gray-500 dark:text-gray-400">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-gray-400">Efficiency</div>
                      <div className="mt-1 font-semibold text-darker dark:text-white">{product.efficiency}</div>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-gray-400">Warranty</div>
                      <div className="mt-1 font-semibold text-darker dark:text-white">{product.warranty}</div>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-gray-400">Capacity</div>
                      <div className="mt-1 font-semibold text-darker dark:text-white">{product.capacity}</div>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <Link to="/contact" className="flex-1 rounded-full bg-secondary px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-secondary-hover">
                      Compare
                    </Link>
                    <Link to="/contact" className="flex-1 rounded-full border border-light-border px-4 py-2 text-center text-sm font-semibold text-darker transition hover:border-primary hover:text-primary dark:border-dark-border/30 dark:text-light">
                      Book Visit
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-light-border bg-white p-8 shadow-sm dark:border-dark-border/30 dark:bg-dark-light">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">Benefits</p>
            <h2 className="mt-2 font-heading text-3xl font-black text-darker dark:text-white sm:text-4xl">
              Fast, premium, and easy to understand.
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl border border-light-border bg-light/70 p-5 dark:border-dark-border/25 dark:bg-darker/50">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-darker dark:text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[32px] bg-darker p-8 text-white shadow-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">Why choose us</p>
            <h2 className="mt-2 font-heading text-3xl font-black sm:text-4xl">
              Short, clear, and built for trust.
            </h2>
            <div className="mt-8 grid gap-4">
              {whyChooseUs.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/10 p-4">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-gray-300">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <AnimatedCounter value="12" label="Years Experience" suffix="+" />
              <AnimatedCounter value="1500" label="Projects Completed" suffix="+" />
              <AnimatedCounter value="99" label="Happy Customers" suffix="%" />
              <AnimatedCounter value="25" label="Cities Served" suffix="+" />
            </div>
          </div>
        </div>
      </section>

      <section id="calculator" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-light-border bg-white p-8 shadow-sm dark:border-dark-border/30 dark:bg-dark-light lg:p-10">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Quick Savings Estimate</p>
            <h2 className="mt-2 font-heading text-3xl font-black text-darker dark:text-white sm:text-4xl">
              Find the right solar size in under a minute.
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[24px] border border-light-border bg-light/70 p-6 dark:border-dark-border/25 dark:bg-darker/40">
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => { setSector('residential'); triggerConfetti(); }}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${sector === 'residential' ? 'bg-secondary text-white' : 'bg-white text-darker dark:bg-dark-light dark:text-light'}`}
                >
                  Residential
                </button>
                <button
                  onClick={() => setSector('commercial')}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${sector === 'commercial' ? 'bg-secondary text-white' : 'bg-white text-darker dark:bg-dark-light dark:text-light'}`}
                >
                  Commercial / Industrial
                </button>
              </div>
              <div className="mt-6">
                <label className="text-sm font-semibold text-gray-500 dark:text-gray-400">Monthly Electricity Bill</label>
                <input
                  type="range"
                  min={sector === 'residential' ? '500' : '5000'}
                  max={sector === 'residential' ? '20000' : '200000'}
                  step={sector === 'residential' ? '500' : '5000'}
                  value={bill}
                  onChange={(e) => setBill(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-white accent-secondary dark:bg-dark-light"
                />
                <div className="mt-2 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>₹{sector === 'residential' ? '500' : '5,000'}</span>
                  <span className="font-semibold text-darker dark:text-white">₹{bill.toLocaleString()}</span>
                </div>
              </div>
              <div className="mt-6">
                <label className="text-sm font-semibold text-gray-500 dark:text-gray-400">City</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-light-border bg-white px-4 py-3 text-sm text-darker outline-none focus:border-primary dark:border-dark-border/30 dark:bg-darker dark:text-light"
                >
                  <option value="Ahmedabad">Ahmedabad</option>
                  <option value="Vadodara">Vadodara</option>
                  <option value="Surat">Surat</option>
                  <option value="Rajkot">Rajkot</option>
                  <option value="Gandhinagar">Gandhinagar</option>
                </select>
              </div>
              <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/10 p-4 text-sm text-gray-600 dark:text-gray-300">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                  <span>We recommend the best size for your roof, budget, and subsidy eligibility.</span>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] bg-darker p-6 text-white">
              {calcResults ? (
                <>
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Sun className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">Estimated system</p>
                      <h3 className="font-heading text-2xl font-black">{calcResults.kw} kW rooftop setup</h3>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-gray-400">Estimated subsidy</div>
                      <div className="mt-2 font-heading text-xl font-black">₹{calcResults.subsidy.toLocaleString()}</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-gray-400">Net outlay</div>
                      <div className="mt-2 font-heading text-xl font-black">₹{calcResults.netCost.toLocaleString()}</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-gray-400">Payback</div>
                      <div className="mt-2 font-heading text-xl font-black">{calcResults.payback} Years</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-gray-400">Annual savings</div>
                      <div className="mt-2 font-heading text-xl font-black">₹{calcResults.savings.toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Link to="/contact" state={{ selectedService: sector }} className="flex-1 rounded-full bg-primary px-5 py-3 text-center font-semibold text-white transition hover:bg-primary-hover">
                      Confirm Free Site Survey
                    </Link>
                    <a href="tel:+919876543210" className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 font-semibold text-white transition hover:bg-white/10">
                      <Phone className="h-4 w-4" /> Call Expert
                    </a>
                  </div>
                </>
              ) : (
                <div className="flex h-full flex-col justify-center">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">Live estimate</p>
                  <p className="mt-3 text-sm leading-7 text-gray-300">Adjust your bill and sector to preview the recommended system size, subsidy, and payback.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Project Gallery</p>
            <h2 className="mt-2 font-heading text-3xl font-black text-darker dark:text-white sm:text-4xl">
              Real installations with measurable savings.
            </h2>
          </div>
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            Browse more work <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <motion.article key={project.title} whileHover={{ y: -6, scale: 1.01 }} className="overflow-hidden rounded-[24px] border border-light-border bg-white shadow-sm dark:border-dark-border/30 dark:bg-dark-light">
              <img src={project.image} alt={project.title} className="h-56 w-full object-cover" />
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-heading text-xl font-bold text-darker dark:text-white">{project.title}</h3>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{project.type}</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-500 dark:text-gray-400">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-gray-400">System size</div>
                    <div className="mt-1 font-semibold text-darker dark:text-white">{project.size}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-gray-400">Annual savings</div>
                    <div className="mt-1 font-semibold text-darker dark:text-white">{project.savings}</div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-light-border bg-white p-8 shadow-sm dark:border-dark-border/30 dark:bg-dark-light lg:p-10">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">Testimonials</p>
            <h2 className="mt-2 font-heading text-3xl font-black text-darker dark:text-white sm:text-4xl">
              Trusted by homeowners and businesses across Gujarat.
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <motion.article key={testimonial.name} whileHover={{ y: -4 }} className="rounded-[24px] border border-light-border bg-light/70 p-6 shadow-sm dark:border-dark-border/25 dark:bg-darker/50">
                <div className="flex items-center gap-1 text-primary">
                  {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                    <Star key={`${testimonial.name}-${starIndex}`} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-300">“{testimonial.review}”</p>
                <div className="mt-6 flex items-center gap-3">
                  <img src={testimonial.img} alt={testimonial.name} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <div className="font-heading font-bold text-darker dark:text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{testimonial.city}</div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-[32px] bg-gradient-to-r from-secondary to-primary p-8 text-white shadow-2xl lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-100">Ready to switch?</p>
              <h2 className="mt-3 font-heading text-3xl font-black sm:text-4xl">
                Reduce your electricity bills with a premium solar solution.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-emerald-50 sm:text-base">
                Get a free consultation, quick quote, and expert guidance tailored to your roof and budget.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href="tel:+919876543210" className="flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 font-semibold text-secondary transition hover:bg-emerald-50">
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <Link to="/contact" className="flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/20">
                <MessageSquare className="h-4 w-4" /> Get Quote
              </Link>
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/20">
                <PlayCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
