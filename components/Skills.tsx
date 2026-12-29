"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Layers, Database, Terminal, Wrench, Search, ArrowRight } from "lucide-react";
import SectionHeader from "./SectionHeader";

const skillCategories = [
  {
    id: "frontend",
    label: "Frontend Development",
    icon: Layers,
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    id: "backend",
    label: "Backend & Databases",
    icon: Database,
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "RESTful APIs",
      "MySQL",
      "JWT Authentication",
      "Middleware Design",
    ],
  },
  {
    id: "cs",
    label: "CS Fundamentals",
    icon: Terminal,
    skills: [
      "Data Structures & Algorithms",
      "Database Management Systems (DBMS)",
      "Computer Networks",
      "Object-Oriented Programming (OOP)",
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "GitLab",
      "Postman",
      "Swagger API Docs",
      "Vercel",
      "Render",
      "VS Code",
    ],
  },
];

export default function Skills() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const isSkillMatch = (skill: string) =>
    skill.toLowerCase().includes(searchQuery.trim().toLowerCase());

  const filteredCategories = skillCategories
    .map((cat) => ({
      ...cat,
      skills: cat.skills.filter(isSkillMatch),
    }))
    .filter((cat) => {
      if (activeCategory !== "All" && cat.label !== activeCategory) {
        return false;
      }
      return cat.skills.length > 0;
    });

  return (
    <section
      id="skills"
      ref={ref}
      className="relative pt-8 sm:pt-10 pb-14 sm:pb-16 px-5 sm:px-8 lg:px-12 bg-[#fcfaf5] dark:bg-[#060e1e] overflow-hidden"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-8"
        >
          <SectionHeader
            id="skills-heading"
            title="Technical Stack &"
            highlight="Core Skills"
            subtitle="A comprehensive overview of my tech stack, frameworks, tools, and computer science fundamentals."
          />
        </motion.div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-10 pb-6 border-b border-[#e8dfd0] dark:border-white/10">
          <div className="inline-flex flex-wrap gap-1.5 justify-center lg:justify-start rounded-2xl sm:rounded-full p-1.5 bg-white/95 dark:bg-[#0d1d38] border border-[#ece5d8] dark:border-white/10 shadow-[0_8px_24px_rgba(10,35,70,0.06)]">
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === "All"
                  ? "bg-[#0a2346] text-white dark:bg-[#d6b85a] dark:text-[#0a2346] shadow-sm"
                  : "text-[#2b3d54] dark:text-gray-300 hover:text-[#0a2346] dark:hover:text-white"
              }`}
            >
              All Skills
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.label)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat.label
                    ? "bg-[#0a2346] text-white dark:bg-[#d6b85a] dark:text-[#0a2346] shadow-sm"
                    : "text-[#2b3d54] dark:text-gray-300 hover:text-[#0a2346] dark:hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills (e.g. Next.js)..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-full border border-[#ece5d8] dark:border-white/10 bg-white/95 dark:bg-[#0d1d38] focus:outline-none focus:ring-2 focus:ring-[#d6b85a] text-[#0a2346] dark:text-white shadow-sm"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#c59b45]" />
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((cat, idx) => {
              const IconComponent = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-3xl bg-white/95 dark:bg-[#0d1d38]/95 border border-[#ece5d8] dark:border-white/10 border-l-[4px] border-l-[#c9a24d] p-6 sm:p-7 shadow-[0_12px_32px_rgba(10,35,70,0.06)] hover:shadow-[0_18px_40px_rgba(10,35,70,0.1)] transition-all"
                >
                  <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-[#efe7d8] dark:border-white/10">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-[#0a2346] dark:bg-[#133566] flex items-center justify-center text-[#d6b85a] shadow-sm">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="section-subheading text-lg sm:text-xl">
                          {cat.label}
                        </h3>
                        <p className="text-xs font-medium text-[#4b5e77] dark:text-gray-400">
                          {cat.skills.length} skills listed
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium bg-[#f8f4ea] dark:bg-white/5 border border-[#eadfc8] dark:border-white/10 text-[#0a2346] dark:text-gray-200 hover:border-[#c9a24d] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="col-span-full py-12 text-center bg-white/95 dark:bg-[#0d1d38] rounded-3xl border border-dashed border-[#e3d9c6] dark:border-white/15">
              <p className="section-paragraph font-medium">
                No matching skills found. Try searching for something else.
              </p>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="mt-12 text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2.5 px-7 h-12 rounded-full
              bg-[#0a2346] hover:bg-[#123564] text-white font-semibold text-sm
              shadow-[0_12px_26px_rgba(10,35,70,0.2)] transition-colors"
          >
            <span>Request Full Technology Deck</span>
            <ArrowRight className="w-4 h-4 text-[#d6b85a]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
