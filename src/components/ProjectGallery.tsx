"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronRight, Pin } from "lucide-react";
import { GithubIcon } from "./icons";
import SectionWrapper from "./SectionWrapper";
import RevealOnScroll from "./RevealOnScroll";

interface Project {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
  sourceUrl?: string;
  category: string;
  pinned?: boolean;
}

const projects: Project[] = [
  {
    title: "FU Exam Review",
    description:
      "Nền tảng ôn thi trực tuyến dành cho sinh viên FPT University — tổng hợp đề thi, hỗ trợ luyện tập theo môn học với giao diện thân thiện và tốc độ nhanh.",
    image: "/fu-exam.png",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://fu-exam-review.vercel.app/",
    sourceUrl: "https://github.com/AnhDuyBugde",
    category: "Web Dev",
    pinned: true,
  },
  {
    title: "Satellite Image Analysis",
    description:
      "Computer vision pipeline for satellite imagery classification and segmentation using deep learning models trained on geospatial datasets.",
    image: "/projects/satellite.png",
    techStack: ["PyTorch", "GDAL", "Rasterio", "FastAPI", "GCP"],
    sourceUrl: "https://github.com/AnhDuyBugde",
    category: "Geospatial",
  },
  {
    title: "NotebookLM Automation Bot",
    description:
      "Telegram-controlled paper review system with automatic authentication, cookie refresh, and AI-powered summarization pipeline.",
    image: "/projects/notebooklm.png",
    techStack: ["Python", "Telegram API", "Selenium", "NotebookLM"],
    sourceUrl: "https://github.com/AnhDuyBugde",
    category: "Automation",
  },
  {
    title: "Social Media Automation Pipeline",
    description:
      "End-to-end pipeline for automated content creation, scheduling, and posting across platforms with AI-driven content generation.",
    image: "/projects/social-media.png",
    techStack: ["N8N", "Python", "Docker", "OpenAI API"],
    sourceUrl: "https://github.com/AnhDuyBugde",
    category: "MLOps",
  },
  {
    title: "Data Imputation Research",
    description:
      "Research project on advanced data imputation techniques using machine learning for handling missing values in large-scale datasets.",
    image: "/projects/data-imputation.png",
    techStack: ["Python", "Scikit-learn", "Pandas", "TensorFlow"],
    sourceUrl: "https://github.com/AnhDuyBugde",
    category: "AI/ML",
  },
  {
    title: "Portfolio Website",
    description:
      "This very website! A modern, responsive portfolio built with Next.js, Tailwind CSS, and Framer Motion with a soft cyan & blue theme.",
    image: "/projects/portfolio.png",
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    liveUrl: "#",
    sourceUrl: "https://github.com/AnhDuyBugde",
    category: "Web Dev",
  },
];

const categories = ["All", "Web Dev", "AI/ML", "Geospatial", "Automation", "MLOps"];

export default function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const pinnedProject = projects.find((p) => p.pinned);
  const otherProjects = projects.filter((p) => !p.pinned);

  const filtered =
    activeCategory === "All"
      ? otherProjects
      : otherProjects.filter((p) => p.category === activeCategory);

  const showPinned = activeCategory === "All" || (pinnedProject && pinnedProject.category === activeCategory);

  return (
    <SectionWrapper
      id="projects"
      title="Projects"
      subtitle="A showcase of my work in AI, data engineering, and web development"
    >
      {/* Pinned / Featured Project */}
      {showPinned && pinnedProject && (
        <RevealOnScroll>
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Pin size={14} className="text-accent fill-accent" />
              <span className="text-xs font-semibold text-accent uppercase tracking-widest">
                Pinned Project
              </span>
            </div>
            <FeaturedProjectCard project={pinnedProject} />
          </div>
        </RevealOnScroll>
      )}

      {/* Category Filter */}
      <RevealOnScroll>
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-accent text-white shadow-lg shadow-accent/25"
                  : "bg-muted-bg text-muted hover:text-foreground"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </RevealOnScroll>

      {/* Project Grid */}
      <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              layout
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </SectionWrapper>
  );
}

function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative rounded-2xl border-2 border-accent/60 bg-gradient-to-br from-accent/8 to-accent-secondary/5 overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-accent/15 md:flex"
    >
      {/* Image / visual */}
      <div className="relative md:w-2/5 h-56 md:h-auto overflow-hidden bg-gradient-to-br from-accent/20 to-accent-secondary/15 shrink-0">
        {project.image && (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent/20 to-accent-secondary/15">
          {!project.image && <span className="text-6xl opacity-20 select-none">📚</span>}
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
          <div className="flex gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent-secondary transition-colors"
              >
                <ExternalLink size={14} /> Live Demo
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/20 text-white text-sm font-semibold hover:bg-white/30 transition-colors backdrop-blur-sm"
              >
                <GithubIcon width={14} height={14} /> Source
              </a>
            )}
          </div>
        </div>
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-accent text-white">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-7 flex flex-col justify-center">
        <h3 className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors flex items-center gap-2">
          {project.title}
          <ExternalLink size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
        </h3>
        <p className="mt-3 text-muted leading-relaxed">
          {project.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs rounded-lg border border-accent/30 bg-accent/10 text-accent font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-secondary transition-colors"
          >
            Xem trực tiếp <ChevronRight size={16} />
          </a>
        )}
      </div>
    </motion.div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative rounded-2xl border border-card-border bg-card-bg overflow-hidden hover:border-accent/50 transition-all duration-500 hover:shadow-lg hover:shadow-accent/10"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-accent/15 to-accent-secondary/10">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl opacity-25 font-mono select-none">{`</>`}</span>
        </div>
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
          <div className="flex gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-accent text-white text-xs font-medium hover:bg-accent-secondary transition-colors"
              >
                <ExternalLink size={12} /> Live Demo
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/20 text-white text-xs font-medium hover:bg-white/30 transition-colors backdrop-blur-sm"
              >
                <GithubIcon width={12} height={12} /> Source
              </a>
            )}
          </div>
        </div>
        {/* Category Badge */}
        <span className="absolute top-3 right-3 px-2 py-1 rounded-full text-[10px] font-semibold bg-accent/90 text-white">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors flex items-center gap-1">
          {project.title}
          <ChevronRight
            size={16}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          />
        </h3>
        <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-3">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-[11px] rounded-md border border-card-border bg-muted-bg text-muted font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
