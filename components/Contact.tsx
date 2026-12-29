"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Send,
  User,
  Building,
  Briefcase,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Check,
} from "lucide-react";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    roleOpportunity: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    roleOpportunity: "",
    message: "",
  });

  useEffect(() => {
    if (status === "sent") {
      const t = setTimeout(() => setStatus("idle"), 5000);
      return () => clearTimeout(t);
    }
  }, [status]);

  function validate() {
    const e = { name: "", email: "", roleOpportunity: "", message: "" };
    let isValid = true;

    if (!formData.name.trim()) {
      e.name = "Please enter your name";
      isValid = false;
    } else if (formData.name.trim().length < 2) {
      e.name = "Name must be at least 2 characters";
      isValid = false;
    }

    if (!formData.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)) {
      e.email = "Please enter a valid email address";
      isValid = false;
    }

    if (!formData.roleOpportunity.trim()) {
      e.roleOpportunity = "Please specify the role, position, or opportunity";
      isValid = false;
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      e.message = "Message must be at least 10 characters";
      isValid = false;
    }

    setErrors(e);
    return isValid;
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    let value = e.target.value;
    if ((e.target.name === "message" || e.target.name === "name") && value.length > 0) {
      value = value.charAt(0).toUpperCase() + value.slice(1);
    }
    setFormData({ ...formData, [e.target.name]: value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const newErrors = { ...errors };

    if (name === "name") {
      if (!value.trim()) newErrors.name = "Please enter your name";
      else if (value.trim().length < 2) newErrors.name = "Name must be at least 2 characters";
      else newErrors.name = "";
    }

    if (name === "email") {
      if (!value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) {
        newErrors.email = "Please enter a valid email address";
      } else {
        newErrors.email = "";
      }
    }

    if (name === "roleOpportunity") {
      newErrors.roleOpportunity = value.trim()
        ? ""
        : "Please specify the role, position, or opportunity";
    }

    if (name === "message") {
      if (!value.trim() || value.trim().length < 10) {
        newErrors.message = "Message must be at least 10 characters";
      } else {
        newErrors.message = "";
      }
    }

    setErrors(newErrors);
  };

  const isFormValid =
    formData.name.trim().length >= 2 &&
    formData.email.trim() !== "" &&
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email) &&
    formData.roleOpportunity.trim() !== "" &&
    formData.message.trim().length >= 10;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    setErrorMessage("");

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to send message");
      }

      setStatus("sent");
      setFormData({
        name: "",
        email: "",
        company: "",
        roleOpportunity: "",
        message: "",
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error && err.name === "AbortError"
          ? "Request timed out. Please try again."
          : err instanceof Error
          ? err.message
          : "Failed to send. Please try again later.";
      setErrorMessage(message);
      setStatus("error");
    }
  };

  const availabilityList = [
    "Full-Time Engagements",
    "Remote Software Roles",
    "Technical Collaborations",
    "MERN / Next.js Consultations",
  ];

  const inputClass =
    "w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white dark:bg-[#081226] text-[#0a2346] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#d6b85a] transition-all text-sm";

  return (
    <section
      id="contact"
      ref={ref}
      className="pt-8 sm:pt-10 pb-14 sm:pb-16 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#09162d] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-8 sm:mb-10"
        >
          <SectionHeader
            title="Get In"
            highlight="Touch"
            subtitle="I’m open to full-time opportunities, freelance collaborations, and impactful engineering projects."
          />
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Information Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -12 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5 rounded-3xl bg-[#fcfaf5] dark:bg-[#0d1d38] border border-[#ece5d8] dark:border-white/10 border-l-[4px] border-l-[#c9a24d] p-7 sm:p-8 shadow-[0_14px_36px_rgba(10,35,70,0.06)] flex flex-col justify-between"
          >
            <div>
              <h3 className="section-subheading text-2xl mb-1.5">
                Connect With Me
              </h3>
              <p className="section-paragraph text-sm mb-5">
                Fill out the form or reach out directly via email or phone.
              </p>

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#faf4e6] dark:bg-[#0a2346] border border-[#e3d2ab] dark:border-[#c9a24d]/40 text-xs font-semibold text-[#0a2346] dark:text-[#d6b85a] mb-7">
                <span>Usually replies within 24 hours</span>
              </div>

              <div className="space-y-4 mb-7">
                <div className="flex items-center gap-3.5 text-sm text-[#2b3d54] dark:text-gray-200">
                  <div className="w-10 h-10 rounded-full bg-[#0a2346] flex items-center justify-center text-[#d6b85a] shrink-0 shadow-sm">
                    <Phone className="w-4 h-4" />
                  </div>
                  <a href="tel:+918969411974" className="font-semibold hover:text-[#c59b45] transition-colors">
                    +91 89694 11974
                  </a>
                </div>
                <div className="flex items-center gap-3.5 text-sm text-[#2b3d54] dark:text-gray-200">
                  <div className="w-10 h-10 rounded-full bg-[#0a2346] flex items-center justify-center text-[#d6b85a] shrink-0 shadow-sm">
                    <Mail className="w-4 h-4" />
                  </div>
                  <a
                    href="mailto:mdashikalam05@gmail.com"
                    className="font-semibold hover:text-[#c59b45] transition-colors"
                  >
                    mdashikalam05@gmail.com
                  </a>
                </div>
              </div>

              <div className="border-t border-[#efe7d8] dark:border-white/10 pt-6 mb-7">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0a2346] dark:text-[#d6b85a] mb-4">
                  Currently Available For:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {availabilityList.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs sm:text-sm text-[#2b3d54] dark:text-gray-300"
                    >
                      <div className="w-5 h-5 rounded-full bg-[#faf4e6] dark:bg-[#0a2346] border border-[#e3d2ab] dark:border-[#c9a24d]/40 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-[#c59b45] dark:text-[#d6b85a]" />
                      </div>
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#efe7d8] dark:border-white/10 pt-6 flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/in/mohammadashikalam/"
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 px-4 h-11 rounded-full bg-[#0a2346] hover:bg-[#123564] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#d6b85a]" /> LinkedIn
              </a>
              <a
                href="https://github.com/MdAshikAlam/"
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 px-4 h-11 rounded-full bg-white hover:bg-[#faf7f0] dark:bg-white/5 border border-[#0a2346] dark:border-[#d6b85a]/60 text-[#0a2346] dark:text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            </div>
          </motion.aside>

          {/* Contact Inquiry Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="lg:col-span-7 rounded-3xl bg-[#fcfaf5] dark:bg-[#0d1d38] border border-[#ece5d8] dark:border-white/10 p-7 sm:p-8 shadow-[0_14px_36px_rgba(10,35,70,0.06)] relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="success-state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center text-center py-12 px-4"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="section-subheading text-2xl">
                    Thank you for reaching out!
                  </h3>
                  <p className="mt-3 section-paragraph max-w-md">
                    I’ve received your message and will get back to you as soon as possible.
                  </p>
                  <div className="mt-4 text-sm text-[#0a2346] dark:text-[#d6b85a] font-semibold bg-[#faf4e6] dark:bg-[#0a2346] border border-[#e3d2ab] dark:border-[#c9a24d]/40 px-4 py-2 rounded-full">
                    Message Sent Successfully
                  </div>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 px-6 h-11 rounded-full bg-[#0a2346] hover:bg-[#123564] text-white font-semibold text-sm shadow transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-[#0a2346] dark:text-white mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#c59b45]">
                          <User className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          name="name"
                          id="name"
                          required
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          maxLength={50}
                          className={`${inputClass} ${errors.name ? "border-red-400" : "border-[#e5decb] dark:border-white/15"}`}
                        />
                      </div>
                      {errors.name && <div className="text-xs text-red-500 mt-1">{errors.name}</div>}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-[#0a2346] dark:text-white mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#c59b45]">
                          <Mail className="w-4 h-4" />
                        </div>
                        <input
                          type="email"
                          name="email"
                          id="email"
                          required
                          placeholder="your.email@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          maxLength={100}
                          className={`${inputClass} ${errors.email ? "border-red-400" : "border-[#e5decb] dark:border-white/15"}`}
                        />
                      </div>
                      {errors.email && <div className="text-xs text-red-500 mt-1">{errors.email}</div>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="company" className="block text-sm font-semibold text-[#0a2346] dark:text-white mb-2">
                        Company / Organization (Optional)
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#c59b45]">
                          <Building className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          name="company"
                          id="company"
                          placeholder="Your company name"
                          value={formData.company}
                          onChange={handleChange}
                          maxLength={100}
                          className={`${inputClass} border-[#e5decb] dark:border-white/15`}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="roleOpportunity" className="block text-sm font-semibold text-[#0a2346] dark:text-white mb-2">
                        Role / Opportunity <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#c59b45]">
                          <Briefcase className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          name="roleOpportunity"
                          id="roleOpportunity"
                          required
                          placeholder="e.g. Full-Stack Engineer"
                          value={formData.roleOpportunity}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          maxLength={100}
                          className={`${inputClass} ${errors.roleOpportunity ? "border-red-400" : "border-[#e5decb] dark:border-white/15"}`}
                        />
                      </div>
                      {errors.roleOpportunity && (
                        <div className="text-xs text-red-500 mt-1">{errors.roleOpportunity}</div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-[#0a2346] dark:text-white mb-2">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute top-3 left-0 pl-3 flex items-start pointer-events-none text-[#c59b45]">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <textarea
                        name="message"
                        id="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        rows={5}
                        placeholder="Detail your engineering requirements, project plans, or position profile..."
                        autoCapitalize="sentences"
                        maxLength={1000}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                          errors.message ? "border-red-400" : "border-[#e5decb] dark:border-white/15"
                        } bg-white dark:bg-[#081226] text-[#0a2346] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#d6b85a] transition-all text-sm resize-none`}
                      />
                    </div>
                    {errors.message && <div className="text-xs text-red-500 mt-1">{errors.message}</div>}
                  </div>

                  <div className="pt-2">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      disabled={status === "sending" || !isFormValid}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 h-12 rounded-full
                        bg-[#0a2346] hover:bg-[#123564] text-white font-semibold text-sm
                        shadow-[0_10px_24px_rgba(10,35,70,0.2)] transition-colors
                        disabled:opacity-50 disabled:pointer-events-none min-w-[175px]"
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-[#d6b85a]" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-[#d6b85a]" />
                          <span>Send Message</span>
                        </>
                      )}
                    </motion.button>

                    {status === "error" && (
                      <div className="mt-4 flex items-center gap-2 text-sm text-red-500 bg-red-50 dark:bg-red-950/20 px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-800/40">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
