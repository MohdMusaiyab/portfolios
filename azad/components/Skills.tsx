"use client";

import { motion } from "framer-motion";
import { Users, BarChart, Settings, Lightbulb, Sparkles } from "lucide-react";

const skillCategories = [
  {
    title: "HR & Talent Management",
    icon: <Users className="w-5 h-5 sm:w-6 sm:h-6" />,
    skills: [
      "End-to-End Recruitment",
      "Talent Acquisition",
      "Onboarding & Induction",
      "Manpower Planning",
      "Payroll & Attendance Management",
      "HR Policy & SOP Development",
      "Employee Records & Compliance",
    ],
  },
  {
    title: "Digital Marketing & Paid Media",
    icon: <BarChart className="w-5 h-5 sm:w-6 sm:h-6" />,
    skills: [
      "Google Ads",
      "Native Advertising",
      "Paid Search Campaigns",
      "Google Analytics",
      "Budget Optimization",
      "Lead Generation",
      "A/B Testing",
      "ROI & Performance Tracking",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: <Settings className="w-5 h-5 sm:w-6 sm:h-6" />,
    skills: [
      "Google Ads Manager",
      "Google Analytics",
      "MS Excel",
      "MS Office Suite",
    ],
  },
  {
    title: "Soft Skills & Leadership",
    icon: <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6" />,
    skills: [
      "Emotional Intelligence",
      "Conflict Resolution",
      "Active Listening",
      "Interpersonal Communication",
      "Cultural Awareness",
      "Strategic Planning",
      "Problem-Solving",
      "Analytical Thinking",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-50 border border-slate-200 shadow-sm mb-6">
            <Sparkles className="w-4 h-4 text-slate-600" />
            <span className="text-xs sm:text-sm font-semibold text-slate-600 tracking-wide uppercase">
              Core Competencies
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-outfit)] text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Expertise & Skills
          </h2>
          <div className="h-0.5 w-16 bg-slate-800 rounded-full mx-auto" />
          <p className="text-slate-500 mt-6 max-w-2xl mx-auto text-base sm:text-lg">
            A comprehensive blend of technical expertise and interpersonal
            skills driving organizational success
          </p>
        </motion.div>

        {/* Skills Grid - Clean, Classy, Cohesive */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-xl sm:rounded-2xl border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
            >
              {/* Subtle background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-50/0 via-slate-50/0 to-slate-100/0 group-hover:via-slate-50/30 group-hover:to-slate-100/40 rounded-xl sm:rounded-2xl transition-all duration-700 pointer-events-none" />

              <div className="relative p-6 sm:p-8">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-slate-800 text-white flex items-center justify-center shadow-md transition-all duration-300 group-hover:shadow-lg group-hover:scale-105">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-800">
                      {category.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-0.5">
                      {category.skills.length} competencies
                    </p>
                  </div>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.2,
                        delay: index * 0.1 + skillIndex * 0.01,
                      }}
                      className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium bg-slate-50 text-slate-700 border border-slate-200 transition-all duration-300 hover:bg-slate-100 hover:border-slate-300 hover:shadow-sm hover:-translate-y-0.5 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {/* Subtle decorative line at bottom on hover */}
                <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-slate-200 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
