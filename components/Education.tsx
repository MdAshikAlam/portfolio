"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";
import SectionHeader from "./SectionHeader";

const education = [
  {
    degree: "MCA (Master of Computer Application)",
    institution: "BVICAM, New Delhi",
    period: "Sep 2023 – May 2025",
    percentage: "80%",
    honors: "First Class",
    description:
      "Core subjects included Advanced Algorithms, Software Engineering, Database Management Systems, Computer Networks, and Web Technologies.",
  },
  {
    degree: "BCA (Bachelor of Computer Application)",
    institution: "Magadh University, Gaya",
    period: "July 2018 – Dec 2021",
    percentage: "66%",
    honors: "Academic Excellence",
    description:
      "Covered fundamentals of Programming (C, Java), Data Structures, Operating Systems, Computer Organization, and Information Technology.",
  },
];

export default function Education() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section
      id="education"
      ref={ref}
      className="pt-8 sm:pt-10 pb-14 sm:pb-16 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#09162d]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-8 sm:mb-10"
        >
          <SectionHeader
            title="Academic"
            highlight="Education"
            subtitle="Academic credentials and foundation in computer applications, algorithms, and software engineering."
          />
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {education.map((e, idx) => (
            <motion.article
              key={e.degree}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-3xl bg-[#fcfaf5] dark:bg-[#0d1d38] border border-[#ece5d8] dark:border-white/10 border-l-[4px] border-l-[#c9a24d] p-6 sm:p-8 shadow-[0_12px_34px_rgba(10,35,70,0.06)] hover:shadow-[0_18px_42px_rgba(10,35,70,0.1)] transition-all hover:-translate-y-1"
            >
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex-none w-12 h-12 rounded-full bg-[#0a2346] dark:bg-[#133566] flex items-center justify-center text-[#d6b85a] shadow-sm">
                  <GraduationCap className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="section-subheading text-lg sm:text-xl">
                    {e.degree}
                  </h3>
                  <p className="text-sm font-semibold text-[#c59b45] dark:text-[#d6b85a] mt-1">
                    {e.institution}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#4b5e77] dark:text-gray-400 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#0a2346] dark:text-[#d6b85a]" />
                      {e.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#faf4e6] dark:bg-[#0a2346] border border-[#e3d2ab] dark:border-[#c9a24d]/40 text-[#0a2346] dark:text-[#d6b85a] text-xs font-semibold">
                      <Award className="w-3.5 h-3.5 text-[#c59b45]" />
                      {e.honors}
                    </span>
                  </div>

                  <p className="mt-4 section-paragraph text-sm">
                    {e.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#efe7d8] dark:border-white/10 inline-flex items-center gap-2 text-sm font-bold text-[#0a2346] dark:text-white">
                    <span>Overall Percentage:</span>
                    <span className="text-[#c59b45] dark:text-[#d6b85a]">
                      {e.percentage}
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
