"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  Github,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  X,
} from "lucide-react";
import SectionHeader from "./SectionHeader";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  blurb: string;
  outcome: string;
  problem: string;
  solution: string;
  highlights: string[];
  tech: string[];
  github?: string;
  live?: string;
  liveAdmin?: string;
  category: string;
  badgeLabel: string;
  image: string;
  allowEmbed?: boolean;
}

function ProjectPreview({ project }: { project: Project }) {
  if (project.allowEmbed && project.live) {
    return (
      <>
        {/* Mobile: real website UI capture fitting 100% edge-to-edge without Chrome mobile OOPIF iframe shrinking */}
        <img
          src={project.image}
          alt={`${project.title} real website UI`}
          className="block md:hidden w-full h-full object-cover object-top"
        />

        {/* Tablet / Desktop: live interactive preview (unchanged) */}
        <iframe
          src={project.live}
          title={`${project.title} Live Preview`}
          className="hidden md:block w-full h-full border-none bg-white"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
        />
      </>
    );
  }

  return (
    <img
      src={project.image}
      alt={`${project.title} preview`}
      className="w-full h-full object-cover"
    />
  );
}

const PROJECTS: Project[] = [
  {
    id: "hidayara",
    title: "Hidayara - Home Tuition Marketplace & Admin Console",
    subtitle: "Next.js · Node.js · Express · MongoDB",
    blurb:
      "A full-stack home tuition marketplace that I founded and operate, connecting students with verified educators across India through proximity matchmaking and a centralized administrative console.",
    outcome:
      "Currently live in the market with 1,000+ active users, streamlining tutor verification and parent-to-tutor matching.",
    problem:
      "The private home tuition market lacked verified tutor credentials, transparent pricing, and centralized administrative tracking for inquiries and demo bookings.",
    solution:
      "Architected an end-to-end marketplace with automated proximity matchmaking, multi-stage educator vetting, and an executive admin control center.",
    highlights: [
      "Real-time admin console for verification status, inquiry allocations, demo trials, and operational metrics.",
      "Tutor vetting pipeline covering government ID validation, academic degrees, and profile lifecycle tracking.",
      "Neighborhood matchmaking by grade (1–12 & competitive exams), board, and verified local availability.",
      "JWT-based multi-role RBAC authentication, route middleware, and responsive dark/light interface.",
    ],
    tech: [
      "Next.js",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TypeScript",
      "Tailwind CSS",
      "JWT Auth",
      "REST APIs",
    ],
    live: "https://hidayara.com/",
    category: "Personal Project · Owner",
    badgeLabel: "Live · 1K+ Users",
    image: "/Assets/Images/hidayara-real.png",
    allowEmbed: true,
  },
  {
    id: "book-doctor",
    title: "BookMyDoctor - Clinic Appointment Platform",
    subtitle: "Next.js · Node.js · MongoDB · Twilio",
    blurb:
      "Role-based medical booking platform enabling patients to search nearby clinics, inspect real-time doctor schedules, and confirm appointments online.",
    outcome:
      "Decreased manual scheduling overhead for registered clinics by 40% with automated SMS alerts and real-time slot management.",
    problem:
      "Independent clinics relied on manual phone scheduling, causing missed reminders, double bookings, and low local patient discoverability.",
    solution:
      "Built a multi-clinic MERN portal with geospatial doctor search, dynamic slot availability, SMS confirmations, and a dedicated clinic admin console.",
    highlights: [
      "Geospatial proximity search ('near me') and specialty filtering across registered clinics.",
      "Role-based access control (RBAC) for patients, doctors, and clinic administrators.",
      "Automated Twilio SMS appointment confirmations and schedule reminder notifications.",
      "Separate Admin Dashboard for doctor onboarding, slot management, and booking analytics.",
    ],
    tech: [
      "Next.js",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Twilio",
      "Geospatial Queries",
    ],
    github: "https://github.com/MdAshikAlam/Book_Doctor_Appointment",
    live: "https://book-doctor-appointment.vercel.app/",
    liveAdmin: "https://book-doctor-appointment-s3vk.vercel.app/",
    category: "Personal Project",
    badgeLabel: "Live App",
    image: "/Assets/Images/book-doctor-real.png",
    allowEmbed: true,
  },
];

export default function Projects() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const [modal, setModal] = useState<Project | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModal(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="projects"
      ref={ref}
      className="relative pt-8 sm:pt-10 pb-14 sm:pb-16 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#09162d] overflow-hidden"
      aria-labelledby="projects-heading"
    >
      {/* ── Hero-Matching Decorative Background ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-24 right-0 w-[560px] h-[560px] rounded-full opacity-60 dark:opacity-15"
          style={{
            background: "radial-gradient(circle, rgba(246,236,216,0.75) 0%, transparent 70%)",
          }}
        />
        <div className="hidden sm:grid absolute top-12 right-8 grid-cols-6 gap-2.5 opacity-30 dark:opacity-20">
          {Array.from({ length: 24 }).map((_, idx) => (
            <span key={idx} className="w-1 h-1 rounded-full bg-[#c9a24d]" />
          ))}
        </div>
        <div
          className="hidden lg:block absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-[0.06] dark:opacity-[0.12]"
          style={{ background: "linear-gradient(135deg, #0a2346 0%, #c9a24d 100%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-8 sm:mb-10"
        >
          <SectionHeader
            id="projects-heading"
            align="left"
            title="Projects &"
            highlight="Featured Work"
            subtitle={
              <>
                These are my personal projects - including{" "}
                <span className="font-semibold text-[#0a2346] dark:text-white">
                  Hidayara
                </span>
                , which I founded and currently operate in the market with{" "}
                <span className="font-semibold text-[#c59b45] dark:text-[#d6b85a]">
                  1,000+ users
                </span>
                . Alongside these independent builds, I have also contributed to multiple production enterprise projects during my company tenure.
              </>
            }
          />
        </motion.div>

        {/* ── Horizontal Featured Project Cards ── */}
        <div className="space-y-8">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden
                bg-[#fcfaf5] dark:bg-[#0d1d38]/95
                border border-[#ece5d8] dark:border-white/10 border-l-[4px] border-l-[#c9a24d]
                shadow-[0_14px_40px_rgba(10,35,70,0.07)] hover:shadow-[0_22px_50px_rgba(10,35,70,0.13)]
                transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left: Live Embed / Preview Banner */}
                <div className="lg:col-span-6 relative aspect-[16/10] sm:aspect-auto sm:h-64 md:h-80 lg:h-auto lg:min-h-[390px] overflow-hidden bg-[#082042] border-b lg:border-b-0 lg:border-r border-[#ece5d8] dark:border-white/10">
                  <ProjectPreview project={p} />
                </div>

                {/* Right: Card Body */}
                <div className="lg:col-span-6 p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#0a2346] text-[#d6b85a] border border-[#c9a24d]/40 text-xs font-semibold">
                        {p.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-white/10 text-[#0a2346] dark:text-gray-100 border border-[#ece5d8] dark:border-white/15 text-xs font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {p.badgeLabel}
                      </span>
                    </div>

                    <h3 className="section-subheading text-xl sm:text-2xl">
                      {p.live ? (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-[#c59b45] dark:hover:text-[#d6b85a] transition-colors"
                        >
                          {p.title}
                        </a>
                      ) : (
                        p.title
                      )}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-[#c59b45] dark:text-[#d6b85a]">
                      {p.subtitle}
                    </p>
                    <p className="mt-3.5 section-paragraph">{p.blurb}</p>

                    {/* Outcome Callout */}
                    <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-[#faf4e6] dark:bg-[#0a2346]/60 border border-[#eadfc8] dark:border-[#c9a24d]/25 px-4 py-3">
                      <CheckCircle2 className="w-4 h-4 text-[#c59b45] dark:text-[#d6b85a] flex-shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm font-medium text-[#0a2346] dark:text-gray-200 leading-relaxed">
                        <span className="font-bold">Outcome:</span> {p.outcome}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    {/* Tech Chips */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-3 py-1 rounded-full font-medium bg-[#f8f4ea] dark:bg-white/5 text-[#0a2346] dark:text-gray-200 border border-[#eadfc8] dark:border-white/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-5 border-t border-[#efe7d8] dark:border-white/10 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 h-10 rounded-full
                            bg-[#0a2346] hover:bg-[#123564] text-white font-semibold text-xs sm:text-sm
                            shadow-[0_8px_20px_rgba(10,35,70,0.2)] transition-colors whitespace-nowrap"
                        >
                          <span>View Live App</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#d6b85a]" />
                        </a>
                      )}

                      {p.liveAdmin && (
                        <a
                          href={p.liveAdmin}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-full
                            bg-[#faf4e6] hover:bg-[#f2e7cc] dark:bg-[#0a2346]
                            border border-[#e3d2ab] dark:border-[#c9a24d]/40
                            text-[#0a2346] dark:text-[#d6b85a] font-semibold text-xs sm:text-sm transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Admin</span>
                        </a>
                      )}

                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-full
                            bg-white hover:bg-[#faf7f0] dark:bg-white/5 dark:hover:bg-white/10
                            border border-[#0a2346] dark:border-[#d6b85a]/60
                            text-[#0a2346] dark:text-white font-semibold text-xs sm:text-sm transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setModal(p)}
                        className="sm:ml-auto inline-flex items-center justify-center gap-1 px-4 h-10 rounded-full
                          bg-[#f5efe2] hover:bg-[#ece2cd] dark:bg-white/10 dark:hover:bg-white/15
                          text-[#0a2346] dark:text-[#d6b85a] font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* ── Project Details Modal ── */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${modal.title} details`}
        >
          <div className="absolute inset-0 bg-[#041126]/60 backdrop-blur-sm" onClick={() => setModal(null)} />

          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl border border-[#ece5d8] dark:border-white/10 bg-[#fcfaf5] dark:bg-[#0d1d38] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 p-6 border-b border-[#ece5d8] dark:border-white/10 sticky top-0 bg-[#fcfaf5]/95 dark:bg-[#0d1d38]/95 backdrop-blur z-20">
              <div>
                <h3 className="section-subheading text-xl sm:text-2xl">{modal.title}</h3>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-[#c59b45] dark:text-[#d6b85a]">
                  {modal.category} • {modal.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="Close modal"
                className="p-2 rounded-full text-[#0a2346] dark:text-white hover:bg-[#efe7d8] dark:hover:bg-white/10 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="w-full h-56 md:h-80 relative overflow-hidden rounded-2xl border border-[#ece5d8] dark:border-white/10 bg-[#082042]">
                <ProjectPreview project={modal} />
              </div>

              <div className="flex flex-col justify-between space-y-4">
                <div className="space-y-3 section-paragraph text-sm">
                  <div>
                    <span className="font-bold text-[#0a2346] dark:text-[#d6b85a] block">Problem</span>
                    <p>{modal.problem}</p>
                  </div>
                  <div>
                    <span className="font-bold text-[#0a2346] dark:text-[#d6b85a] block">Solution</span>
                    <p>{modal.solution}</p>
                  </div>
                  <div>
                    <span className="font-bold text-[#0a2346] dark:text-[#d6b85a] block">Key Highlights</span>
                    <ul className="list-disc pl-5 space-y-1 mt-1">
                      {modal.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-[#faf4e6] dark:bg-[#0a2346]/70 border border-[#eadfc8] dark:border-[#c9a24d]/25 px-3.5 py-2.5 text-[#0a2346] dark:text-gray-200">
                    <span className="font-bold text-[#c59b45] dark:text-[#d6b85a]">Outcome: </span>
                    {modal.outcome}
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-[#ece5d8] dark:border-white/10">
                    {modal.live && (
                      <a
                        href={modal.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-[#0a2346] hover:bg-[#123564] text-white text-xs font-semibold shadow-sm transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[#d6b85a]" />
                        <span>Live App</span>
                      </a>
                    )}
                    {modal.liveAdmin && (
                      <a
                        href={modal.liveAdmin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 h-10 rounded-full bg-white dark:bg-white/5 border border-[#0a2346] dark:border-[#d6b85a]/60 text-[#0a2346] dark:text-white text-xs font-semibold transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Admin Console</span>
                      </a>
                    )}
                    {modal.github && (
                      <a
                        href={modal.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 h-10 rounded-full bg-white dark:bg-white/5 border border-[#0a2346] dark:border-[#d6b85a]/60 text-[#0a2346] dark:text-white text-xs font-semibold transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {modal.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-full bg-[#f8f4ea] dark:bg-white/5 text-[#0a2346] dark:text-gray-200 border border-[#eadfc8] dark:border-white/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
