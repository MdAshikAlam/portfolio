"use client";

import React from "react";

interface SectionHeaderProps {
  id?: string;
  title: string;
  highlight: string;
  subtitle: React.ReactNode;
  align?: "center" | "left";
}

export default function SectionHeader({
  id,
  title,
  highlight,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "text-center" : "text-left"}>
      <h2 id={id} className="section-heading">
        {title}{" "}
        <span className="relative inline-block text-[#c59b45] dark:text-[#d6b85a]">
          {highlight}
          <svg
            viewBox="0 0 220 14"
            fill="none"
            aria-hidden="true"
            className="absolute -bottom-1.5 left-0 w-full h-3 overflow-visible"
          >
            <path
              d="M2 10C65 3 150 2 218 8"
              stroke="#d6b85a"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </h2>
      <p
        className={`mt-4 section-paragraph max-w-2xl ${
          centered ? "mx-auto" : ""
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
}
