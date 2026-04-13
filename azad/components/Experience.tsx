"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Calendar,
  CheckCircle2,
  TrendingUp,
  Users,
  Target,
  Award,
  ArrowUpRight,
} from "lucide-react";
import { useRef } from "react";

const experiences = [
  {
    company: "U4VISION",
    role: "HR Executive",
    location: "Jaipur, India",
    duration: "April 2025 – Feb 2026",
    description:
      "Led end-to-end recruitment for operations, significantly reducing hiring time through structured pipelines and maintaining 100% audit readiness for 150+ employee records.",
    achievements: [
      "Led end-to-end recruitment: Sourcing, Screening, Onboarding",
      "Reduced average hiring time through structured pipelines",
      "Managed records for 150+ employees with zero errors",
      "Defined Role requirements and Job Descriptions (JDs)",
      "Drafted and implemented HR policies and SOPs",
    ],
    icon: Users,
    color: "rose",
    metric: "100% Audit Readiness",
    metricValue: "150+ Employees",
  },
  {
    company: "KADE VENTURES (Former – Zapminati)",
    role: "SEM Executive",
    location: "Delhi, India",
    duration: "2022 – 2023",
    description:
      "Optimized paid search campaigns across Google and Native Ads, achieving a 35% increase in qualified traffic and 28% ROI improvement within 6 months.",
    achievements: [
      "Achieved 35% increase in qualified traffic",
      "28% improvement in ROI within 6 months",
      "Improved CTR by 22% and reduced CPC by 18%",
      "Managed monthly ad budget of ₹4–5 lakhs",
      "Optimized bids to reduce cost-per-lead from 850 to 560",
      "40% improvement in landing page conversion via A/B testing",
    ],
    icon: TrendingUp,
    color: "blue",
    metric: "35% Traffic Increase",
    metricValue: "28% ROI Growth",
  },
];

const colorSchemes = {
  rose: {
    bg: "from-rose-50/50 to-transparent",
    border: "group-hover:border-rose-200",
    iconBg: "bg-rose-100 group-hover:bg-rose-500",
    iconColor: "text-rose-600 group-hover:text-white",
    metricBg: "bg-rose-50",
    metricText: "text-rose-700",
    accent: "rose",
  },
  blue: {
    bg: "from-blue-50/50 to-transparent",
    border: "group-hover:border-blue-200",
    iconBg: "bg-blue-100 group-hover:bg-blue-500",
    iconColor: "text-blue-600 group-hover:text-white",
    metricBg: "bg-blue-50",
    metricText: "text-blue-700",
    accent: "blue",
  },
};

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-rose-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header - Redesigned */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/80 backdrop-blur-sm border border-slate-200 shadow-sm mb-6">
            <Briefcase className="w-4 h-4 text-rose-500" />
            <span className="text-xs sm:text-sm font-semibold text-slate-700 tracking-wide uppercase">
              Career Journey
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-outfit)] text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Professional Experience
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-rose-500 to-blue-500 rounded-full mx-auto" />
          <p className="text-slate-600 mt-6 max-w-2xl mx-auto text-base sm:text-lg">
            Blending people strategy with data-driven marketing to drive
            organizational excellence
          </p>
        </motion.div>

        {/* Timeline style experience cards */}
        <div className="relative">
          {/* Vertical timeline line - hidden on mobile, visible on desktop */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-px top-8 bottom-8 w-px bg-gradient-to-b from-rose-200 via-blue-200 to-transparent" />

          <div className="space-y-12 sm:space-y-16 lg:space-y-24">
            {experiences.map((exp, index) => {
              const colors =
                colorSchemes[exp.color as keyof typeof colorSchemes];
              const Icon = exp.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: index * 0.15 }}
                  className="relative"
                >
                  <div
                    className={`lg:grid lg:grid-cols-2 lg:gap-12 items-center ${isEven ? "" : "lg:direction-rtl"}`}
                  >
                    {/* Content Card */}
                    <div className={`${!isEven ? "lg:col-start-2" : ""}`}>
                      <div
                        className={`
                        group relative bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10
                        border border-slate-100 shadow-lg hover:shadow-2xl 
                        transition-all duration-500 hover:scale-[1.02] 
                        ${colors.border}
                        bg-gradient-to-br ${colors.bg}
                      `}
                      >
                        {/* Decorative corner accent */}
                        <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-xl sm:rounded-tr-2xl">
                          <div
                            className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl ${colors.bg.replace("to-transparent", "")} opacity-50`}
                          />
                        </div>

                        {/* Header with Icon and Company */}
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex items-center gap-4">
                            <div
                              className={`
                              w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl 
                              flex items-center justify-center transition-all duration-300
                              ${colors.iconBg} ${colors.iconColor}
                              shadow-md group-hover:shadow-lg group-hover:scale-110
                            `}
                            >
                              <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                            </div>
                            <div>
                              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                                {exp.role}
                              </h3>
                              <div className="flex items-center gap-2 mt-1">
                                <span
                                  className={`text-sm sm:text-base font-semibold text-${colors.accent}-600`}
                                >
                                  {exp.company}
                                </span>
                              </div>
                            </div>
                          </div>
                          <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 transition-colors" />
                        </div>

                        {/* Meta Info */}
                        <div className="flex flex-wrap gap-3 mb-6">
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs sm:text-sm">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{exp.duration}</span>
                          </div>
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs sm:text-sm">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{exp.location}</span>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-slate-600 leading-relaxed mb-6 text-sm sm:text-base">
                          {exp.description}
                        </p>

                        {/* Metrics Highlight */}
                        <div
                          className={`grid grid-cols-2 gap-3 mb-6 p-4 rounded-xl ${colors.metricBg}`}
                        >
                          <div className="text-center">
                            <p
                              className={`text-lg sm:text-xl font-bold ${colors.metricText}`}
                            >
                              {exp.metric}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                              Key Achievement
                            </p>
                          </div>
                          <div className="text-center border-l border-slate-200">
                            <p
                              className={`text-lg sm:text-xl font-bold ${colors.metricText}`}
                            >
                              {exp.metricValue}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                              Impact
                            </p>
                          </div>
                        </div>

                        {/* Achievements List */}
                        <div className="space-y-3">
                          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            Key Achievements
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {exp.achievements.map((achievement, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="flex items-start gap-2 group/achievement"
                              >
                                <CheckCircle2
                                  className={`w-4 h-4 text-${colors.accent}-500 mt-0.5 shrink-0 transition-transform group-hover/achievement:scale-110`}
                                />
                                <span className="text-slate-700 text-sm leading-relaxed">
                                  {achievement}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* Hover gradient border effect */}
                        <div
                          className={`absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-r from-${colors.accent}-500/10 to-transparent`}
                        />
                      </div>
                    </div>

                    {/* Timeline dot - visible on desktop */}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 sm:mt-16 lg:mt-20"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
            <Award className="w-4 h-4 text-rose-500" />
            <span className="text-sm text-slate-600">
              Open to new opportunities in People Operations & Marketing
              Strategy
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
