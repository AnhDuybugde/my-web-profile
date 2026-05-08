"use client";

import { motion } from "framer-motion";
import { Brain, Eye, Server, Code2 } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import RevealOnScroll from "./RevealOnScroll";

const highlights = [
  {
    icon: Eye,
    title: "Computer Vision",
    desc: "Object detection, image segmentation, OCR pipelines for real-world applications.",
  },
  {
    icon: Brain,
    title: "Deep Learning",
    desc: "Neural networks, transfer learning, and model optimization with PyTorch & TensorFlow.",
  },
  {
    icon: Server,
    title: "MLOps",
    desc: "End-to-end ML pipelines, model serving, Docker, and CI/CD for ML systems.",
  },
  {
    icon: Code2,
    title: "Geospatial Data",
    desc: "Satellite imagery analysis, GIS tools, and spatial data processing.",
  },
];

export default function About() {
  return (
    <SectionWrapper
      id="about"
      title="About Me"
      subtitle="Bridging AI research and real-world engineering solutions"
      alt
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <RevealOnScroll direction="left">
          <div className="space-y-6">
            <p className="text-lg text-muted leading-relaxed">
              I&apos;m a <span className="text-accent font-semibold">Computer Science student</span> at
              FPT University with a deep passion for Artificial Intelligence. My journey
              revolves around turning cutting-edge AI research into practical, deployable
              solutions.
            </p>
            <p className="text-lg text-muted leading-relaxed">
              Currently focusing on <span className="text-accent font-semibold">Computer Vision</span> and{" "}
              <span className="text-accent font-semibold">Deep Learning</span>, I&apos;m building
              projects that solve real problems — from automated document processing to
              satellite image analysis. I believe in writing clean, production-ready code
              and following MLOps best practices.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {["Python", "PyTorch", "OpenCV", "Docker", "Next.js", "GCP"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm rounded-full border border-accent/30 bg-accent/10 text-accent font-medium"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </RevealOnScroll>

        {/* Highlight Cards */}
        <div className="grid grid-cols-2 gap-4">
          {highlights.map((item, i) => (
            <RevealOnScroll key={item.title} delay={i * 0.1} direction="right">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-5 rounded-2xl border border-card-border bg-card-bg/80 backdrop-blur-sm hover:border-accent/40 transition-all duration-300 glow-border"
              >
                <item.icon className="text-accent mb-3" size={28} />
                <h3 className="font-semibold text-foreground text-sm mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
