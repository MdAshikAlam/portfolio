"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Calendar, MapPin, ArrowRight } from "lucide-react";
import SectionHeader from "./SectionHeader";

const experiences = [
  {
    title: "Full Stack Developer",
    company: "RIGR",
    location: "Gurugram, India",
    period: "Nov 2026 – Present",
    badge: "Current",
    summary:
      "Building end-to-end full-stack web applications and product features as part of the engineering team at RIGR.",
    contributions: [
      "Developing responsive user interfaces with Next.js, React.js, and Tailwind CSS",
      "Building scalable backend services and RESTful APIs with Node.js and Express.js",
      "Designing database schemas and managing application workflows with MongoDB",
      "Collaborating across product and engineering to ship production features",
    ],
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
  },
  {
    title: "Full-Stack Software Engineer (Trainee)",
    company: "Mobiloitte Technologies",
    location: "Delhi, India",
    period: "Jul 2025 – Oct 2026",
    badge: "Promoted ↑",
    summary:
      "Worked on production-grade full-stack applications using Next.js, React.js, Node.js, Express.js, and MongoDB.",
    contributions: [
      "Built scalable REST APIs and backend services",
      "Developed SEO-optimized Next.js interfaces",
      "Implemented authentication and admin dashboards",
      "Integrated third-party services like Twilio APIs",
      "Contributed to production deployment and debugging",
      "Improved UI responsiveness and performance optimization",
    ],
    tech: [
      "Next.js",
      "React.js",
      "Node.js",
      "MongoDB",
      "Express.js",
      "Tailwind CSS",
      "JWT",
      "Twilio",
    ],
  },
  {
    title: "Frontend Web Development Intern",
    company: "IBM SkillsBuild (CSRBOX)",
    location: "Remote",
    period: "Jun 2024 – Aug 2024",
    badge: "",
    summary:
      "Completed a frontend web development internship focused on modern UI development and responsive design practices.",
    contributions: [
      "Built interactive and responsive web pages using HTML, CSS, and JavaScript",
      "Applied frontend development principles in practical projects",
      "Improved understanding of responsive layouts and UI structuring",
      "Gained hands-on exposure to real-world frontend workflows",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
];

export default function Experience() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="relative pt-8 sm:pt-10 pb-14 sm:pb-16 px-5 sm:px-8 lg:px-12 bg-[#fcfaf5] dark:bg-[#060e1e] overflow-hidden"
    >
      {/* Hero-matching decorative dots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="hidden sm:grid absolute top-8 left-8 grid-cols-6 gap-2.5 opacity-30 dark:opacity-20">
          {Array.from({ length: 24 }).map((_, idx) => (
            <span key={idx} className="w-1 h-1 rounded-full bg-[#c9a24d]" />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-8 sm:mb-10"
        >
          <SectionHeader
            title="Professional"
            highlight="Experience"
            subtitle="A timeline of my professional roles, key accomplishments, and production engineering impact."
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {experiences.map((exp, i) => (
            <motion.article
              key={`${exp.company}-${exp.title}`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="relative rounded-3xl bg-white/95 dark:bg-[#0d1d38]/95
                border border-[#ece5d8] dark:border-white/10 border-l-[4px] border-l-[#c9a24d]
                shadow-[0_14px_38px_rgba(10,35,70,0.06)] hover:shadow-[0_20px_46px_rgba(10,35,70,0.11)]
                p-6 sm:p-7 flex flex-col justify-between transition-all hover:-translate-y-1"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="w-12 h-12 rounded-full bg-[#0a2346] dark:bg-[#133566] flex items-center justify-center text-[#d6b85a] shadow-sm">
                    <Briefcase className="w-5 h-5" />
                  </div>

                  {exp.badge && (
                    <span className="px-3.5 py-1 text-xs rounded-full bg-[#faf4e6] dark:bg-[#0a2346] border border-[#e3d2ab] dark:border-[#c9a24d]/40 text-[#0a2346] dark:text-[#d6b85a] font-bold">
                      {exp.badge}
                    </span>
                  )}
                </div>

                <h3 className="section-subheading text-xl sm:text-2xl">
                  {exp.title}
                </h3>
                <p className="text-sm font-semibold text-[#c59b45] dark:text-[#d6b85a] mt-1">
                  {exp.company}
                </p>

                <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#4b5e77] dark:text-gray-400 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0a2346] dark:text-[#d6b85a]" />
                    {exp.period}
                  </span>
                  <span className="hidden sm:inline-block w-px h-3.5 bg-gray-300 dark:bg-gray-700" />
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0a2346] dark:text-[#d6b85a]" />
                    {exp.location}
                  </span>
                </div>

                <p className="mt-4 text-sm sm:text-[15px] font-semibold text-[#0a2346] dark:text-gray-100 leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2 section-paragraph text-sm">
                  {exp.contributions.map((c, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c59b45] mt-2 flex-shrink-0" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#efe7d8] dark:border-white/10">
                <div className="flex flex-wrap gap-2 mb-5">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-[#f8f4ea] dark:bg-white/5 text-[#0a2346] dark:text-gray-200 border border-[#eadfc8] dark:border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="text-right">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a2346] dark:text-[#d6b85a] hover:text-[#c59b45] transition-colors"
                  >
                    <span>View projects</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
