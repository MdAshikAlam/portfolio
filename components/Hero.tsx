"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  GraduationCap,
  Briefcase,
  Code2,
  Folder,
  Trophy,
  Rocket,
  ArrowRight,
  Download,
} from "lucide-react";

/* ─── Data ─────────────────────────────────────────────── */

const stats = [
  {
    value: "2+",
    label: "Years\nExperience",
    Icon: Code2,
    accent: true,
  },
  {
    value: "10+",
    label: "Projects\nCompleted",
    Icon: Folder,
    accent: false,
  },
  {
    value: "300+",
    label: "LeetCode\nProblems Solved",
    Icon: Trophy,
    accent: false,
  },
];

/* ─── Custom Brand / Badge SVGs ────────────────────────── */

function LaurelTrophyIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
      {/* Left laurel */}
      <path
        d="M14 38C8.5 33 6.5 25 8.5 17M14 38C11.5 34.5 10.5 31 11 27.5M10 31.5C8 29 7.5 26 8.5 23M8.8 25C7.5 22.5 7.8 19.5 9.5 17.5"
        stroke="#c59b45"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Right laurel */}
      <path
        d="M34 38C39.5 33 41.5 25 39.5 17M34 38C36.5 34.5 37.5 31 37 27.5M38 31.5C40 29 40.5 26 39.5 23M39.2 25C40.5 22.5 40.2 19.5 38.5 17.5"
        stroke="#c59b45"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Trophy cup */}
      <path
        d="M17.5 13H30.5V20.5C30.5 24.3 27.6 27.2 24 27.2C20.4 27.2 17.5 24.3 17.5 20.5V13Z"
        fill="#d6b85a"
        stroke="#b58b35"
        strokeWidth="1.5"
      />
      {/* Handles */}
      <path
        d="M17.5 15H14.8C14 15 13.5 15.8 13.7 16.7C14.1 18.9 15.5 20.6 17.5 21"
        stroke="#b58b35"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M30.5 15H33.2C34 15 34.5 15.8 34.3 16.7C33.9 18.9 32.5 20.6 30.5 21"
        stroke="#b58b35"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Stem & base */}
      <path d="M24 27.2V32.5" stroke="#b58b35" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="18.5" y="32.5" width="11" height="3.2" rx="1.6" fill="#c59b45" />
    </svg>
  );
}

function LeetCodeBadgeIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
      <path
        d="M21.8 6.8L11.6 16.9C9.8 18.7 9.8 21.6 11.6 23.4L16.3 28.1C18.1 29.9 21 29.9 22.8 28.1L25.4 25.5"
        stroke="#1e293b"
        className="dark:stroke-gray-200"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M16.5 11.9L21.6 6.8"
        stroke="#FFA116"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M17.2 20.2H27.2"
        stroke="#FFA116"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TechStackIcons() {
  return (
    <div className="flex items-center justify-center gap-5 sm:gap-6">
      {/* React */}
      <span title="React.js" className="transition-transform hover:-translate-y-0.5">
        <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" aria-label="React.js">
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="12.5" ry="4.8" stroke="#61DAFB" strokeWidth="1.6" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            transform="rotate(60 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.6"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            transform="rotate(120 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.6"
          />
        </svg>
      </span>

      {/* Next.js */}
      <span title="Next.js" className="transition-transform hover:-translate-y-0.5">
        <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" aria-label="Next.js">
          <circle cx="16" cy="16" r="13" fill="#111827" className="dark:fill-white" />
          <path
            d="M11.5 21.5V10.5L22.5 23.2"
            stroke="#ffffff"
            className="dark:stroke-[#0b2545]"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 10.5V17.5"
            stroke="#ffffff"
            className="dark:stroke-[#0b2545]"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </span>

      {/* Node.js */}
      <span title="Node.js" className="transition-transform hover:-translate-y-0.5">
        <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" aria-label="Node.js">
          <path
            d="M16 3.5L27 9.8V22.2L16 28.5L5 22.2V9.8L16 3.5Z"
            stroke="#5FA04E"
            strokeWidth="2"
            fill="#5FA04E"
            fillOpacity="0.12"
          />
          <text
            x="16"
            y="19"
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill="#43853D"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      </span>

      {/* MongoDB */}
      <span title="MongoDB" className="transition-transform hover:-translate-y-0.5">
        <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" aria-label="MongoDB">
          <path
            d="M16 4C16 4 22.5 10.4 22.5 17.5C22.5 22.6 18.8 25.8 16.6 27.1L16 29L15.4 27.1C13.2 25.8 9.5 22.6 9.5 17.5C9.5 10.4 16 4 16 4Z"
            fill="#47A248"
          />
          <path d="M16 7.5V27" stroke="#A6D99C" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </span>

      {/* JavaScript */}
      <span title="JavaScript" className="transition-transform hover:-translate-y-0.5">
        <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" aria-label="JavaScript">
          <rect x="4" y="4" width="24" height="24" rx="4" fill="#F7DF1E" />
          <text
            x="18.5"
            y="23.5"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="800"
            fill="#111827"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      </span>
    </div>
  );
}

/* ─── Main Component ────────────────────────────────────── */

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
  };
  const fadeRight = {
    hidden: { opacity: 0, x: 28 },
    show: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } },
  };

  return (
    <header
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#fcfaf5] dark:bg-[#060e1e]"
    >
      {/* ── Decorative Background Layer ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft warm radial lighting on light canvas */}
        <div
          className="absolute -top-24 -left-24 w-[640px] h-[640px] rounded-full opacity-70 dark:opacity-15"
          style={{
            background: "radial-gradient(circle, rgba(246,236,216,0.75) 0%, transparent 70%)",
          }}
        />

        {/* Top-left subtle dot grid */}
        <div className="absolute top-20 left-5 sm:left-10 grid grid-cols-7 gap-2.5 opacity-35 dark:opacity-20">
          {Array.from({ length: 28 }).map((_, idx) => (
            <span key={idx} className="w-1 h-1 rounded-full bg-[#c9a24d]" />
          ))}
        </div>

        {/* Sweeping organic wave & gold accent curves on the right */}
        <svg
          viewBox="0 0 1440 840"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="heroNavyWave" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0e305f" />
              <stop offset="55%" stopColor="#082042" />
              <stop offset="100%" stopColor="#05142b" />
            </linearGradient>
            <linearGradient id="heroCreamWave" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f6efe1" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#efe4cf" stopOpacity="0.35" />
            </linearGradient>
          </defs>

          {/* Soft cream inner arc */}
          <path
            d="M790 0 C745 210, 775 430, 825 600 C855 700, 815 790, 760 840 L1440 840 L1440 0 Z"
            fill="url(#heroCreamWave)"
            className="dark:opacity-10"
          />

          {/* Thin gold accent sweep */}
          <path
            d="M1215 0 C1120 130, 1085 330, 1140 500 C1180 625, 1080 760, 910 840"
            fill="none"
            stroke="#d6b85a"
            strokeWidth="1.6"
            strokeOpacity="0.6"
          />

          {/* Deep navy sweeping wave on the right */}
          <path
            d="M1230 0 C1130 140, 1120 330, 1190 480 C1255 620, 1125 745, 965 840 L1440 840 L1440 0 Z"
            fill="url(#heroNavyWave)"
          />
        </svg>

        {/* Subtle navy corner wave on mobile/tablet */}
        <div
          className="lg:hidden absolute -bottom-24 -right-24 w-72 h-72 rounded-full opacity-90"
          style={{
            background: "linear-gradient(135deg, #0e305f 0%, #05142b 100%)",
          }}
        />
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 pt-20 pb-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">

          {/* ── LEFT COLUMN ── */}
          <motion.div
            className="lg:col-span-7"
            variants={containerVariants}
            initial="hidden"
            animate={mounted ? "show" : "hidden"}
          >
            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-serif font-extrabold text-[2.35rem] sm:text-5xl lg:text-[3.45rem] xl:text-[3.85rem] leading-[1.08] tracking-tight text-[#0a2346] dark:text-white"
            >
              Hi, I&apos;m Md Ashik{" "}
              <span className="relative inline-block text-[#c59b45] dark:text-[#d6b85a]">
                Alam
                <svg
                  viewBox="0 0 180 14"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 w-full h-3 overflow-visible"
                >
                  <path
                    d="M2 10C52 3 122 2 178 8"
                    stroke="#d6b85a"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              variants={fadeUp}
              className="mt-2.5 text-xl sm:text-2xl lg:text-[1.65rem] font-bold text-[#0e2748] dark:text-gray-100 tracking-tight"
            >
              Full-Stack Software Engineer
            </motion.h2>

            {/* Bio */}
            <motion.p
              variants={fadeUp}
              className="mt-4 section-paragraph max-w-[560px]"
            >
              I&apos;m a Full-Stack Developer with a passion for building scalable,
              modern web applications using Next.js, React.js, Node.js and MongoDB.
              I love solving real-world problems and turning ideas into impactful products.
            </motion.p>

            {/* Meta Info Row */}
            <motion.div
              variants={fadeUp}
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium text-[#1b314d] dark:text-gray-300"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#0a2346] dark:text-[#d6b85a]" />
                New Delhi, India
              </span>
              <span className="hidden sm:inline-block w-px h-4 bg-gray-300 dark:bg-gray-700" />
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#0a2346] dark:text-[#d6b85a]" />
                MCA – BVICAM
              </span>
              <span className="hidden sm:inline-block w-px h-4 bg-gray-300 dark:bg-gray-700" />
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-[#0a2346] dark:text-[#d6b85a]" />
                Available for Opportunities
              </span>
            </motion.div>

            {/* 3 Stat Cards */}
            <motion.div
              variants={fadeUp}
              className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 max-w-[610px]"
            >
              {stats.map(({ value, label, Icon, accent }) => (
                <div
                  key={label}
                  className={`relative rounded-2xl bg-white/95 dark:bg-[#0d1d38]/90 border border-[#ece5d8] dark:border-white/10
                    shadow-[0_10px_28px_rgba(10,35,70,0.06)] px-4 py-3.5 flex items-center gap-3.5
                    ${accent ? "border-l-[3px] border-l-[#c9a24d]" : ""}`}
                >
                  <div className="w-11 h-11 rounded-full bg-[#0a2346] dark:bg-[#133566] flex items-center justify-center flex-shrink-0 text-[#d6b85a] shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[1.45rem] font-extrabold text-[#0a2346] dark:text-white leading-none">
                      {value}
                    </div>
                    <div className="text-[11.5px] font-medium text-[#4b5e77] dark:text-gray-400 leading-tight mt-1 whitespace-pre-line">
                      {label}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-4">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2.5 px-7 h-12 rounded-full
                  bg-[#0a2346] hover:bg-[#123564] text-white font-semibold text-sm
                  shadow-[0_12px_26px_rgba(10,35,70,0.22)] transition-colors"
              >
                <Rocket className="w-4 h-4 text-[#d6b85a]" />
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 text-[#d6b85a]" />
              </motion.a>

              <motion.a
                href="/Ashik_Resume.pdf"
                download="Ashik_Resume.pdf"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2.5 px-7 h-12 rounded-full
                  bg-white/90 hover:bg-white dark:bg-white/5 dark:hover:bg-white/10
                  border border-[#0a2346] dark:border-[#d6b85a]/60
                  text-[#0a2346] dark:text-white font-semibold text-sm shadow-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* ── RIGHT COLUMN - Portrait Showcase ── */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end"
            variants={fadeRight}
            initial="hidden"
            animate={mounted ? "show" : "hidden"}
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[395px] pt-10">
              {/* Warm golden aura behind portrait */}
              <div
                className="absolute right-0 top-14 w-64 h-64 rounded-full blur-3xl opacity-35 pointer-events-none"
                style={{
                  background: "radial-gradient(circle, rgba(214,184,90,0.55) 0%, transparent 70%)",
                }}
              />

              {/* Portrait Frame + Cutout */}
              <div className="relative mx-auto w-[84%] h-[325px] sm:h-[355px]">
                {/* Straight-sided navy frame with slanted curved top & thin gold border */}
                <svg
                  viewBox="0 0 320 360"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full drop-shadow-[0_22px_50px_rgba(6,18,40,0.28)]"
                >
                  <defs>
                    <linearGradient id="portraitFrameBg" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0f3264" />
                      <stop offset="55%" stopColor="#082042" />
                      <stop offset="100%" stopColor="#051329" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 1.5 358.5 L 1.5 72 Q 1.5 46 27 42 L 294 12 Q 318.5 9 318.5 34 L 318.5 358.5 Z"
                    fill="url(#portraitFrameBg)"
                    stroke="#d6b85a"
                    strokeWidth="1.6"
                  />
                </svg>

                {/* Cutout Photo: shoulders bounded inside vertical borders, head rises above slanted top */}
                <div
                  className="relative z-10 w-full h-full flex items-end justify-center"
                  style={{ clipPath: "inset(-28% 2px 0px 2px)" }}
                >
                  <img
                    src="/Assets/Images/Photo-cutout.png"
                    alt="Md Ashik Alam"
                    className="w-[99%] max-w-none h-auto object-contain object-bottom select-none"
                  />
                </div>

                {/* Floating Badge 1: NIMCET AIR 1272 */}
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45, duration: 0.5 }}
                  whileHover={{ y: -2 }}
                  className="absolute -left-6 sm:-left-16 top-12 sm:top-14 z-30
                    bg-white dark:bg-[#0d1d38] rounded-[20px] px-4 sm:px-5 py-3
                    shadow-[0_14px_34px_rgba(10,35,70,0.12)] border border-[#efe9dc] dark:border-white/10
                    flex items-center gap-3"
                >
                  <div className="text-center leading-none">
                    <div className="text-[11px] font-semibold tracking-wider text-[#1f334d] dark:text-gray-300 uppercase">
                      NIMCET
                    </div>
                    <div className="text-[13px] font-extrabold text-[#0a2346] dark:text-white mt-0.5">
                      AIR
                    </div>
                    <div className="text-[22px] font-extrabold text-[#c59b45] mt-0.5">
                      1272
                    </div>
                  </div>
                  <LaurelTrophyIcon />
                </motion.div>

                {/* Floating Badge 2: 300+ LeetCode */}
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55, duration: 0.5 }}
                  whileHover={{ y: -2 }}
                  className="absolute -right-4 sm:-right-7 bottom-8 sm:bottom-10 z-30
                    bg-white dark:bg-[#0d1d38] rounded-[20px] px-4 py-3.5
                    shadow-[0_14px_34px_rgba(10,35,70,0.12)] border border-[#efe9dc] dark:border-white/10
                    flex flex-col items-center text-center min-w-[92px]"
                >
                  <LeetCodeBadgeIcon />
                  <div className="text-[18px] font-extrabold text-[#0a2346] dark:text-white leading-tight mt-1">
                    300+
                  </div>
                  <div className="text-[11.5px] font-medium text-[#3b4d63] dark:text-gray-400 leading-none mt-0.5">
                    LeetCode
                  </div>
                </motion.div>
              </div>

              {/* Overlapping Bottom Identity & Tech Stack Card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.55 }}
                className="relative z-20 -mt-5 mx-auto w-[96%]
                  bg-white dark:bg-[#0d1d38] rounded-[22px] px-6 py-6
                  shadow-[0_18px_45px_rgba(10,35,70,0.12)] border border-[#efe9dc] dark:border-white/10
                  text-center"
              >
                <h3 className="text-[21px] sm:text-[22px] font-bold text-[#0a2346] dark:text-white tracking-tight">
                  Md Ashik Alam
                </h3>
                <p className="text-[13.5px] font-normal text-[#3b4d63] dark:text-gray-300 mt-1">
                  Full-Stack Software Engineer
                </p>
                <div className="w-14 h-[1.5px] bg-[#d6b85a] mx-auto my-3.5 rounded-full" />
                <TechStackIcons />
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </header>
  );
}
