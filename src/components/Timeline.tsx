"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  Heart,
  Briefcase,
  Star,
  Code2,
} from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import RevealOnScroll from "./RevealOnScroll";

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  icon: React.ElementType;
  type: "education" | "award" | "charity" | "work";
}

const events: TimelineEvent[] = [
  {
    date: "2023 - Present",
    title: "Computer Science @ FPT University",
    description:
      "Pursuing a Bachelor's in Computer Science with focus on AI/ML, achieving consistent high academic performance.",
    icon: GraduationCap,
    type: "education",
  },
  {
    date: "2024",
    title: "Excellent Student Award",
    description:
      "Recognized for outstanding academic performance and contributions to the AI research community at FPT University.",
    icon: Award,
    type: "award",
  },
  {
    date: "2024",
    title: "AI Research Project — Computer Vision",
    description:
      "Led a team project on satellite image segmentation using deep learning, achieving state-of-the-art results on benchmark datasets.",
    icon: Code2,
    type: "work",
  },
  {
    date: "2024",
    title: "Community Charity Campaign",
    description:
      "Organized and participated in charity events supporting underprivileged students with educational resources and technology access.",
    icon: Heart,
    type: "charity",
  },
  {
    date: "2025",
    title: "Excellent Student Award (2nd Year)",
    description:
      "Consecutive recognition for academic excellence, ranking top in multiple AI-focused courses including Deep Learning and MLOps.",
    icon: Star,
    type: "award",
  },
  {
    date: "2025",
    title: "MLOps & Data Pipeline Internship",
    description:
      "Building production-grade ML pipelines, containerized deployments, and automated training workflows for enterprise AI systems.",
    icon: Briefcase,
    type: "work",
  },
];

const typeColors: Record<string, string> = {
  education: "#6366f1",
  award: "#f59e0b",
  charity: "#ec4899",
  work: "#14b8a6",
};

export default function Timeline() {
  return (
    <SectionWrapper
      id="timeline"
      title="Journey & Milestones"
      subtitle="A timeline of my academic achievements, research, and community contributions"
    >
      <div className="relative">
        {/* Vertical Line */}
        <div className="timeline-line" />

        <div className="space-y-12">
          {events.map((event, i) => (
            <RevealOnScroll
              key={i}
              delay={i * 0.1}
              direction={i % 2 === 0 ? "left" : "right"}
            >
              <TimelineItem event={event} index={i} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

function TimelineItem({
  event,
  index,
}: {
  event: TimelineEvent;
  index: number;
}) {
  const isLeft = index % 2 === 0;
  const color = typeColors[event.type];

  return (
    <div
      className={`relative flex items-center ${
        isLeft ? "md:justify-start" : "md:justify-end"
      } justify-start`}
    >
      {/* Timeline Dot */}
      <motion.div
        whileHover={{ scale: 1.3 }}
        className="absolute left-1/2 -translate-x-1/2 z-10 w-10 h-10 rounded-full border-4 border-background flex items-center justify-center hidden md:flex"
        style={{
          background: color,
          boxShadow: `0 0 20px ${color}50`,
        }}
      >
        <event.icon size={16} className="text-white" />
      </motion.div>

      {/* Mobile Dot */}
      <motion.div
        whileHover={{ scale: 1.3 }}
        className="absolute left-[20px] -translate-x-1/2 z-10 w-10 h-10 rounded-full border-4 border-background flex items-center justify-center md:hidden"
        style={{
          background: color,
          boxShadow: `0 0 20px ${color}50`,
        }}
      >
        <event.icon size={16} className="text-white" />
      </motion.div>

      {/* Card */}
      <motion.div
        whileHover={{ y: -4 }}
        className={`w-full md:w-5/12 ml-12 md:ml-0 ${
          isLeft ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"
        }`}
      >
        <div className="p-5 rounded-2xl border border-card-border bg-card-bg hover:border-accent/40 transition-all duration-300 group">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white mb-3"
            style={{ background: color }}
          >
            {event.date}
          </span>
          <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
            {event.title}
          </h3>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            {event.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
