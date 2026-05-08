"use client";

import { type ReactNode } from "react";
import RevealOnScroll from "./RevealOnScroll";

interface Props {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  alt?: boolean;
}

export default function SectionWrapper({
  id,
  title,
  subtitle,
  children,
  className = "",
  alt = false,
}: Props) {
  return (
    <section
      id={id}
      className={`py-20 md:py-28 ${alt ? "bg-section-alt" : ""} ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text inline-block">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">
                {subtitle}
              </p>
            )}
            <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-accent to-accent-secondary" />
          </div>
        </RevealOnScroll>
        {children}
      </div>
    </section>
  );
}
