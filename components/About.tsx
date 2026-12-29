"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code,
  Server,
  Key,
  Search,
  Layout,
  Briefcase,
  ArrowRight,
  Calendar,
  Layers,
} from "lucide-react";
import SectionHeader from "./SectionHeader";

const highlights = [
  {
    Icon: Code,
    title: "Full-Stack Web Development",
    description:
      "Building end-to-end web applications with clean, maintainable architecture using modern React, Next.js, and Node.js.",
  },
  {
    Icon: Server,
    title: "REST API Development",
    description:
      "Designing robust, secure, and high-performance RESTful APIs, serverless backends, and modular microservices.",
  },
  {
    Icon: Key,
    title: "Authentication & Authorization",
    description:
      "Implementing secure authentication protocols, OAuth logins, JWT tokens, and fine-grained role-based access control.",
  },
  {
    Icon: Search,
    title: "SEO Optimization",
    description:
      "Structuring search schemas, metadata, sitemaps, Open Graph protocols, and optimizing performance for organic visibility.",
  },
  {
    Icon: Layout,
    title: "Responsive UI Engineering",
    description:
      "Creating fluid, production-level interfaces that scale seamlessly across device profiles with optimized client performance.",
  },
  {
    Icon: Briefcase,
    title: "Enterprise Application Development",
    description:
      "Engineering scalable solutions tailored for complex enterprise workflows, business logic, and backend integrations.",
  },
];

function useCountUp(target: number, inView: boolean, duration = 900) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(Math.floor(t * target));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setValue(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, inView, duration]);
  return value;
}

export default function About() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  const exp = useCountUp(2, inView, 600);
  const projects = useCountUp(10, inView, 900);
  const solved = useCountUp(300, inView, 1200);

  return (
    <section
      id="about"
      ref={ref}
      className="relative pt-8 sm:pt-10 pb-14 sm:pb-16 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#09162d] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-8 sm:mb-10"
        >
          <SectionHeader
            title="About"
            highlight="Me"
            subtitle="Full-stack engineer specialized in creating production-grade web solutions."
          />
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: narrative + capability cards */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8"
          >
            <div className="rounded-2xl bg-[#fcfaf5] dark:bg-[#0d1d38] border border-[#ece5d8] dark:border-white/10 border-l-[4px] border-l-[#c9a24d] p-6 sm:p-7 shadow-[0_10px_28px_rgba(10,35,70,0.05)] space-y-3">
              <p className="text-lg sm:text-xl font-semibold text-[#0a2346] dark:text-white leading-snug">
                I’m a Full-Stack Developer currently working at RIGR (Nov 2026 – Present), where I build scalable web applications and product features, following my full-stack engineering tenure at Mobiloitte Technologies (Jul 2025 – Oct 2026).
              </p>
              <p className="section-paragraph">
                I specialize in building responsive frontend systems, REST APIs, authentication workflows, admin dashboards, and SEO-optimized web applications using Next.js, React.js, Node.js, Express.js, and MongoDB. I enjoy creating clean user experiences, maintainable architectures, and performance-focused applications that solve real-world problems.
              </p>
            </div>

            <div className="mt-7 grid sm:grid-cols-2 gap-4 sm:gap-5">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.06 * i }}
                  className="rounded-2xl bg-[#fcfaf5] dark:bg-[#0d1d38] border border-[#ece5d8] dark:border-white/10 p-5 shadow-[0_8px_24px_rgba(10,35,70,0.05)] hover:shadow-[0_14px_32px_rgba(10,35,70,0.09)] transition-all hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-none w-11 h-11 rounded-full bg-[#0a2346] dark:bg-[#133566] flex items-center justify-center text-[#d6b85a] shadow-sm">
                      <h.Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base sm:text-lg font-bold text-[#0a2346] dark:text-white">
                        {h.title}
                      </h3>
                      <p className="mt-1 section-paragraph text-sm">
                        {h.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2.5 px-7 h-12 rounded-full
                  bg-[#0a2346] hover:bg-[#123564] text-white font-semibold text-sm
                  shadow-[0_12px_26px_rgba(10,35,70,0.2)] transition-colors"
              >
                <span>See Projects</span>
                <ArrowRight className="w-4 h-4 text-[#d6b85a]" />
              </a>
            </div>
          </motion.div>

          {/* Right: classic Hero-matched stats card */}
          <motion.aside
            initial={{ opacity: 0, x: 12 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-4"
          >
            <div className="sticky top-24">
              <div className="rounded-3xl bg-[#fcfaf5] dark:bg-[#0d1d38] border border-[#ece5d8] dark:border-white/10 border-t-[4px] border-t-[#c9a24d] p-6 sm:p-7 shadow-[0_16px_40px_rgba(10,35,70,0.08)]">
                <div className="flex items-center gap-3.5 pb-5 border-b border-[#ece5d8] dark:border-white/10">
                  <div className="w-12 h-12 rounded-full bg-[#0a2346] border border-[#c9a24d]/60 flex items-center justify-center text-[#d6b85a] font-serif font-extrabold text-base shadow-sm">
                    MA
                  </div>
                  <div>
                    <div className="text-base font-bold text-[#0a2346] dark:text-white">
                      Md Ashik Alam
                    </div>
                    <div className="text-xs font-semibold text-[#c59b45] dark:text-[#d6b85a]">
                      Full-Stack Software Engineer
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-3.5">
                  <div className="p-4 rounded-2xl bg-white dark:bg-[#0a2346]/60 border border-[#ece5d8] dark:border-white/10 border-l-[3px] border-l-[#c9a24d]">
                    <div className="text-[11px] font-semibold text-[#4b5e77] dark:text-gray-400 uppercase tracking-wider">
                      Experience
                    </div>
                    <div className="text-2xl font-extrabold text-[#0a2346] dark:text-[#d6b85a] mt-0.5">
                      {exp}+ Years
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-[#0a2346]/40 border border-[#ece5d8] dark:border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-extrabold text-[#0a2346] dark:text-white leading-none">
                        {projects}+
                      </div>
                      <div className="text-[11px] font-semibold text-[#4b5e77] dark:text-gray-400 uppercase tracking-wider mt-1">
                        Projects Completed
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#0a2346] flex items-center justify-center text-[#d6b85a]">
                      <Layers className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-[#0a2346]/40 border border-[#ece5d8] dark:border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-extrabold text-[#0a2346] dark:text-white leading-none">
                        {solved}+
                      </div>
                      <div className="text-[11px] font-semibold text-[#4b5e77] dark:text-gray-400 uppercase tracking-wider mt-1">
                        LeetCode Solved
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#0a2346] flex items-center justify-center text-[#d6b85a]">
                      <Calendar className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#faf4e6] dark:bg-[#0a2346]/60 border border-[#eadfc8] dark:border-[#c9a24d]/25 text-xs font-semibold text-[#0a2346] dark:text-gray-200 text-center">
                    Available for select opportunities • Open to remote roles
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 w-full h-12 rounded-full
                      bg-[#0a2346] hover:bg-[#123564] text-white font-semibold text-sm
                      shadow-[0_10px_24px_rgba(10,35,70,0.2)] transition-colors"
                  >
                    <span>Contact Me</span>
                    <ArrowRight className="w-4 h-4 text-[#d6b85a]" />
                  </a>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
