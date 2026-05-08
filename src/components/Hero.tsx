"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ChevronDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

function LeafSVG({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 100 160"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M50 8 C 20 25, 8 60, 12 100 C 16 130, 35 152, 50 152 C 65 152, 84 130, 88 100 C 92 60, 80 25, 50 8 Z"
        fill="currentColor"
      />
      <path
        d="M50 8 L 50 152"
        stroke="white"
        strokeWidth="1.2"
        opacity="0.35"
        fill="none"
      />
      <path
        d="M50 50 Q 30 60 20 80"
        stroke="white"
        strokeWidth="0.8"
        opacity="0.25"
        fill="none"
      />
      <path
        d="M50 50 Q 70 60 80 80"
        stroke="white"
        strokeWidth="0.8"
        opacity="0.25"
        fill="none"
      />
    </svg>
  );
}

function FernSVG({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 120 200"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M60 190 L 60 20"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      {[30, 55, 80, 110, 140, 165].map((y, i) => (
        <g key={i}>
          <path
            d={`M60 ${y} Q ${i % 2 === 0 ? "30" : "90"} ${y - 15} ${i % 2 === 0 ? "15" : "105"} ${y + 5}`}
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            opacity={0.7 - i * 0.07}
          />
        </g>
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Botanical Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Large leaf — top-left */}
        <LeafSVG
          className="absolute -top-12 -left-10 w-52 h-52 text-accent/10 animate-leaf-sway"
          style={{ animationDelay: "0s" }}
        />
        {/* Medium leaf — top-right */}
        <LeafSVG
          className="absolute top-16 -right-8 w-36 h-36 text-accent/8 animate-leaf-drift"
          style={{ animationDelay: "2s", transform: "scaleX(-1) rotate(20deg)" }}
        />
        {/* Fern — bottom-left */}
        <FernSVG className="absolute -bottom-4 left-8 w-24 h-24 text-accent/12 animate-leaf-sway" />
        {/* Tiny leaf — mid-right */}
        <LeafSVG
          className="absolute top-1/2 right-12 w-16 h-16 text-accent-warm/15 animate-leaf-drift"
          style={{ animationDelay: "4s" }}
        />
        {/* Fern — top-right far */}
        <FernSVG
          className="absolute top-8 right-1/3 w-14 h-14 text-accent/8 animate-leaf-sway"
          style={{ animationDelay: "1.5s" }}
        />
        {/* Large leaf — bottom-right */}
        <LeafSVG
          className="absolute -bottom-8 -right-6 w-44 h-44 text-accent-secondary/10 animate-leaf-drift"
          style={{ animationDelay: "3s", transform: "rotate(-25deg)" }}
        />
      </div>

      {/* Soft gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-secondary/10 rounded-full blur-3xl animate-float [animation-delay:1.5s]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 rounded-full text-sm font-medium border border-accent/30 bg-accent/10 text-accent">
            🌱 Open to Opportunities
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight"
        >
          Hi, I&apos;m{" "}
          <span className="gradient-text">Anh Duy</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 text-xl sm:text-2xl md:text-3xl text-muted font-light"
        >
          <TypeAnimation
            sequence={[
              "Junior AI Engineer",
              2000,
              "Computer Vision Enthusiast",
              2000,
              "Deep Learning Researcher",
              2000,
              "MLOps & Geospatial Data",
              2000,
            ]}
            repeat={Infinity}
            speed={50}
            className="gradient-text font-semibold"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 text-muted text-lg max-w-2xl mx-auto"
        >
          Passionate about building intelligent systems that bridge the gap between
          research and production. FPT University student focused on Computer Vision,
          NLP, and scalable ML pipelines.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="group relative px-8 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-accent to-accent-secondary hover:shadow-lg hover:shadow-accent/25 transition-all duration-300"
          >
            View My Work
            <span className="absolute inset-0 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-full font-semibold border border-accent/40 text-accent hover:bg-accent/10 transition-all duration-300"
          >
            Get In Touch
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          {[
            { icon: GithubIcon, href: "https://github.com/AnhDuyBugde", label: "GitHub" },
            { icon: LinkedinIcon, href: "https://www.linkedin.com/in/anh-duy-le-ho-531053386", label: "LinkedIn" },
            { icon: Mail, href: "mailto:jloy541411@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-full border border-card-border bg-card-bg/50 text-muted hover:text-accent hover:border-accent/50 transition-colors"
              aria-label={label}
            >
              <Icon width={20} height={20} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.2, duration: 0.5 },
          y: { delay: 1.2, duration: 1.5, repeat: Infinity },
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted hover:text-accent transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}
