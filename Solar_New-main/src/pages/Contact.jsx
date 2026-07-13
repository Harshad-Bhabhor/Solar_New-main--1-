import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MessageSquare, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    city: '',
    propertyType: '',
    monthlyBill: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Pre-fill fields if routed from inquiry button
  useEffect(() => {
    if (location.state && location.state.selectedService) {
      setFormData(prev => ({
        ...prev,
        propertyType: location.state.selectedService,
        message: `I would like to request a site survey and quote for ${location.state.selectedService.replace('-', ' ')} solar solutions.`
      }));
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    if (!formData.mobile.trim()) {
      tempErrors.mobile = 'Mobile number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile.trim())) {
      tempErrors.mobile = 'Enter a valid 10-digit Indian mobile number';
    }
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      tempErrors.email = 'Enter a valid email address';
    }
    if (!formData.city) tempErrors.city = 'Please select your city';
    if (!formData.propertyType) tempErrors.propertyType = 'Select your property type';
    if (!formData.monthlyBill.trim()) tempErrors.monthlyBill = 'Monthly electricity bill estimate is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Mock API call to save lead
    setTimeout(() => {
      // Save to localStorage
      const existingLeads = JSON.parse(localStorage.getItem('solar_leads') || '[]');
      existingLeads.push({
        ...formData,
        id: Date.now(),
        date: new Date().toLocaleString()
      });
      localStorage.setItem('solar_leads', JSON.stringify(existingLeads));

      // Trigger celebration / Success screen
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        mobile: '',
        email: '',
        city: '',
        propertyType: '',
        monthlyBill: '',
        message: ''
      });
    }, 1500);
  };

  const whatsappUrl = `https://wa.me/919876543210?text=Hi!%20I'm%20interested%20in%20a%20solar%2520rooftop%20system%20for%20my%20property%20in%20Gujarat.%20Please%20guide%20me.`;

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
              Get In Touch
            </span>
            <h1 className="mt-4 font-heading font-extrabold text-4xl sm:text-5xl text-darker dark:text-white leading-tight">
              Start Your Solar Journey <span className="text-secondary dark:text-emerald-400">Today</span>
            </h1>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Request a free site assessment survey. Fill out the form below, and our energy consultants will get in touch within 24 hours.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Info Left */}
        <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
          <div className="space-y-6">
            <h2 className="font-heading font-extrabold text-2xl text-darker dark:text-white">
              Connect with Our Experts
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
              Have questions about solar panel costs, government installation guidelines, GEDA approvals, or billing calculations in Gujarat? Contact us through any of our channels:
            </p>

            <div className="space-y-4">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-4 bg-white dark:bg-dark-light p-4 rounded-xl border border-light-border dark:border-dark-border/20 shadow-sm hover:-translate-y-0.5 transform transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 font-bold">CALL NOW</p>
                  <p className="font-heading font-bold text-sm text-darker dark:text-white">+91 98765 43210</p>
                </div>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white dark:bg-dark-light p-4 rounded-xl border border-light-border dark:border-dark-border/20 shadow-sm hover:-translate-y-0.5 transform transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 font-bold">WHATSAPP CHAT</p>
                  <p className="font-heading font-bold text-sm text-darker dark:text-white">Chat with Solar Expert</p>
                </div>
              </a>

              <a
                href="mailto:consult@solisenergygujarat.com"
                className="flex items-center gap-4 bg-white dark:bg-dark-light p-4 rounded-xl border border-light-border dark:border-dark-border/20 shadow-sm hover:-translate-y-0.5 transform transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 font-bold">EMAIL SUPPORT</p>
                  <p className="font-heading font-bold text-sm text-darker dark:text-white">consult@solisenergygujarat.com</p>
                </div>
              </a>
            </div>
          </div>

          {/* Offices List */}
          <div className="bg-secondary/5 border border-secondary/10 rounded-2xl p-6 space-y-4">
            <h3 className="font-heading font-bold text-base text-darker dark:text-white flex items-center gap-2">
              <MapPin className="h-4 w-4 text-secondary" />
              Gujarat Offices & Branches
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <strong className="text-darker dark:text-white">Ahmedabad HQ</strong>
                <p className="text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                  401, Solar House, S.G. Highway, Ahmedabad - 380054
                </p>
              </div>
              <div>
                <strong className="text-darker dark:text-white">Vadodara Branch</strong>
                <p className="text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                  202, Green Earth Complex, Alkapuri, Vadodara - 390007
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Container Right */}
        <div className="lg:col-span-7">
          <div className="glass-card p-8 relative">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-6"
              >
                <div className="mx-auto w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="font-heading font-extrabold text-2xl text-darker dark:text-white">
                  Site Survey Requested!
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm max-w-md mx-auto">
                  Thank you. Your request has been registered in our system. A Solis solar engineer will contact you on your mobile number to confirm the site location and scheduled survey slot.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="bg-secondary hover:bg-secondary-hover text-white font-heading font-bold text-sm px-6 py-2.5 rounded-full shadow transition-colors"
                >
                  Submit Another Request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-heading font-extrabold text-2xl text-darker dark:text-white">
                    Request a Quote & Site Survey
                  </h3>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                    All survey reports are free, no-obligation audits.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rajesh Patel"
                      className={`w-full p-3 bg-light dark:bg-dark-light/50 border rounded-xl text-sm transition-all focus:outline-none focus:border-primary ${
                        errors.name ? 'border-red-500' : 'border-light-border dark:border-dark-border/40'
                      }`}
                    />
                    {errors.name && <p className="text-red-500 text-2xs font-semibold">{errors.name}</p>}
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase">Mobile Number</label>
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="e.g. 9876543210"
                      className={`w-full p-3 bg-light dark:bg-dark-light/50 border rounded-xl text-sm transition-all focus:outline-none focus:border-primary ${
                        errors.mobile ? 'border-red-500' : 'border-light-border dark:border-dark-border/40'
                      }`}
                    />
                    {errors.mobile && <p className="text-red-500 text-2xs font-semibold">{errors.mobile}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. rajesh@gmail.com"
                      className={`w-full p-3 bg-light dark:bg-dark-light/50 border rounded-xl text-sm transition-all focus:outline-none focus:border-primary ${
                        errors.email ? 'border-red-500' : 'border-light-border dark:border-dark-border/40'
                      }`}
                    />
                    {errors.email && <p className="text-red-500 text-2xs font-semibold">{errors.email}</p>}
                  </div>

                  {/* City */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase">Your City</label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className={`w-full p-3 bg-light dark:bg-dark-light/50 border rounded-xl text-sm transition-all focus:outline-none focus:border-primary ${
                        errors.city ? 'border-red-500' : 'border-light-border dark:border-dark-border/40'
                      }`}
                    >
                      <option value="">Select City</option>
                      <option value="Ahmedabad">Ahmedabad</option>
                      <option value="Vadodara">Vadodara</option>
                      <option value="Surat">Surat</option>
                      <option value="Rajkot">Rajkot</option>
                      <option value="Anand">Anand</option>
                      <option value="Nadiad">Nadiad</option>
                      <option value="Gandhinagar">Gandhinagar</option>
                      <option value="Other Gujarat">Other Cities in Gujarat</option>
                    </select>
                    {errors.city && <p className="text-red-500 text-2xs font-semibold">{errors.city}</p>}
                  </div>

                  {/* Property Type */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase">Property Type</label>
                    <select
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleChange}
                      className={`w-full p-3 bg-light dark:bg-dark-light/50 border rounded-xl text-sm transition-all focus:outline-none focus:border-primary ${
                        errors.propertyType ? 'border-red-500' : 'border-light-border dark:border-dark-border/40'
                      }`}
                    >
                      <option value="">Select Sector</option>
                      <option value="residential">Residential Bungalow / Duplex</option>
                      <option value="commercial">Commercial Building / School / Hospital</option>
                      <option value="industrial">Industrial Mill / Factory / Cold Storage</option>
                      <option value="agricultural">Agricultural Farm / Irrigation Pump</option>
                    </select>
                    {errors.propertyType && <p className="text-red-500 text-2xs font-semibold">{errors.propertyType}</p>}
                  </div>

                  {/* Monthly Bill */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase">Monthly Electricity Bill</label>
                    <input
                      type="text"
                      name="monthlyBill"
                      value={formData.monthlyBill}
                      onChange={handleChange}
                      placeholder="e.g. ₹2,500 or ₹1,50,000"
                      className={`w-full p-3 bg-light dark:bg-dark-light/50 border rounded-xl text-sm transition-all focus:outline-none focus:border-primary ${
                        errors.monthlyBill ? 'border-red-500' : 'border-light-border dark:border-dark-border/40'
                      }`}
                    />
                    {errors.monthlyBill && <p className="text-red-500 text-2xs font-semibold">{errors.monthlyBill}</p>}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase">Additional Notes / Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Enter roof space area, phase type, or preferred installation slot details..."
                    className="w-full p-3 bg-light dark:bg-dark-light/50 border border-light-border dark:border-dark-border/40 rounded-xl text-sm transition-all focus:outline-none focus:border-primary"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary-hover disabled:bg-primary/55 text-white font-heading font-extrabold text-sm py-4 rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                >
                  {isSubmitting ? (
                    <span>Scheduling Survey...</span>
                  ) : (
                    <>
                      <span>Submit Free Site Survey Request</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Google Map Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <h2 className="font-heading font-extrabold text-2xl text-darker dark:text-white mb-6 text-center">
          Find Us in Gujarat
        </h2>
        <div className="w-full h-96 rounded-3xl overflow-hidden shadow-md border border-light-border dark:border-dark-border/30 relative">
          <iframe
            title="Solis Energy Ahmedabad Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117511.9664539126!2d72.43940177727197!3d23.01461971485601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f50d0322d7%3A0xc3316f7fa5ef04d2!2sS%20G%20Highway%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1718119646255"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
