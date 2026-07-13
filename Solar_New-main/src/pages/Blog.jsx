import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Clock, ChevronRight } from 'lucide-react';

const blogPosts = [
  {
    id: 'pm-surya-ghar-gujarat-guide',
    title: 'Complete Guide to PM Surya Ghar Muft Yojana in Gujarat',
    excerpt: 'Learn about the eligibility requirements, required documents, and empanelled vendor selection process for the PM Surya Ghar solar rooftop subsidy scheme in Gujarat.',
    date: 'June 02, 2026',
    author: 'Solis Editorial',
    readTime: '6 Min Read',
    category: 'Government Schemes',
    keywords: ['PM Surya Ghar Yojana Gujarat', 'Solar Subsidy Gujarat'],
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'gujarat-solar-subsidy-2026',
    title: 'Demystifying Solar Subsidies in Gujarat: 1kW to 10kW Costs',
    excerpt: 'How much does solar panel installation cost in Ahmedabad and Vadodara after GEDA subsidies? We break down residential pricing, subsidy slabs, and expected payback periods.',
    date: 'May 28, 2026',
    author: 'Meera Shah',
    readTime: '5 Min Read',
    category: 'Subsidy & Cost',
    keywords: ['Solar Subsidy Gujarat', 'Solar Panel Installation Gujarat'],
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'net-metering-discoms-explained',
    title: 'How Net Metering Works with Torrent Power, PGVCL, & MGVCL',
    excerpt: 'Exporting excess solar energy back to your DISCOM can earn you credits. Discover the bi-directional solar net-meter application and approval steps in Gujarat.',
    date: 'May 15, 2026',
    author: 'Dr. Ramesh Patel',
    readTime: '8 Min Read',
    category: 'Technical Guide',
    keywords: ['Net Metering Gujarat', 'Rooftop Solar Gujarat'],
    image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'solar-vs-traditional-electricity',
    title: 'Solar Power vs. Grid Electricity: A Detailed Financial Analysis',
    excerpt: 'Is solar installation really cheaper than grid electricity in India? We compare average commercial tariffs, residential slabs, ROI, and cumulative 25-year solar cost offsets.',
    date: 'April 20, 2026',
    author: 'Solis Editorial',
    readTime: '7 Min Read',
    category: 'Financial Analysis',
    keywords: ['Solar Company Ahmedabad', 'Net Metering Gujarat'],
    image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=500&q=80'
  }
];

export default function Blog() {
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
              Solar Knowledge Hub
            </span>
            <h1 className="mt-4 font-heading font-extrabold text-4xl sm:text-5xl text-darker dark:text-white leading-tight">
              Solar Energy Guides & <span className="text-secondary dark:text-emerald-400">Insights</span>
            </h1>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Read up-to-date, GEDA-compliant articles explaining subsidies, net-metering technicalities, and savings calculators for the Indian market.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card overflow-hidden group flex flex-col justify-between"
            >
              <div>
                {/* Image Header */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-6">
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-gray-400 dark:text-gray-500 font-medium mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="h-3.5 w-3.5" />
                      {post.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-darker dark:text-white leading-snug group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="mt-3 text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Read More & Keywords */}
              <div className="px-6 pb-6 pt-4 border-t border-light-border dark:border-dark-border/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                {/* Keywords SEO */}
                <div className="flex flex-wrap gap-1.5">
                  {post.keywords.map((kw, kwIdx) => (
                    <span
                      key={kwIdx}
                      className="bg-light dark:bg-dark-light text-gray-500 dark:text-gray-400 text-[10px] font-bold px-2 py-0.5 rounded border border-light-border dark:border-dark-border/20"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
                
                <button
                  className="font-heading font-bold text-sm text-secondary dark:text-emerald-400 group-hover:text-primary transition-colors flex items-center gap-1 shrink-0"
                >
                  <span>Read Full Guide</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Newsletter signup */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-darker border border-dark-border/40 rounded-3xl p-8 sm:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 opacity-70"></div>
          <div className="relative z-10">
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl">Stay Updated on Solar Subsidies</h3>
            <p className="mt-2 text-sm text-gray-300 max-w-lg mx-auto">
              Subscribe to our monthly newsletter to receive changes to PM Surya Ghar Yojana policies, GEDA guidelines, and solar rates in Gujarat.
            </p>
            <form className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                placeholder="Enter Email Address"
                className="w-full px-5 py-3 rounded-full text-darker font-body text-sm border-none focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-darker"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary-hover text-white font-heading font-bold text-sm px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
