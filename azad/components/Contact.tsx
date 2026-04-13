"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Heart, ArrowUp } from "lucide-react";
import Link from "next/link";

export default function ContactFooter() {
  const currentYear = new Date().getFullYear();

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5 text-rose-500" />,
      label: "Email",
      value: "pratibha.azad18@gmail.com",
      href: "mailto:pratibha.azad18@gmail.com"
    },
    {
      icon: <Phone className="w-5 h-5 text-blue-500" />,
      label: "Phone",
      value: "+91 8750793779",
      href: "tel:+918750793779"
    },
    {
      icon: <MapPin className="w-5 h-5 text-slate-400" />,
      label: "Location",
      value: "Jaipur, India",
      href: null
    }
  ];

  const quickLinks = [
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative bg-white border-t border-slate-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-48 pb-24 sm:pt-64 sm:pb-32">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <h3 className="font-[family-name:var(--font-outfit)] text-3xl font-extrabold text-slate-900 mb-4">
              Pratibha <span className="italic font-medium">Azad</span>
            </h3>
            <p className="text-slate-500 text-lg leading-relaxed max-w-xs mx-auto md:mx-0 italic font-medium">
              Senior People Operations Strategist bridging human capital and digital marketing ROI.
            </p>
          </motion.div>

          {/* Quick Links Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center md:text-left"
          >
            <h4 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-slate-900 mb-6 uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-500 hover:text-slate-900 text-base font-medium transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <h4 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-slate-900 mb-6 text-center md:text-left uppercase tracking-widest">Connect</h4>
            <div className="flex flex-col gap-5">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-center md:justify-start gap-4 group ${item.href ? 'cursor-pointer' : ''}`}
                  onClick={() => item.href && window.open(item.href, '_blank')}
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-white group-hover:shadow-md transition-all">
                    {item.icon}
                  </div>
                  <span className="text-slate-600 font-medium group-hover:text-slate-900 transition-colors">{item.value}</span>
                </div>
              ))}
              <div 
                className="flex items-center justify-center md:justify-start gap-4 group cursor-pointer"
                onClick={() => window.open('https://www.linkedin.com/in/pratibha-azad-2024783bb/', '_blank')}
              >
                 <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-[#0077b5] group-hover:text-white transition-all">
                   <svg
                      className="w-5 h-5 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                 </div>
                 <span className="text-slate-600 font-medium group-hover:text-slate-900 transition-colors">LinkedIn Profile</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-12 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left"
        >
          <p className="text-slate-400 font-medium">
            © {currentYear} Pratibha Azad. All rights reserved.
          </p>
          
          <div className="flex items-center gap-2 text-slate-400 font-medium bg-slate-50 px-4 py-2 rounded-lg">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span>in Jaipur, India</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center hover:bg-rose-600 transition-all duration-300 hover:-translate-y-2 shadow-xl"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
}