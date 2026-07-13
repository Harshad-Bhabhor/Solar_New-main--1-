import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, Building2, Factory, Droplets, BatteryCharging, ShieldCheck, ChevronRight, Check } from 'lucide-react';

const services = [
  {
    id: 'residential',
    icon: Home,
    title: 'Residential Solar Installation',
    subtitle: 'Achieve 100% Green Power & Zero Bills',
    description: 'Transform your home roof into a mini power plant. Custom rooftop solar designs optimized for Gujarat house layouts, utilizing GEDA-approved high-efficiency panels to wipe out your monthly energy bills.',
    benefits: [
      'Up to 90% reduction in monthly electricity bills',
      'Eligible for PM Surya Ghar Yojana subsidy up to ₹78,000',
      'Net Metering setup with local DISCOMs for grid-export income',
      'Sleek aesthetics matching residential architecture'
    ],
    features: [
      'Mono PERC Half-Cut high-output panels',
      'GEDA-approved grid-tie smart inverters',
      'Structure custom-fabricated for high wind tolerance',
      '25-year panel performance warranty'
    ],
    color: 'bg-amber-500/10 text-amber-500 border-amber-500/20'
  },
  {
    id: 'commercial',
    icon: Building2,
    title: 'Commercial Solar Arrays',
    subtitle: 'Empower Your Business, Cut Operational Costs',
    description: 'Provide your offices, schools, colleges, and hospitals in Gujarat with state-of-the-art grid-interactive solar. Lower your corporate carbon footprint while achieving massive operational tax savings.',
    benefits: [
      'Significant reduction in peak daytime demand charges',
      '40% accelerated depreciation tax benefit in Year 1',
      'Predictable overheads with locked-in solar tariff for 25 years',
      'Enhance your corporate ESG credentials'
    ],
    features: [
      'Tier 1 Bloomberg listed modules',
      'Three-phase grid-tied inverter systems with remote monitoring',
      'Net metering approvals with Torrent Power/PGVCL/etc.',
      'Comprehensive grid compliance engineering'
    ],
    color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
  },
  {
    id: 'industrial',
    icon: Factory,
    title: 'Industrial Solar Projects',
    subtitle: 'MW-Scale Solutions for High-Demand Plants',
    description: 'Factories, textile mills, cold storages, and warehouses across Gujarat have heavy power requirements. Our industrial MW-scale rooftop and ground-mount engineering guarantees immediate ROI.',
    benefits: [
      'Protection against rising industrial DISCOM tariffs',
      'Sovereign green energy source ensuring production stability',
      'Optimized space usage for large manufacturing rooftops',
      'Faster payback period (typically 3-4 years)'
    ],
    features: [
      'Zero-leak mounting systems on metal roofs',
      'SCADA and IoT remote monitoring integration',
      'Grid feasibility, drawing approvals, and CEIG approvals',
      'Power Purchase Agreement (PPA) consulting'
    ],
    color: 'bg-blue-500/10 text-blue-500 border-blue-500/20'
  },
  {
    id: 'agricultural',
    icon: Droplets,
    title: 'Solar Water Pumps',
    subtitle: 'Empowering Gujarat Farmers with Daytime Irrigation',
    description: 'Ensure stable irrigation without relying on irregular rural electricity grids. High-efficiency solar water pumps (submersible and surface) engineered for agricultural fields.',
    benefits: [
      'Reliable daytime watering for crops, eliminating night work',
      'Zero fuel/diesel costs for pump operations',
      'Low maintenance and highly resilient in dusty conditions',
      'Supported by state subsidies and agricultural benefits'
    ],
    features: [
      'GEDA-approved DC solar pump controllers',
      'Variable Frequency Drive (VFD) technology for weak-sun output',
      'Corrosion-resistant structural mounts',
      'Dual-mode operation (Solar and Grid input support)'
    ],
    color: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20'
  },
  {
    id: 'battery-storage',
    icon: BatteryCharging,
    title: 'Hybrid & Battery Storage Solutions',
    subtitle: 'True Off-Grid Energy Independence',
    description: 'Integrate advanced lithium-ion battery backups to store excess solar electricity. Ideal for homes and businesses that require uninterrupted energy during power outages or grid failures.',
    benefits: [
      'Continuous power supply during grid failure',
      'Peak-shaving features to avoid peak grid rates',
      'Complete control over your electricity distribution',
      'Environmentally friendly backup option vs diesel generators'
    ],
    features: [
      'Lithium Iron Phosphate (LFP) high-lifecycle battery packs',
      'Hybrid smart inverters (Off-Grid + On-Grid combined)',
      'Automatic transfer switch (ATS) for seamless backup shift',
      'Smart app-controlled charging/discharging cycles'
    ],
    color: 'bg-purple-500/10 text-purple-500 border-purple-500/20'
  },
  {
    id: 'maintenance',
    icon: ShieldCheck,
    title: 'Annual Maintenance Contracts (AMC)',
    subtitle: 'Keep Your Panels Performing at Peak Efficiency',
    description: 'Solar panels require regular checkups and cleaning (especially during dusty dry seasons or post-monsoon in Gujarat) to maintain peak output. Trust our AMC packages to protect your solar investment.',
    benefits: [
      'Ensure 100% generation efficiency year-round',
      'Early detection of hot-spots, micro-cracks, and cable damage',
      'Prolong the operational lifecycle of inverters and modules',
      'Detailed monthly generation audits and health reports'
    ],
    features: [
      'Scheduled bi-monthly panel cleaning and physical check',
      'Thermal imaging scans to check for module hot-spots',
      'Inverter status check, cable testing, and earthing audits',
      'Priority emergency callouts within 24 hours'
    ],
    color: 'bg-rose-500/10 text-rose-500 border-rose-500/20'
  }
];

export default function Services() {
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
              Our Expertise
            </span>
            <h1 className="mt-4 font-heading font-extrabold text-4xl sm:text-5xl text-darker dark:text-white leading-tight">
              Premium Solar Solutions for <span className="text-secondary dark:text-emerald-400">Gujarat</span>
            </h1>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              We design, engineer, commission, and maintain state-of-the-art solar setups tailored to residential, industrial, and farming environments.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Services Grid Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-8 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-4 rounded-2xl border ${service.color}`}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <h2 className="font-heading font-bold text-xl sm:text-2xl text-darker dark:text-white">
                        {service.title}
                      </h2>
                      <p className="text-sm font-semibold text-secondary dark:text-emerald-400 mt-0.5">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm mb-6">
                    {service.description}
                  </p>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    {/* Benefits */}
                    <div>
                      <h4 className="font-heading font-bold text-darker dark:text-white text-sm uppercase tracking-wider mb-3 border-b border-light-border dark:border-dark-border/40 pb-1.5">
                        Key Benefits
                      </h4>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400">
                            <Check className="h-3.5 w-3.5 text-secondary shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="font-heading font-bold text-darker dark:text-white text-sm uppercase tracking-wider mb-3 border-b border-light-border dark:border-dark-border/40 pb-1.5">
                        Technical Specs
                      </h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400">
                            <Check className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-6 border-t border-light-border dark:border-dark-border/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                    *GEDA & MNRE approved subsidy applies
                  </span>
                  <Link
                    to="/contact"
                    state={{ selectedService: service.id }}
                    className="w-full sm:w-auto bg-dark hover:bg-dark/90 dark:bg-white dark:hover:bg-white/90 dark:text-darker text-white font-heading font-bold text-sm px-6 py-2.5 rounded-full flex items-center justify-center gap-1 shadow-sm hover:shadow transition-all duration-200"
                  >
                    <span>Inquire Now</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Trust Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-secondary/10 dark:bg-emerald-950/20 border border-secondary/20 rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-darker dark:text-white">
              Need a Custom Engineered Solar Solution?
            </h3>
            <p className="mt-3 text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
              Our project engineering team is ready to design a custom solution for your facility. We offer free feasibility surveys across Ahmedabad, Vadodara, Surat, Rajkot, and Gandhinagar.
            </p>
          </div>
          <Link
            to="/contact"
            className="bg-secondary hover:bg-secondary-hover text-white font-heading font-bold px-8 py-4 rounded-full text-base shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
          >
            Schedule Free Site Survey
          </Link>
        </div>
      </div>
    </div>
  );
}
