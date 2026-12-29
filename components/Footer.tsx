"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileDown } from "lucide-react";

export default function FooterClassicProfessional() {
  return (
      <footer className="relative bg-[#0a2346] text-gray-100 py-8 sm:py-9 px-5 sm:px-8 overflow-hidden border-t border-[#c9a24d]/30">
        {/* Decorative gradient accent */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#d6b85a]/10 via-transparent to-transparent pointer-events-none" />

          <div className="max-w-7xl mx-auto relative z-10">
            {/* Top: logo / name + navigation */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-white/15 pb-5"
            >
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-serif font-bold text-white tracking-wide">
                  Md Ashik Alam
                </h2>
                <p className="text-sm text-gray-300 mt-1">
                  Full-Stack Developer & Tech Enthusiast
                </p>
              </div>

              <nav className="flex flex-wrap justify-center items-center gap-6 text-sm font-medium text-gray-300">
                <a href="#about" className="hover:text-[#d6b85a] transition-colors">
                  About
                </a>
                <a href="#education" className="hover:text-[#d6b85a] transition-colors">
                  Education
                </a>
                <a href="#projects" className="hover:text-[#d6b85a] transition-colors">
                  Projects
                </a>
                <a href="#contact" className="hover:text-[#d6b85a] transition-colors">
                  Contact
                </a>
                <a
                  href="/Ashik_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Ashik_Resume.pdf"
                  className="text-[#d6b85a] hover:underline transition-colors flex items-center gap-1.5 font-semibold"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Resume</span>
                </a>
              </nav>
            </motion.div>

            {/* Middle: social icons & resume download */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-5"
            >
              <a
                href="https://github.com/MdAshikAlam/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 border border-gray-700 hover:bg-[#d6b85a] hover:text-[#0b2545] transition-all"
                aria-label="GitHub"
                title="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/mohammadashikalam/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 border border-gray-700 hover:bg-[#d6b85a] hover:text-[#0b2545] transition-all"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:mdashikalam05@gmail.com"
                className="p-3 rounded-full bg-white/10 border border-gray-700 hover:bg-[#d6b85a] hover:text-[#0b2545] transition-all"
                aria-label="Email"
                title="Email"
              >
                <Mail className="w-5 h-5" />
              </a>

              <a
                href="/Ashik_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Ashik_Resume.pdf"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white/10 border border-gray-700 hover:bg-[#d6b85a] hover:text-[#0b2545] text-sm font-semibold transition-all shadow-sm group"
                aria-label="Download Resume"
                title="Download Resume (PDF)"
              >
                <FileDown className="w-4 h-4 text-[#d6b85a] group-hover:text-[#0b2545] transition-colors" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Divider */}
            <div className="my-5 border-t border-white/15" />

            {/* Bottom credits */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center text-sm text-gray-400"
            >
              <p>
                © 2026 Md Ashik Alam. Crafted with performance, precision, and modern engineering.
              </p>
            </motion.div>
          </div>
      </footer>
      );
}
