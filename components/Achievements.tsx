"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, FileText, Code, ExternalLink, ArrowRight } from "lucide-react";
import SectionHeader from "./SectionHeader";

const achievements = [
  {
    icon: Trophy,
    title: "NIMCET AIR 1272",
    description:
      "Secured All India Rank 1272 among 60,000+ candidates in the national-level entrance exam, earning admission to the prestigious Master of Computer Applications (MCA) program at BVICAM, New Delhi.",
    link: "https://www.bvicam.ac.in/",
    linkLabel: "Institution Portal",
  },
  {
    icon: FileText,
    title: "Published Research Paper",
    description:
      "Co-authored and published a research paper on Digital Web Analytics at INDIACom 2024, BVICAM's annual international conference on computing, communication, and system design.",
    link: "https://www.bvicam.ac.in/indiaCom/",
    linkLabel: "Conference Website",
  },
  {
    icon: Code,
    title: "300+ LeetCode Solved",
    description:
      "Solved 300+ Data Structures and Algorithms problems covering arrays, trees, graphs, dynamic programming, and system design patterns, establishing strong analytical and problem-solving skills.",
    link: "https://leetcode.com/MdAshikAlam/",
    linkLabel: "LeetCode Profile",
  },
];

export default function Achievements() {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="achievements"
      ref={ref}
      className="pt-8 sm:pt-10 pb-14 sm:pb-16 px-5 sm:px-8 lg:px-12 bg-[#fcfaf5] dark:bg-[#060e1e]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-8 sm:mb-10"
        >
          <SectionHeader
            title="Key"
            highlight="Achievements"
            subtitle="Recognitions, academic milestones, and engineering contributions that showcase my analytical foundation."
          />
        </motion.header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.article
                key={achievement.title}
                initial={{ opacity: 0, y: 18 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-3xl bg-white/95 dark:bg-[#0d1d38]/95
                  border border-[#ece5d8] dark:border-white/10 border-t-[4px] border-t-[#c9a24d]
                  p-6 sm:p-7 shadow-[0_12px_32px_rgba(10,35,70,0.06)] hover:shadow-[0_18px_42px_rgba(10,35,70,0.11)]
                  transition-all hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-full bg-[#0a2346] dark:bg-[#133566] flex items-center justify-center text-[#d6b85a] shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="inline-flex px-3 py-1 rounded-full bg-[#faf4e6] dark:bg-[#0a2346] text-[#0a2346] dark:text-[#d6b85a] text-xs font-semibold border border-[#e3d2ab] dark:border-[#c9a24d]/40">
                      Accomplished
                    </span>
                  </div>

                  <h3 className="section-subheading text-lg sm:text-xl mb-2.5">
                    {achievement.title}
                  </h3>
                  <p className="section-paragraph text-sm">
                    {achievement.description}
                  </p>
                </div>

                {achievement.link && (
                  <div className="mt-6 pt-4 border-t border-[#efe7d8] dark:border-white/10">
                    <a
                      href={achievement.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0a2346] dark:text-[#d6b85a] hover:text-[#c59b45] transition-colors"
                    >
                      <span>{achievement.linkLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2.5 px-7 h-12 rounded-full
              bg-[#0a2346] hover:bg-[#123564] text-white font-semibold text-sm
              shadow-[0_12px_26px_rgba(10,35,70,0.2)] transition-colors"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4 text-[#d6b85a]" />
          </a>
        </div>
      </div>
    </section>
  );
}
