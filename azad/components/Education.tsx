"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { GraduationCap, Award, MapPin, Calendar, Star, Heart, BookOpen, Users } from "lucide-react";
import { useRef } from "react";

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.4, 1, 1, 0.4]);

  const education = [
    {
      degree: "Master of Commerce (M.Com)",
      school: "University of Delhi",
      duration: "2020 – 2022",
      cgpa: "8.76",
      location: "Delhi, India",
      icon: <BookOpen className="w-4 h-4" />
    },
    {
      degree: "Bachelor of Commerce (B.Com)",
      school: "University of Delhi",
      duration: "2017 – 2020",
      cgpa: "7.47",
      location: "Delhi, India",
      icon: <GraduationCap className="w-4 h-4" />
    }
  ];

  const volunteering = [
    {
      role: "Volunteer",
      event: "National Skill Development & Startup Fair",
      location: "Greater Noida, India",
      date: "March 2026",
      description: "Organized and managed event operations, coordinated with participants, and supported session logistics."
    },
    {
      role: "Volunteer",
      event: "National Conference on Make in India",
      location: "Delhi, India",
      date: "January 2026",
      description: "Supported conference management and facilitated engagement between delegates, speakers, and industry professionals."
    },
    {
      role: "Volunteer",
      event: "International Symposium on Entrepreneurial Leadership & Its Impact on the Indian Market",
      location: "New Delhi, India",
      date: "January 2026",
      description: "Contributed to event coordination and worked alongside cross-functional teams while gaining exposure to global entrepreneurial perspectives."
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="education" 
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white"
    >
      {/* Subtle background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-40 right-20 w-64 h-64 bg-slate-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-slate-100 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 shadow-sm mb-6">
            <Star className="w-4 h-4 text-slate-600" />
            <span className="text-xs sm:text-sm font-semibold text-slate-600 tracking-wide uppercase">Academic & Community</span>
          </div>
          <h2 className="font-[family-name:var(--font-outfit)] text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Education & <span className="text-slate-600">Impact</span>
          </h2>
          <div className="h-0.5 w-16 bg-slate-800 rounded-full mx-auto" />
          <p className="text-slate-500 mt-6 max-w-2xl mx-auto text-base sm:text-lg">
            Academic excellence complemented by active community engagement and professional development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 bg-slate-800 text-white rounded-lg shadow-md">
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-800">Education</h3>
            </div>

            <div className="space-y-5">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative bg-white rounded-lg sm:rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-400 hover:-translate-y-1"
                >
                  {/* Subtle gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-50/0 via-slate-50/0 to-slate-100/0 group-hover:via-slate-50/30 rounded-lg sm:rounded-xl transition-all duration-500 pointer-events-none" />
                  
                  <div className="relative">
                    <div className="flex items-start justify-between gap-4 flex-wrap sm:flex-nowrap">
                      <div className="flex-1">
                        <h4 className="text-lg sm:text-xl font-bold text-slate-800 mb-1">{edu.degree}</h4>
                        <p className="text-slate-600 font-medium text-sm sm:text-base">{edu.school}</p>
                      </div>
                      <div className="px-3 py-1.5 bg-slate-100 rounded-lg">
                        <span className="text-sm font-bold text-slate-700">CGPA: {edu.cgpa}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 mt-4 text-xs sm:text-sm text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {edu.location}
                      </span>
                    </div>

                    {/* Decorative line */}
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-100 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-xl" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Volunteering Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 bg-slate-800 text-white rounded-lg shadow-md">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-800">Volunteering</h3>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-[11px] top-3 bottom-3 w-px bg-slate-200 hidden sm:block" />
              
              <div className="space-y-6">
                {volunteering.map((item, index) => (
                  <motion.div
                    key={item.event}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative flex gap-4"
                  >
                    {/* Timeline dot */}
                    <div className="hidden sm:flex flex-shrink-0 items-start pt-1">
                      <div className="relative">
                        <div className="w-6 h-6 rounded-full bg-white border-2 border-slate-300 group-hover:border-slate-600 transition-colors z-10 relative flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-slate-400 group-hover:bg-slate-700 transition-colors" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Mobile indicator */}
                    <div className="sm:hidden flex-shrink-0 pt-1">
                      <div className="w-2 h-2 rounded-full bg-slate-400 mt-2" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 bg-white rounded-lg sm:rounded-xl p-5 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-400 hover:-translate-y-1 group-hover:border-slate-300">
                      <div className="flex items-start justify-between gap-3 flex-wrap sm:flex-nowrap mb-2">
                        <h4 className="text-base sm:text-lg font-bold text-slate-800">{item.event}</h4>
                        <span className="text-xs font-medium px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg whitespace-nowrap">
                          {item.date}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 font-medium mb-2">{item.role}</p>
                      <p className="text-sm text-slate-500 leading-relaxed mb-3">{item.description}</p>
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom decorative element */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center mt-12 sm:mt-16"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-slate-200 shadow-sm">
            <Users className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-xs text-slate-500">Actively engaged in community development initiatives</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}