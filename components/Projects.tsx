"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  Github,
  ExternalLink,
  ArrowRight,
  ArrowUpRight,
  X,
} from "lucide-react";

/**
 * Fixed: prevents category badge from overlapping title when image missing.
 * - tracks image load per project (imgLoaded map)
 * - shows absolute badge only when image is present
 * - shows inline badge when image missing
 * - keeps same navy + gold theme
 */

const stripHtml = (str: string) => (str ? str.replace(/<[^>]*>?/gm, "") : "");

interface Project {
  id: string;
  title: string;
  subtitle?: string;
  blurb: string;
  description: string;
  tech: string[];
  github?: string;
  live: string;
  liveAdmin?: string;
  category: string;
  image: string;
  allowEmbed?: boolean;
}

const PROJECTS: Project[] = [
  {
    id: "hidayara",
    title: "<a href='https://hidayara.com/' target='_blank' rel='noreferrer' class='hover:text-[#d6b85a] transition-colors'>Hidayara — Home Tuition Marketplace & Admin Console</a>",
    subtitle: "Full-Stack EdTech Infrastructure & Administrative Console (Next.js · Node.js · Express · MongoDB)",
    blurb:
      "A high-impact home tuition marketplace connecting students with verified educators across India, backed by an intelligent matchmaking engine and an executive administrative management console.",
    description:
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Problem:</strong> The private home tuition industry suffered from unverified tutor credentials, opaque agency commissions, fragmented parent communications, and lack of central administrative oversight.<br/><br/>" +
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Solution:</strong> Architected and built an end-to-end full-stack marketplace ecosystem with automated tutor-to-student matching, strict background verification pipelines, and an executive administration console.<br/><br/>" +
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Key Engineering Highlights:</strong><br/>" +
      "• <strong>Administrative Control Center:</strong> Real-time dashboard for managing educator verification statuses, student inquiry allocations, demo trial bookings, and operational metrics.<br/>" +
      "• <strong>Tutor Vetting & Moderation Pipeline:</strong> Government ID validation, academic degree verification, background screening, and automated profile lifecycle tracking.<br/>" +
      "• <strong>Smart Neighborhood Matchmaking:</strong> Proximity-based recommendation engine matching students by grade (1–12 & competitive exams), academic board, and verified neighborhood tutors.<br/>" +
      "• <strong>Zero Middleman Commission Model:</strong> Direct engagement structure supported by escrow-protected transaction records and transparent pricing calculators.<br/>" +
      "• <strong>Enterprise Security & RBAC:</strong> JWT-based multi-role authentication, secure session handling, route middleware, and dark/light responsive interface architecture.<br/><br/>" +
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Impact:</strong> Successfully deployed to production, streamlining educator onboarding, cutting parent matching turnaround time, and providing centralized administrative management.",
    tech: [
      "Next.js",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "TypeScript",
      "RBAC Auth",
      "JWT",
      "Dashboard Analytics",
      "REST APIs",
    ],
    live: "https://hidayara.com/",
    category: "Full-Stack",
    image: "/Assets/Images/hidayara-preview.jpg",
    allowEmbed: true,
  },
  {
    id: "book-doctor",
    title: "<a href='https://book-doctor-appointment.vercel.app/' target='_blank' rel='noreferrer' class='hover:text-[#d6b85a] transition-colors'>BookMyDoctor</a>",
    subtitle: "Doctor Appointment Platform for Clinics (Next.js · Node.js · MongoDB)",
    blurb:
      "A scalable, role-based medical booking aggregator allowing patients to discover regional healthcare providers, check real-time availability, and schedule visits.",
    description:
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Problem:</strong> Independent clinics suffered from manual scheduling overhead, high booking drop-offs, and poor patient discoverability.<br/><br/>" +
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Solution:</strong> Engineered a full-stack MERN portal enabling multi-clinic onboarding, geospatial doctor search (\"near by me\"), and direct booking.<br/><br/>" +
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Features:</strong> Role-based access control (RBAC), Twilio SMS notifications, dynamic calendar scheduling, and an interactive admin dashboard.<br/><br/>" +
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Impact:</strong> Streamlined patient booking flows and decreased scheduling overhead for registered clinics by 40%.",
    tech: ["Next.js", "React.js", "Node.js", "Express", "MongoDB", "JWT", "Twilio", "Geospatial Queries"],
    github: "https://github.com/MdAshikAlam/Book_Doctor_Appointment",
    live: "https://book-doctor-appointment.vercel.app/",
    liveAdmin: "https://book-doctor-appointment-s3vk.vercel.app/",
    category: "Full-Stack",
    image: "/Assets/Images/book-doctor-preview.jpg",
    allowEmbed: true,
  },
  {
    id: "converiqo",
    title: "<a href='https://converiqo.ai/' target='_blank' rel='noreferrer' class='hover:text-[#d6b85a] transition-colors'>Converiqo.ai</a>",
    subtitle: "Enterprise AI Workflow & Integrations (Next.js · TypeScript)",
    blurb:
      "Enterprise workflow automation platform unifying lead generation, client self-service, and system integrations with high-performance SEO architecture.",
    description:
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Problem:</strong> Modern enterprise operations required secure, low-latency deployment of AI components without compromising search discoverability.<br/><br/>" +
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Solution:</strong> Designed a fully responsive, type-safe Next.js platform optimized with semantic HTML and advanced structural meta-tag layouts.<br/><br/>" +
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Features:</strong> Strict SEO engineering (Open Graph, canonical URLs, structured JSON-LD schemas), zero-trust component rendering, and modular API integrations.<br/><br/>" +
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Impact:</strong> Boosted search ranking efficiency and achieved high Lighthouse performance scores across device sizes.",
    tech: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "SEO Schemas", "Open Graph", "Responsive UI"],
    live: "https://converiqo.ai/",
    category: "Frontend",
    image: "/Assets/Images/converiqo-preview.png",
  },
  {
    id: "mobiloitte",
    title: "<a href='https://www.mobiloitte.com/' target='_blank' rel='noreferrer' class='hover:text-[#d6b85a] transition-colors'>Mobiloitte Services</a>",
    subtitle: "Production Next.js & Node.js services",
    blurb:
      "Enterprise-grade service portal modules, secure cloud interfaces, and digital solutions engineered for scale.",
    description:
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Problem:</strong> Delivering digital transformation initiatives across global clients required unified, secure web architectures.<br/><br/>" +
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Solution:</strong> Developed frontend components, dynamic sitemaps, and secure RESTful APIs to support global platforms.<br/><br/>" +
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Features:</strong> Micro-frontend integrations, secure token management, cloud deployment configs, and modular page builders.<br/><br/>" +
      "<strong class='text-[#0b2545] dark:text-[#d6b85a] block mb-1'>Impact:</strong> Standardized UI templates across multiple systems, improving engineering turnaround time for new features.",
    tech: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB", "SEO Architecture", "REST APIs"],
    live: "https://www.mobiloitte.com/",
    category: "Full-Stack",
    image: "/Assets/Images/mobiloitte-preview.png",
  },
];

export default function ProjectsProfessionalCards() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState<Project | null>(null);

  // map of projectId -> boolean (true = image loaded, false = failed)
  const [imgLoaded, setImgLoaded] = useState<Record<string, boolean>>({});

  const categories = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];
  const visible = PROJECTS.filter((p) => filter === "All" || p.category === filter);

  // close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModal(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // image handlers
  const handleImageLoad = (id: string) => {
    setImgLoaded((s) => ({ ...s, [id]: true }));
  };
  const handleImageError = (id: string) => {
    setImgLoaded((s) => ({ ...s, [id]: false }));
  };

  return (
    <section
      id="projects"
      ref={ref}
      className="relative pt-10 sm:pt-12 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-12 bg-white dark:bg-[#071428] overflow-hidden"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
          <div>


            <h2 id="projects-heading" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[#0b2545] dark:text-white">
              Projects & Featured Work
            </h2>
            <p className="mt-2 text-sm text-[#324a6b] dark:text-gray-300 max-w-2xl">
              Concise project highlights with clear outcomes, technologies, and links to code and demos.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-xl p-1 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 shadow-sm">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${filter === c ? "bg-[#0b2545] dark:bg-[#d6b85a] text-white dark:text-[#0b2545] shadow-sm" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured */}
        {visible[0] && (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-md mb-8"
            aria-roledescription="Featured project"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
              {/* website embed / image */}
              <div className="w-full h-80 lg:h-[400px] relative overflow-hidden rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none border-b lg:border-b-0 lg:border-r border-gray-100 dark:border-gray-800">
                {visible[0].allowEmbed && visible[0].live && visible[0].live !== "#" ? (
                  <iframe
                    src={visible[0].live}
                    title={`${stripHtml(visible[0].title)} Live Preview`}
                    className="w-full h-full border-none bg-white"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                  />
                ) : (
                  <img
                    src={visible[0].image}
                    alt={`${stripHtml(visible[0].title)} preview`}
                    className="w-full h-full object-cover"
                    onLoad={() => handleImageLoad(visible[0].id)}
                    onError={() => handleImageError(visible[0].id)}
                  />
                )}
                {/* Show absolute badge */}
                <div className="absolute left-6 bottom-6 pointer-events-none z-10">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fffaf0] text-[#6b4b00] border border-[#f1e8cf] text-xs font-semibold shadow-sm">
                    {visible[0].category}
                  </span>
                </div>
              </div>

              {/* content */}
              <div className="p-8">
                {/* If image missing, show inline badge so nothing overlaps */}
                {imgLoaded[visible[0].id] === false && (
                  <div className="mb-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fffaf0] text-[#6b4b00] border border-[#f1e8cf] text-xs font-semibold">
                      {visible[0].category}
                    </span>
                  </div>
                )}

                <h3 className="text-2xl lg:text-3xl font-serif font-extrabold text-[#0b2545] dark:text-white" dangerouslySetInnerHTML={{ __html: visible[0].title }} />
                {visible[0].subtitle && (
                  <p className="mt-1 text-sm text-[#6b7e94] dark:text-gray-400 font-medium">{visible[0].subtitle}</p>
                )}
                <p className="mt-4 text-[#324a6b] dark:text-gray-300 text-lg" dangerouslySetInnerHTML={{ __html: visible[0].blurb }} />

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {visible[0].github && visible[0].github !== "" && (
                    <a href={visible[0].github} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 px-6 h-12 rounded-full btn-split-window font-semibold shadow-sm">
                      <Github className="w-5 h-5" />
                      <span>GitHub Repo</span>
                    </a>
                  )}

                   {visible[0].live && visible[0].live !== "#" && (
                    <a href={visible[0].live} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 px-6 h-12 rounded-full btn-split-window font-semibold shadow-sm">
                      <span>View Live App</span>
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}

                  {visible[0].liveAdmin && visible[0].liveAdmin !== "#" && (
                    <a href={visible[0].liveAdmin} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 px-6 h-12 rounded-full btn-split-window font-semibold shadow-sm">
                      <span>Admin Dashboard</span>
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setModal(visible[0])}
                    className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-[#0b2545] dark:text-white font-semibold transition-colors shadow-sm cursor-pointer"
                  >
                    <span>Project Details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {visible[0].tech.map((t: string) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded-md font-mono font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Enterprise Projects Header */}
        {visible.length > 1 && (
          <div className="pt-10 pb-6 mb-8 border-t border-slate-200/80 dark:border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>

                <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#0b2545] dark:text-white tracking-tight">
                  More Enterprise Projects
                </h3>
                <p className="mt-1 text-sm text-[#324a6b] dark:text-slate-300 max-w-xl">
                  Production-grade applications, clinical aggregators, and enterprise AI integrations engineered for high reliability and scale.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 font-mono">
                  {visible.slice(1).length} {visible.slice(1).length === 1 ? "System" : "Systems"}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Enterprise Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visible.slice(1).map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative flex flex-col rounded-2xl bg-white dark:bg-[#0c1a2e] border border-slate-200/90 dark:border-slate-800/90 shadow-[0_4px_20px_-4px_rgba(11,37,69,0.06)] hover:shadow-[0_20px_40px_-12px_rgba(11,37,69,0.18)] dark:hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-1.5 overflow-hidden"
              role="listitem"
            >
              {/* Top Accent line on hover */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#0b2545] dark:via-[#d6b85a] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none" />

              {/* Media banner */}
              <div className="relative w-full h-48 overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800/80">
                {p.allowEmbed && p.live && p.live !== "#" ? (
                  <iframe
                    src={p.live}
                    title={`${stripHtml(p.title)} Live Preview`}
                    className="w-full h-full border-none bg-white"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                  />
                ) : (
                  <img
                    src={p.image}
                    alt={`${stripHtml(p.title)} preview`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    onLoad={() => handleImageLoad(p.id)}
                    onError={() => handleImageError(p.id)}
                  />
                )}

                {/* Subtle scrim gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md bg-white/95 dark:bg-slate-900/90 text-[#0b2545] dark:text-[#d6b85a] border border-white/40 dark:border-slate-700/60 shadow-sm">
                    {p.category}
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium backdrop-blur-md bg-black/60 text-white border border-white/20 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Production</span>
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-1">
                {/* Title and Subtitle */}
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4
                      className="text-xl font-serif font-bold text-[#0b2545] dark:text-white group-hover:text-[#123a6b] dark:group-hover:text-[#d6b85a] transition-colors leading-snug"
                      dangerouslySetInnerHTML={{ __html: p.title }}
                    />
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0b2545] dark:group-hover:text-[#d6b85a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 mt-1" />
                  </div>

                  {p.subtitle && (
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {p.subtitle}
                    </p>
                  )}

                  <p
                    className="mt-3 text-sm text-[#324a6b] dark:text-slate-300 leading-relaxed line-clamp-3"
                    dangerouslySetInnerHTML={{ __html: p.blurb }}
                  />
                </div>

                {/* Tech Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tech.slice(0, 5).map((t: string) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-md font-mono font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60"
                    >
                      {t}
                    </span>
                  ))}
                  {p.tech.length > 5 && (
                    <span className="text-xs px-2 py-1 rounded-md font-mono font-medium bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-200/60 dark:border-slate-800">
                      +{p.tech.length - 5}
                    </span>
                  )}
                </div>

                {/* Bottom Action CTAs */}
                <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {p.live && p.live !== "#" && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0b2545] hover:bg-[#123a6b] dark:bg-[#d6b85a] dark:hover:bg-[#e2c76f] text-white dark:text-[#0b2545] text-xs font-bold shadow-sm transition-all hover:scale-[1.02]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live App</span>
                      </a>
                    )}

                    {p.liveAdmin && p.liveAdmin !== "#" && (
                      <a
                        href={p.liveAdmin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-900/50 text-amber-900 dark:text-amber-200 border border-amber-200/80 dark:border-amber-800/60 text-xs font-semibold transition-all hover:scale-[1.02]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Admin</span>
                      </a>
                    )}

                    {p.github && p.github !== "" && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-all border border-slate-200/80 dark:border-slate-700/80 hover:scale-[1.02]"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setModal(p)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-[#0b2545] hover:text-[#123a6b] dark:text-[#d6b85a] dark:hover:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all cursor-pointer"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* placeholder if no extra cards for filter */}
        {visible.slice(1).length === 0 && (
          <div className="p-8 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-center text-[#6b7e94] dark:text-slate-400">
            Showing all projects matching &quot;{filter}&quot;. Explore other categories above to see more enterprise work.
          </div>
        )}

      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={`${stripHtml(modal.title)} details`}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setModal(null)} />

          <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.18 }} className="relative z-10 max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl">
            <div className="flex items-start justify-between gap-4 p-6 border-b border-gray-100 dark:border-gray-800 sticky top-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur z-20">
              <div>
                <h3 className="text-xl font-serif font-bold text-[#0b2545] dark:text-white" dangerouslySetInnerHTML={{ __html: modal.title }} />
                <p className="mt-1 text-sm text-[#6b7e94] dark:text-gray-400">{modal.category} • {modal.tech.join(" • ")}</p>
              </div>
              <button onClick={() => setModal(null)} aria-label="Close modal" className="p-2 rounded-lg text-[#0b2545] dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="w-full h-64 md:h-80 relative overflow-hidden rounded-xl border border-gray-100 dark:border-gray-800 bg-slate-50 dark:bg-slate-950">
                {modal.allowEmbed && modal.live && modal.live !== "#" ? (
                  <iframe
                    src={modal.live}
                    title={`${stripHtml(modal.title)} Live Preview`}
                    className="w-full h-full border-none bg-white"
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                  />
                ) : (
                  <img src={modal.image} alt={`${stripHtml(modal.title)} screenshot`} className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = "none")} />
                )}
              </div>
              <div className="flex flex-col justify-between">
                <div className="text-[#324a6b] dark:text-gray-300 leading-relaxed text-sm pr-1" dangerouslySetInnerHTML={{ __html: modal.description }} />

                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex flex-wrap items-center gap-3">
                  {modal.github && modal.github !== "" && (
                    <a href={modal.github} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-4 h-11 rounded-full btn-split-window text-xs font-semibold shadow-sm">
                      <Github className="w-4 h-4" /> Code
                    </a>
                  )}
                  {modal.live && modal.live !== "#" && (
                    <a href={modal.live} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-4 h-11 rounded-full btn-split-window text-xs font-semibold shadow-sm">
                      <ExternalLink className="w-4 h-4" /> Live App
                    </a>
                  )}
                  {modal.liveAdmin && modal.liveAdmin !== "#" && (
                    <a href={modal.liveAdmin} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-4 h-11 rounded-full btn-split-window text-xs font-semibold shadow-sm">
                      <ExternalLink className="w-4 h-4" /> Admin Console
                    </a>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {modal.tech.map((t: string) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-[#fffaf0] dark:bg-slate-800 text-[#6b4b00] dark:text-amber-300 border border-[#f1e2b8] dark:border-slate-700">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
