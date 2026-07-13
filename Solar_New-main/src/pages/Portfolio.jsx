import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tag, MapPin, Zap, CircleDollarSign, Calendar } from 'lucide-react';

const categories = ['All', 'Residential', 'Commercial', 'Industrial', 'Agricultural'];

const projects = [
  {
    id: 1,
    title: '3kW Residential Rooftop Solar',
    category: 'Residential',
    location: 'Satellite, Ahmedabad',
    size: '3.3 kWp',
    savings: '₹48,000 / Year',
    panels: 'Mono PERC Bifacial',
    date: 'March 2026',
    description: 'Rooftop solar installation for a 3-BHK bungalow. Enabled PM Surya Ghar Yojana subsidy integration and Torrent Power net metering.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80',
    beforeDesc: 'Paying ₹4,500/mo electricity bill.',
    afterDesc: 'Electricity bill reduced to average ₹350/mo. Saved 3.9 tons CO2/yr.'
  },
  {
    id: 2,
    title: '15kW School Rooftop Project',
    category: 'Commercial',
    location: 'Alkapuri, Vadodara',
    size: '15 kWp',
    savings: '₹2,10,000 / Year',
    panels: 'Half-Cut Mono crystalline',
    date: 'January 2026',
    description: 'Solar electrification of a primary school roof. Designed to meet complete academic daytime loads including lighting and air conditioners.',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80',
    beforeDesc: 'Heavy grid reliance during school hours.',
    afterDesc: '100% daytime load offset. Excess units exported back to MGVCL.'
  },
  {
    id: 3,
    title: '250kW Textile Mill Installation',
    category: 'Industrial',
    location: 'GIDC Pandesara, Surat',
    size: '250 kWp',
    savings: '₹32,50,000 / Year',
    panels: 'High-Efficiency Bifacial Mono',
    date: 'November 2025',
    description: 'MW-scale commercial installation on metal roof sheets of a textile dyeing plant. Implemented high wind-resilient structural framing.',
    image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=600&q=80',
    beforeDesc: 'High peak industrial power charges.',
    afterDesc: 'Drastically lowered maximum demand charges. Quick 3-year ROI.'
  },
  {
    id: 4,
    title: '7.5 HP Solar Agricultural Pump',
    category: 'Agricultural',
    location: 'Anand District',
    size: '10 kWp',
    savings: '₹95,000 / Year',
    panels: 'Polycrystalline Blue Series',
    date: 'February 2026',
    description: 'Solar irrigation system with a 7.5 HP submersible pump for a tobacco and vegetable farm. Eliminates dependence on midnight power schedules.',
    image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=600&q=80',
    beforeDesc: 'Irrigating fields during random night power cuts.',
    afterDesc: 'Reliable daytime watering. Increased crop yield by 18%.'
  },
  {
    id: 5,
    title: '10kW Hospital Hybrid Solar System',
    category: 'Commercial',
    location: 'Kalawad Road, Rajkot',
    size: '10 kWp',
    savings: '₹1,55,000 / Year',
    panels: 'Mono PERC Cells',
    date: 'December 2025',
    description: 'Grid-interactive hybrid solar installation with lithium battery backup for critical diagnostic laboratory equipment.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80',
    beforeDesc: 'Diesel generator runtime during grid failures.',
    afterDesc: 'Seamless battery backup backup, reducing diesel fuel costs by 95%.'
  },
  {
    id: 6,
    title: '5kW Residential Net-Metering System',
    category: 'Residential',
    location: 'Nadiad Town',
    size: '5.4 kWp',
    savings: '₹84,000 / Year',
    panels: 'Mono PERC Bifacial',
    date: 'April 2026',
    description: 'Sleek dark solar tiles installation for a modern duplex. Seamless integration with UGVCL net metering system.',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80',
    beforeDesc: 'Paying ₹8,000/mo electricity bills.',
    afterDesc: 'Wiped out 95% of bills. Client exports ~150 units extra per month.'
  }
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="pt-24 pb-16 bg-light dark:bg-darker min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/10 via-transparent to-transparent py-16 dark:from-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="bg-primary/10 dark:bg-primary/20 text-primary font-heading font-extrabold text-sm px-4 py-1.5 rounded-full uppercase tracking-wider">
              Our Track Record
            </span>
            <h1 className="mt-4 font-heading font-extrabold text-4xl sm:text-5xl text-darker dark:text-white leading-tight">
              Solis Solar <span className="text-secondary dark:text-emerald-400">Installations</span>
            </h1>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Real projects delivered across Gujarat. Helping homeowners, commercial facilities, factories, and farmers switch to clean energy.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex justify-center flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`font-heading font-bold text-sm px-6 py-2.5 rounded-full border transition-all duration-300 ${
              activeFilter === cat
                ? 'bg-secondary border-secondary text-white shadow-md'
                : 'bg-white dark:bg-dark-light border-light-border dark:border-dark-border text-dark dark:text-gray-300 hover:border-primary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Portfolio Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="glass-card overflow-hidden group flex flex-col justify-between"
              >
                <div>
                  {/* Image Header */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-dark/80 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                      <Tag className="h-3.5 w-3.5 text-primary" />
                      <span>{project.category}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="font-heading font-extrabold text-xl text-darker dark:text-white mb-2">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500 font-medium mb-4">
                      <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span>{project.location}</span>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Specifications List */}
                    <div className="grid grid-cols-2 gap-4 bg-light/70 dark:bg-darker/50 p-4 rounded-xl border border-light-border dark:border-dark-border/20 text-xs mb-6">
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-primary shrink-0" />
                        <div>
                          <p className="text-gray-400 dark:text-gray-500">System Size</p>
                          <p className="font-bold text-darker dark:text-white mt-0.5">{project.size}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <CircleDollarSign className="h-4 w-4 text-secondary shrink-0" />
                        <div>
                          <p className="text-gray-400 dark:text-gray-500">Est. Savings</p>
                          <p className="font-bold text-darker dark:text-white mt-0.5">{project.savings}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-emerald-500 shrink-0" />
                        <div>
                          <p className="text-gray-400 dark:text-gray-500">Technology</p>
                          <p className="font-bold text-darker dark:text-white mt-0.5">{project.panels}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-blue-500 shrink-0" />
                        <div>
                          <p className="text-gray-400 dark:text-gray-500">Commissioned</p>
                          <p className="font-bold text-darker dark:text-white mt-0.5">{project.date}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Before / After Stats footer */}
                <div className="bg-light/40 dark:bg-dark-light/30 border-t border-light-border dark:border-dark-border/20 px-6 py-4 grid grid-cols-2 text-xs divide-x divide-light-border dark:divide-dark-border/20 text-center">
                  <div className="pr-2 text-left">
                    <span className="font-bold text-red-500 uppercase tracking-wider text-[10px] block">Before Solar</span>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">{project.beforeDesc}</p>
                  </div>
                  <div className="pl-4 text-left">
                    <span className="font-bold text-secondary dark:text-emerald-400 uppercase tracking-wider text-[10px] block">After Solar</span>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">{project.afterDesc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
