import React from 'react';
import { motion } from 'framer-motion';
import { Award, Eye, Rocket, CheckCircle, ShieldCheck } from 'lucide-react';

const certifications = [
  { title: 'GEDA Empanelled', desc: 'Gujarat Energy Development Agency certified rooftop solar installer.' },
  { title: 'MNRE Registered', desc: 'Ministry of New & Renewable Energy channel partner for government subsidy processing.' },
  { title: 'ISO 9001:2015', desc: 'Certified for premium quality engineering and solar structural fabrication standards.' },
  { title: 'A++ rated panels', desc: 'Empanelled for sourcing only ALMM (Approved List of Models & Manufacturers) solar panels.' }
];

const timelineEvents = [
  { year: '2019', title: 'Solis Energy Founded', desc: 'Started operations in Ahmedabad with a core team of 3 engineers, installing residential rooftop solar systems.' },
  { year: '2021', title: 'GEDA Empanelment', desc: 'Achieved formal GEDA empanelment status, allowing us to roll out commercial solar installations and subsidies across Vadodara and Surat.' },
  { year: '2023', title: 'PM Surya Ghar Launch Integration', desc: 'Integrated with the National Portal for Rooftop Solar, scaling operations to serve schools, agricultural water pump installations, and factories.' },
  { year: '2026', title: 'Powering Entire Gujarat', desc: 'Now a leading solar brand with 500+ successful projects, extending premium services to Rajkot, Anand, Nadiad, and rural districts.' }
];

const team = [
  { name: 'Dr. Ramesh Patel', role: 'Founder & Technical Director', desc: 'IIT Alumnus with 15+ years in renewable energy systems research and grid-tie development.', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80' },
  { name: 'Meera Shah', role: 'Head of Project Execution', desc: 'Expert in GEDA registrations, bi-directional net metering compliance, and site inspection auditing.', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80' },
  { name: 'Aniket Mehta', role: 'Chief Solar Structure Engineer', desc: 'Handles high wind-load structure design, ensuring structural stability of rooftops during heavy monsoon seasons.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80' }
];

export default function About() {
  return (
    <div className="pt-24 pb-16 bg-light dark:bg-darker min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-primary/10 via-transparent to-transparent py-16 dark:from-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="bg-primary/10 dark:bg-primary/20 text-primary font-heading font-extrabold text-sm px-4 py-1.5 rounded-full uppercase tracking-wider">
              Who We Are
            </span>
            <h1 className="mt-4 font-heading font-extrabold text-4xl sm:text-5xl text-darker dark:text-white leading-tight">
              Driving the Solar Revolution in <span className="text-secondary dark:text-emerald-400">Gujarat</span>
            </h1>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Empowering residential homeowners, business houses, and farming fields with state-of-the-art grid-interactive clean solar setups.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Story, Mission, Vision */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 lg:col-span-3 flex flex-col lg:flex-row items-center gap-12"
        >
          <div className="flex-1">
            <span className="text-xs font-bold text-secondary dark:text-emerald-400 uppercase tracking-widest">Our Background</span>
            <h2 className="mt-2 font-heading font-extrabold text-3xl text-darker dark:text-white">
              Solis Energy Solutions Gujarat
            </h2>
            <p className="mt-4 text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
              We started with a simple belief: clean solar energy shouldn't be a luxury. Operating in the sunny climate of Gujarat, we recognized the massive potential of rooftop structures to offset rising electricity tariffs. 
            </p>
            <p className="mt-3 text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
              As a certified GEDA-empanelled installer, we take pride in managing everything: site feasibility assessment, shadow analysis, high wind-load structural engineering, solar module installations, and the complex bi-directional net-meter integration process with DISCOMs.
            </p>
          </div>
          <div className="flex-1 w-full h-64 lg:h-80 rounded-2xl overflow-hidden relative border border-light-border dark:border-dark-border/20 shadow-inner">
            <img
              src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80"
              alt="Solar panels grid"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-darker/65 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <span className="text-xs uppercase font-bold tracking-widest text-primary">Certified Quality</span>
              <p className="font-heading font-bold text-lg">MNRE & GEDA Approved Installation Team</p>
            </div>
          </div>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass-card p-8 text-center"
        >
          <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
            <Rocket className="h-6 w-6" />
          </div>
          <h3 className="font-heading font-bold text-xl text-darker dark:text-white mb-3">Our Mission</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            To make clean rooftop solar accessible, affordable, and stress-free for 10,000+ households and commercial structures across Gujarat by 2030, reducing dependency on fossil-fuel grids.
          </p>
        </motion.div>

        {/* Vision */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 text-center"
        >
          <div className="mx-auto w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary mb-6">
            <Eye className="h-6 w-6" />
          </div>
          <h3 className="font-heading font-bold text-xl text-darker dark:text-white mb-3">Our Vision</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            To lead Gujarat's renewable transition by engineering robust, high-yielding, and resilient solar solutions, fostering complete energy independence and economic value for our clients.
          </p>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="glass-card p-8 text-center"
        >
          <div className="mx-auto w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-500 mb-6">
            <Award className="h-6 w-6" />
          </div>
          <h3 className="font-heading font-bold text-xl text-darker dark:text-white mb-3">Core Values</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            Uncompromising safety standards, engineering excellence, full transparent subsidy integration, and 25-year long customer relationship focus.
          </p>
        </motion.div>
      </div>

      {/* Certifications Badge section */}
      <div className="bg-light-dark dark:bg-dark-light/10 py-16 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-extrabold text-3xl text-darker dark:text-white">
              Approved Government Approvals & Badges
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
              We comply with national and state grid integration regulations.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, idx) => (
              <div key={idx} className="bg-white dark:bg-dark-light p-6 rounded-2xl border border-light-border dark:border-dark-border/20 shadow-sm flex items-start gap-4">
                <ShieldCheck className="h-8 w-8 text-secondary shrink-0" />
                <div>
                  <h4 className="font-heading font-bold text-darker dark:text-white text-base">{cert.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{cert.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gujarat Solar Growth Timeline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-16">
          <h2 className="font-heading font-extrabold text-3xl text-darker dark:text-white">
            Our Development & Milestones
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
            Mapping our journey alongside Gujarat's rise as India's rooftop solar hub.
          </p>
        </div>
        
        <div className="relative border-l-2 border-primary/30 dark:border-primary/20 max-w-3xl mx-auto pl-8 space-y-12">
          {timelineEvents.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Dot */}
              <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-white dark:bg-darker border-4 border-primary flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
              </div>
              <span className="text-primary font-heading font-black text-xl">{event.year}</span>
              <h3 className="font-heading font-extrabold text-lg text-darker dark:text-white mt-1">{event.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 leading-relaxed">{event.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-16">
          <h2 className="font-heading font-extrabold text-3xl text-darker dark:text-white">
            Behind the Solar Power
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
            Meet our certified team of energy consultants and electrical engineers.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((person, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 text-center"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto border-2 border-primary mb-4 shadow-sm">
                <img
                  src={person.img}
                  alt={person.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-heading font-bold text-lg text-darker dark:text-white">{person.name}</h3>
              <p className="text-xs font-semibold text-secondary dark:text-emerald-400 mt-0.5">{person.role}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 leading-relaxed">{person.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
